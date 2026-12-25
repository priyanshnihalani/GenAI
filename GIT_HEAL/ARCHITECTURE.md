# Soigné System Architecture & Edge Cases Guide

This document provides a technical specification of the Soigné architecture, component lifecycles, and edge case mitigation strategies.

---

## 1. High-Level Architecture Overview

Soigné operates on an event-driven, closed-loop repair cycle designed to intercept broken builds, synthesize candidate patches, verify them in isolation, and open pull requests without human intervention.

```
                           +------------------------+
                           |  GitHub Actions Event  |
                           |  (workflow_run.failed) |
                           +-----------+------------+
                                       |
                                       v
                           +------------------------+
                           | Webhook Ingestion &    |
                           | Pre-flight Gatekeeper  |
                           +-----------+------------+
                                       | (Passed gates)
                                       v
                           +------------------------+
                           |   Matrix Log Scraper   |
                           |   & Root Cause Parser  |
                           +-----------+------------+
                                       |
                                       v
                           +------------------------+
                           | Ephemeral Workspace    |
                           | Isolation Environment  |
                           +-----------+------------+
                                       |
                   +-------------------+-------------------+
                   |                                       |
                   v                                       v
+--------------------------------------+   +-------------------------------+
| Gemini BYOK Reasoning Engine         |   | Real-Time SSE Event Stream    |
| (Dynamic Discovery & 429 Failover)   |   | (Live Terminal & Status Bus)  |
+------------------+-------------------+   +---------------+---------------+
                   |                                       ^
                   v                                       |
+--------------------------------------+                   |
| 3-Stage Container Verification       |-------------------+
| (Git Diff, AST Check, Test Suite)    | (Emits log lines)
+------------------+-------------------+
                   |
       +-----------+-----------+
       |                       |
       | (Verification passes) | (Verification fails & retry < 3)
       v                       v
+---------------+      +-------------------------------+
| Delivery:     |      | Self-Correction Re-injection  |
| Open PR/Draft |      | (Feeds compiler stderr to LLM)|
+---------------+      +-------------------------------+
```

---

## 2. Core Subsystems

### Subsystem A: Webhook Ingestion & Pre-flight Gatekeeper
* **Path:** `git_heal_be/src/features/webhooks/webHookHandler.ts`
* **Trigger:** GitHub `workflow_run` events with `conclusion === 'failure'`.
* **Primary Responsibilities:**
  1. Validates webhook signature (`X-Hub-Signature-256`) against repository secret.
  2. Resolves repository configuration (monitored branches, test command overrides, fix mode).
  3. Evaluates pre-flight guardrails before spinning up resources.

### Subsystem B: Matrix Log Scraper & Failure Extractor
* **Path:** `git_heal_be/src/features/runs/logScraper.ts`
* **Primary Responsibilities:**
  1. Streams GitHub Actions job archives using GitHub REST API.
  2. Parses raw log lines using multi-language heuristic extractors:
     - JavaScript/TypeScript: Node runtime exceptions, Jest/Vitest assertion diffs.
     - Python: Pytest assertion blocks, Python Tracebacks.
     - Go: Panic traces, compiler errors (`./...: syntax error`).
     - Rust: Cargo build diagnostics (`error[E0...]:`).
     - Java: Maven/Gradle test failure blocks and stack traces.
  3. Identifies the primary offending file, line number, and error category.

### Subsystem C: Ephemeral Workspace Manager
* **Path:** `git_heal_be/src/features/agents/patchAgents.ts`
* **Primary Responsibilities:**
  1. Creates an isolated sandbox directory (`.workspaces/${runId}`).
  2. Clones the repository and checks out the exact failing commit SHA.
  3. Enforces cleanup in an unconditional `finally` block to prevent disk growth.

### Subsystem D: AI Reasoning Engine with Dynamic BYOK Failover
* **Path:** `git_heal_be/src/features/agents/patchAgents.ts` & `modelDiscovery.ts`
* **Primary Responsibilities:**
  1. Direct integration with `@langchain/google-genai` using user-provided API keys.
  2. Tool execution loop allowing the model to inspect files (`read_workspace_file`) and apply changes (`edit_workspace_file`).
  3. Real-time failover logic: Automatically queries `GET /v1beta/models` to discover working models if a 429 (quota exhausted), 503 (service unavailable), or 404 (retired model) is returned.
  4. Precise token tracking: Captures prompt, candidate, and total token usage from LangChain `usage_metadata` into PostgreSQL.

### Subsystem E: Multi-Stage Sandbox Verification
* **Stage 1 (Git Integrity):** Executes `git diff --check` to detect leftover conflict markers, malformed indentation, or accidental binary edits.
* **Stage 2 (Syntax & Compiler AST):** Runs language-specific static syntax checks (`node --check`, `python -m py_compile`, `cargo check`, `go vet`, `javac`).
* **Stage 3 (Custom Test Suite):** Executes the user-configured `testCommand` (e.g. `npm test -- --bail`, `pytest -x`).
* **Self-Correction Feedback Loop:** If any stage fails and the retry counter is under 3, the compiler error output is injected back into the LLM context for surgical re-repair.

### Subsystem F: Delivery & Real-Time Observability
* **Path:** `git_heal_be/src/core/events/sseManager.ts` & `git_heal_be/src/features/runs/terminalLogger.ts`
* **Primary Responsibilities:**
  1. Streams log lines instantly over Server-Sent Events (SSE) to the browser.
  2. Pushes patches to dedicated branch (`soigne/fix-<branch>-<shortId>`).
  3. Creates Pull Request or Draft PR according to repository settings.

---

## 3. Edge Cases & Resilience Engineering

| Edge Case | Potential Danger | Mitigation Strategy in Soigné |
| :--- | :--- | :--- |
| **1. Infinite Bot Repair Loops** | AI fixes a PR, the PR's CI fails, triggering another AI fix recursively. | **Loop Guard:** The webhook handler rejects any run where `head_branch` starts with `soigne/fix-` or the author is the bot itself. |
| **2. Superseded / Stale Commits** | Developer pushes a new commit while an older commit's CI is still being repaired. | **Staleness Gatekeeper:** Compares triggering commit SHA against the current remote branch `HEAD`. If they differ, the run terminates immediately with zero token expenditure. |
| **3. Flaky or Hallucinated AI Patches** | Model modifies files outside repository scope or introduces syntax errors. | **Multi-Stage Sandbox:** Code is never committed directly. It must pass Git integrity, AST syntax check, and the repo test command in isolation first. |
| **4. Rate Quota Exhaustion (429 Errors)** | Google AI Studio rate limit reached on a free or busy tier. | **Dynamic Model Discovery:** Engine intercepts 429 status, discovers alternative working Flash/Pro models on the user's key, and retries the turn seamlessly. |
| **5. Workspace Cleanup & Disk Leaking** | Aborted processes or unexpected exceptions leaving cloned repos on disk. | **Guaranteed `finally` Blocks:** Workspace teardown is bound inside `finally` blocks, removing `.workspaces/${runId}` regardless of outcome. |
| **6. Secret & Credential Exposure** | Sensitive keys leaking into logs, pull requests, or database storage. | **AES-256-GCM Encryption:** User keys are encrypted before database insertion. Ephemeral environments never inject host secrets into PR descriptions. |
| **7. Multi-Attempt Repair Oscillation** | AI alternates between two conflicting fixes across attempts. | **Cumulative History Context:** Each repair attempt injects the previous diff and compiler error into the prompt to ensure monotonic progress. |
| **8. Non-Existent or Missing Test Commands** | User repository does not define a custom test suite. | **Language Fallback Checkers:** Engine defaults to fast, zero-dependency compiler syntax validation (`node --check`, `python -m py_compile`, etc.). |
| **9. Network Disconnections during SSE** | Browser disconnects or reloads while a run is active. | **Persistent Terminal Logging:** Every terminal log entry is stored in the PostgreSQL `run.terminalLogs` JSON column, allowing instant recovery upon reconnect. |
| **10. Monorepos & Nested Projects** | Offending code is nested inside deep directory trees. | **Relative Path Normalizer:** Matrix scraper resolves file paths relative to repository root before handing off to the workspace manager. |
