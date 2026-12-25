# Soigné Self-Healing CI/CD: Priority Failure Scenarios & Architectural Blueprints 🩺✨

> **Comprehensive specification of production failure modes, concurrency edge cases, scraper blindspots, and architectural defense patterns for autonomous CI/CD self-healing.**

---

## 🧭 Executive Overview

An autonomous CI/CD remediation agent cannot treat pipeline failures as isolated, deterministic, single-error events. Real-world software delivery pipelines involve rapid commits, concurrent builds, compiler-vs-runtime error discrepancies, environment/secret misconfigurations, and non-deterministic tests.

This document formalizes all **Priority Scenarios** that Soigné must guard against, detailing the failure mechanism in the current codebase, the target architecture, and the concrete implementation blueprint for each.

---

## 📊 Priority Matrix & Roadmap

| Priority | Category | Scenario | Current Impact | Architectural Solution |
| :--- | :--- | :--- | :--- | :--- |
| **P0** | **Concurrency** | **Simultaneous Pushes on One Branch** | Agent wastes LLM tokens triaging obsolete commits; generates PRs with merge conflicts. | Branch HEAD Staleness Gatekeeper (`getBranchHeadSha`) + Branch Mutex. |
| **P0** | **Triage & Classification** | **Hybrid Failures (Config + Code)** | Scraper breaks on first config error; skips code patching completely and terminates. | Decoupled Multi-Bucket Scraper + Dual-Track Remediation (PR + Config Alert). |
| **P0** | **Safety & Stability** | **The Infinite Self-Healing Loop** | Bot PR failure triggers another triage run, resulting in an infinite token-burning loop. | Self-PR Loop Guard checking branch prefix (`soigne/*`) and bot author. |
| **P1** | **Ingestion & Parsing** | **Compiler (`tsc`) & Lint Failures** | Scraper regex focuses on Jest/Node runtime errors, missing TypeScript build diagnostics. | Extended pattern matchers for `tsc` error codes, ESLint, and bundle failures. |
| **P1** | **Git Flow & Delivery** | **PR Branch vs. Default Branch Routing** | Fixes for PR branches mistakenly target `main`, dragging in unmerged feature commits. | Event-aware base branch resolution (`push` vs `pull_request`). |
| **P1** | **Ingestion** | **Multi-Job & Matrix Workflows** | Service only inspects the first failed job, missing the true root cause in parallel jobs. | Multi-job log aggregator parsing all failed matrix containers in the run. |
| **P2** | **Agent Intelligence** | **Flaky Test False Positives** | Non-deterministic test jitter prompts agent to mutate working production code. | Zero-Touch Reproducibility Check (clean test retry before code modification). |
| **P2** | **Security & Compliance** | **High-Entropy Log Secret Masking** | CI logs dumped into LLM prompts leak API keys, DB passwords, and cloud credentials. | In-memory Shannon-entropy and regex secret scrubber prior to LLM/DB storage. |
| **P2** | **Agent Reasoning** | **Multi-File Context Blindspots** | Agent only inspects files directly cited in stack traces, missing changed dependencies. | Dynamic file inspection tools (`list_directory`, `inspect_definition`) in patch agent. |

---

## 🚨 P0 Scenarios (Critical Blockers)

### 1. Simultaneous Pushes on One Branch (Staleness & Race Conditions)

#### Problem Breakdown
1. **Scenario A (Rapid Commits by Single/Multiple Devs):** User 1 pushes Commit A to `feature/checkout`. Before CI concludes, User 2 (or User 1) pushes Commit B to the same branch.
2. **Scenario B (Concurrent CI Failures):** Both Commit A and Commit B fail CI. GitHub sends two webhook events (`workflow_run.completed (conclusion: failure)`).
3. **Current Vulnerability in [`webHookHandler.ts`](file:///d:/genAI/soigne/git_heal_be/src/features/webhooks/webHookHandler.ts):**
   - The handler immediately triggers `investigateRun(runId)` for both commits in parallel.
   - Commit A is already obsolete, but Soigné downloads logs, allocates an ephemeral sandbox, calls Gemini, and attempts to generate a diff against Commit A.
   - The resulting Pull Request targets a superseded git tree, causing merge conflicts or reverting Commit B's changes.

#### Architectural Blueprint

```mermaid
flowchart TD
    Webhook["GitHub Webhook: Run Failed (Commit X on branch)"] --> LockCheck["Acquire Mutex for (repoId:branch)"]
    LockCheck --> HeadCheck["Query GitHub API: GET /repos/.../branches/{branch}"]
    HeadCheck --> Compare{"Commit X == Branch HEAD?"}
    
    Compare -- "No (Stale / Superseded)" --> MarkSuperseded["Mark Run Status: 'SUPERSEDED'<br/>Skip LLM & Sandbox<br/>Record: 'Superseded by {latestSha}'"]
    Compare -- "Yes (Active Branch HEAD)" --> Investigate["Proceed to Triage & Patch Generation"]
    
    MarkSuperseded --> ReleaseLock["Release Mutex"]
    Investigate --> ReleaseLock
```

#### Implementation Strategy
- **Branch HEAD Validation:** Add `getBranchHeadSha(owner, repo, branch)` in [`githubService.ts`](file:///d:/genAI/soigne/git_heal_be/src/features/github/githubService.ts).
- **Execution Guard:** Before updating status to `INVESTIGATING`, compare `run.commitHash === currentHeadSha`.
- **Status Transition:** Introduce `SUPERSEDED` to `RunStatus` enum in Prisma schema. If superseded, record run step summary: `"Superseded by newer commit ${currentHeadSha.slice(0, 7)} pushed before triage."` and terminate early.

---

### 2. Multi-Error & Hybrid Triaging (Decoupled Dual-Track Pipeline)

#### Problem Breakdown
In realistic CI failures, multiple errors occur simultaneously:
- **Error A (Config/Infra):** `ECONNREFUSED` connecting to Redis or missing secret `STRIPE_API_KEY`.
- **Error B (Code Regression):** `TypeError: Cannot read properties of undefined` in `src/billing/service.ts`.

#### Current Vulnerability
1. **Premature Break in [`scraper.ts`](file:///d:/genAI/soigne/git_heal_be/src/features/runs/scraper.ts#L34-L57):**
   ```typescript
   // As soon as an infra error matches, it breaks the loop:
   if (/ECONNREFUSED|ENOTFOUND|ETIMEDOUT|missing required secret/i.test(line)) {
     failureLineIndex = i;
     detectedType = 'infra_error';
     errorMessage = line.trim();
     break; // <--- HALTS ENTIRE SCRAPING!
   }
   ```
2. **Early Abort in [`patchAgents.ts`](file:///d:/genAI/soigne/git_heal_be/src/features/agents/patchAgents.ts#L48-L68):**
   ```typescript
   if (run.failureReason === 'infra_error' || failingFiles.length === 0) {
     // Aborts without attempting any code patch
     return;
   }
   ```
Result: The system only alerts about the missing secret, leaving the broken TypeScript code unaddressed.

#### Architectural Blueprint

```mermaid
flowchart TD
    RawLogs["Raw CI Execution Log"] --> MultiScraper["Multi-Bucket Scraper Engine"]
    
    MultiScraper --> BucketCode["Bucket 1: Code Failures<br/>• Failing test assertions<br/>• Stack traces & file paths<br/>• Syntax & type errors"]
    MultiScraper --> BucketConfig["Bucket 2: Infra & Config<br/>• Missing secrets / ENV<br/>• Network timeouts (ECONNREFUSED)<br/>• Docker / Runner crash"]
    
    BucketCode & BucketConfig --> Classify{"Pipeline Classifier"}
    
    Classify -- "Code Only" --> PatchOnly["Gemini Patch Agent -> Sandbox Verification -> PR"]
    Classify -- "Config Only" --> RCAOnly["RCA Diagnostic Checklist -> Tag Author (No PR)"]
    Classify -- "Hybrid (Both Present)" --> DualTrack["Dual-Track Action:<br/>1. Generate code patch for Bucket 1<br/>2. Suppress secret failures in sandbox<br/>3. Open PR with code fix + append Config Warning"]
```

#### Implementation Strategy
- **Scraper Refactoring:** Replace single `detectedType` with a structured `LogDiagnosis` containing `codeFailures: CodeError[]` and `infraFailures: InfraError[]`.
- **Classification State:** Classify as `'code'`, `'infra'`, or `'hybrid'`.
- **Dual-Track Delivery:**
  - For `'hybrid'`, feed `codeFailures` to Gemini to fix the code regression.
  - Append an explicit notice in the Pull Request:
    > *"⚠️ **Action Required (Environment Config):** While fixing the code regression in `src/billing/service.ts`, Soigné also detected missing CI environment variable `STRIPE_API_KEY`. Please configure this in your repository settings."*

---

### 3. The "Infinite Healing Loop" (Self-PR Recursion Guard)

#### Problem Breakdown
1. Soigné creates fix branch `soigne/fix-auth-regression` and opens a PR.
2. GitHub Actions runs CI on `soigne/fix-auth-regression`.
3. If the fix fails CI (e.g. secondary test failure), GitHub dispatches a `workflow_run.completed` failure webhook.
4. Without an explicit guard, Soigné triages its own PR, attempts another fix, pushes or opens another PR, triggering a runaway infinite loop that exhausts API credits and floods repository notifications.

#### Implementation Strategy
Add a strict guard at the entry point of [`webHookHandler.ts`](file:///d:/genAI/soigne/git_heal_be/src/features/webhooks/webHookHandler.ts):
```typescript
const isSoigneBranch = run.head_branch.startsWith('soigne/');
const isSoigneAuthor = run.head_commit?.author?.name === 'soigne-bot[bot]' ||
                       run.head_commit?.author?.email?.includes('soigne');

if (isSoigneBranch || isSoigneAuthor) {
  console.log(`[Loop Guard] Ignoring CI failure on Soigné self-healing branch: ${run.head_branch}`);
  return;
}
```

---

## ⚠️ P1 Scenarios (Scraper Accuracy & Delivery Workflows)

### 4. Compiler (`tsc`) & Linter Matchers vs. Runtime Tests

#### Problem Breakdown
CI builds frequently fail at the compilation or linting stage before test runners execute:
- `error TS2322: Type 'string' is not assignable to type 'number'`
- `error TS2307: Cannot find module '@/components/Button'`
- `ESLint: 14:3 error 'token' is defined but never used (@typescript-eslint/no-unused-vars)`

Currently, [`scraper.ts`](file:///d:/genAI/soigne/git_heal_be/src/features/runs/scraper.ts) primarily looks for runtime test patterns (`FAIL`, `●`, `AssertionError`, `TypeError`). If a TypeScript build fails, the error type drops into `'unknown'`, and stack trace parsing fails to isolate file paths and line numbers.

#### Implementation Strategy
Expand regex matching in [`scraper.ts`](file:///d:/genAI/soigne/git_heal_be/src/features/runs/scraper.ts) with dedicated compiler patterns:
```typescript
// Match TypeScript compiler diagnostics: src/auth.ts(42,10): error TS2322: ...
const TS_ERROR_REGEX = /(?<path>[a-zA-Z0-9_\-\.\/]+?\.[tj]sx?)\((?<line>\d+),\d+\):\s+error\s+TS(?<code>\d+):\s+(?<msg>.+)/g;

// Match ESLint format: /path/file.ts: line 12, col 5, Error - ...
const ESLINT_REGEX = /(?<path>[a-zA-Z0-9_\-\.\/]+?\.[tj]sx?):(?<line>\d+):\d+:\s+(?<msg>error\s+.+)/g;
```

---

### 5. PR Branch vs. Default Branch Delivery Routing

#### Problem Breakdown
CI failures occur in two distinct git contexts:
1. **Push to default branch (`main`):**
   - Direct pushes cannot be made to protected branches.
   - Target: Branch `soigne/fix-<runId>` $\rightarrow$ PR targeting `main`.
2. **Pull Request event (`head_branch: feature/payment` $\rightarrow$ `base_branch: main`):**
   - Opening a PR targeting `main` for a failure that occurred on `feature/payment` would bundle all incomplete feature commits into `main`.
   - Target: The fix must either be pushed directly to `feature/payment` or opened as a PR targeting `feature/payment`.

#### Implementation Strategy
- Read `run.event` and payload PR context.
- If `run.event === 'pull_request'`, resolve target branch to `run.head_branch` instead of `repository.default_branch`.

---

### 6. Multi-Job & Matrix Workflows

#### Problem Breakdown
In matrix pipelines (e.g., `test (node 18)`, `test (node 20)`, `lint`, `e2e`):
[`githubService.ts`](file:///d:/genAI/soigne/git_heal_be/src/features/github/githubService.ts#L31) currently takes `jobs.find(job => job.conclusion === 'failure')`, selecting only the **first** failed job.
If `lint` failed due to formatting while `test (node 20)` failed due to a critical regression, the agent only fixes the formatting and misses the functional defect.

#### Implementation Strategy
Update `getFailedJob` to `getFailedJobs(owner, repo, runId)`:
- Iterate over all failed jobs.
- Aggregate error logs from all failing jobs into the multi-bucket scraper to construct a unified failure context.

---

## 🛡️ P2 Scenarios (Enterprise Hardening & Resilience)

### 7. Flaky Test Quarantine (Zero-Touch Reproducibility Check)

#### Problem Breakdown
Tests with race conditions, async timing jitter, or external dependency flakiness fail intermittently.
If Soigné attempts an AI patch immediately, Gemini will hallucinate changes to working code or alter test expectations.

#### Architectural Solution
Before invoking Gemini:
1. Execute the failing test command inside an unmodified sandbox workspace.
2. If the retry **passes cleanly** on unmodified code:
   - Mark Run as `FLAKY_TEST_DETECTED`.
   - Post an advisory comment tagging the author: *"Test failed in CI but passed cleanly on immediate isolated retry. Identified as flaky test; code was preserved."*
   - Skip patch generation.

---

### 8. High-Entropy Secret Masking in CI Logs

#### Problem Breakdown
Crash dumps and environment dumps often expose raw credentials:
- AWS access keys (`AKIA...`), GitHub PATs (`ghp_...`), JWT tokens, database connection URLs (`postgres://user:pass@host:5432/db`).
- Passing raw logs to third-party LLM APIs risks credential leakage and security non-compliance.

#### Architectural Solution
Implement an in-memory scrubber pipeline in [`scraper.ts`](file:///d:/genAI/soigne/git_heal_be/src/features/runs/scraper.ts) before any text is stored in Postgres or sent to Gemini:
```typescript
function maskSecrets(text: string): string {
  return text
    .replace(/(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9_]{36,255}/g, '[REDACTED_GITHUB_TOKEN]')
    .replace(/(?:postgres|mysql|mongodb):\/\/[^:]+:[^@]+@[^\s/]+/gi, '[REDACTED_DB_URL]')
    .replace(/AKIA[0-9A-Z]{16}/g, '[REDACTED_AWS_KEY]')
    .replace(/bearer\s+[a-zA-Z0-9_\-\.]{20,}/gi, 'Bearer [REDACTED_TOKEN]');
}
```

---

### 9. Multi-File Context Horizon & Dependency Traversal

#### Problem Breakdown
When `src/controller/auth.ts` fails because `src/services/auth.ts` changed an exported function signature, the stack trace only reports `src/controller/auth.ts`.
Currently, [`patchAgents.ts`](file:///d:/genAI/soigne/git_heal_be/src/features/agents/patchAgents.ts) only loads files in the stack trace. Gemini cannot see what `src/services/auth.ts` exports, resulting in guesswork.

#### Architectural Solution
Equip the Gemini agent with additional workspace inspection tools:
- `list_workspace_files`: Lets Gemini inspect repo directory structure.
- `search_workspace_code`: Enables ripgrep-style text searches across files for imported symbols.

---

## 🎯 Implementation Roadmap

```mermaid
flowchart LR
    subgraph Phase1["Phase 1: P0 Critical Blockers"]
        A1["1. Branch HEAD Staleness Gatekeeper"]
        A2["2. Multi-Bucket Scraper & Dual-Track Triage"]
        A3["3. Infinite Self-PR Loop Guard"]
    end
    
    subgraph Phase2["Phase 2: P1 Quality & Delivery"]
        B1["4. TypeScript & ESLint Scraper Matchers"]
        B2["5. PR vs Push Branch Target Routing"]
        B3["6. Multi-Job Aggregation"]
    end
    
    subgraph Phase3["Phase 3: P2 Production Hardening"]
        C1["7. Flaky Test Zero-Touch Check"]
        C2["8. Secret Scrubbing Pipeline"]
        C3["9. Dependency Traversal Tools"]
    end

    Phase1 --> Phase2 --> Phase3
```
