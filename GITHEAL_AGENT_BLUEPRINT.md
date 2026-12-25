# GitHeal: Self-Healing CI/CD Platform & Multi-Agent Engine
> **An autonomous AI platform and multi-agent system that captures failing CI/CD pipeline tests, provides interactive developer oversight, debugs and verifies fixes inside isolated Docker sandboxes, and automatically submits verified pull requests.**

---

## 1. Executive Summary

### The Problem
When tests fail in CI/CD pipelines (GitHub Actions, GitLab CI), engineering teams lose productive hours context-switching:
- Parsing cryptic error logs, stack traces, and test output.
- Re-creating environments locally to reproduce runtime failures.
- Manually fixing trivial bugs (syntax errors, missing imports, null checks, broken unit tests).
- Incurring runaway LLM token costs without clear visibility into automated triage budgets.

### The Solution: GitHeal Platform
GitHeal combines a **modern developer control dashboard** with an **autonomous multi-agent reasoning engine**:
1. **GitHub Authentication & Fast Onboarding:** Sign in with GitHub OAuth, select repositories to monitor, or skip straight to the dashboard.
2. **Central Observability Dashboard:** Monitor connected repositories, real-time statuses (Healthy, Healing, Needs Review), MTTR graphs, and test failure patterns.
3. **Automated & Manual Build Triggers:** Listen for CI failure webhooks or manually trigger fixes directly from the UI.
4. **Transparent "Solve Steps" Execution:** Watch the live multi-agent workflow unfold step-by-step (Investigator $\rightarrow$ Coder $\rightarrow$ Sandbox Tester $\rightarrow$ Critic).
5. **Interactive Prompt Editor:** Customize agent prompts, coding standards, and forbidden files per repository.
6. **Real-Time Observability & Token Limit Governance:** Inspect live terminal streams, agent reasoning logs, and enforce hard token budgets with automatic circuit breakers.

---

## 2. Why This Project Stands Out to Hiring Managers

Most candidate portfolios present simple chatbot wrappers or basic prompt-chain scripts. GitHeal stands out because it demonstrates:
- **Full-Stack AI Platform Engineering:** End-to-end architecture featuring modern authentication, interactive dashboards, real-time WebSockets/SSE streaming, and prompt configuration.
- **Systems & Production Sandboxing:** Safe isolated Docker execution preventing Remote Code Execution (RCE) and local machine pollution.
- **Multi-Agent Closed-Loop Verification:** Separated Investigator, Coder, Tester, and Critic agents verifying every patch against deterministic test suites before touching Git.
- **Token & Cost Governance:** Built-in token budget trackers, rate-limiting, and circuit breakers preventing runaway LLM billing.
- **Enterprise ROI & Dev Velocity:** Measurably slashes CI Mean Time to Resolution (MTTR) while keeping developers firmly in the loop.

---

## 3. Complete End-to-End User Flow & UI/UX Architecture

```
┌─────────────────┐      ┌───────────────────────────┐      ┌─────────────────────────────┐
│ 1. AUTHENTICATE │ ───> │ 2. SELECT REPO / SKIP NOW │ ───> │ 3. DEVELOPER DASHBOARD      │
│ GitHub OAuth    │      │ 1-Click Connect or Skip   │      │ Repos, Statuses, Graphs     │
└─────────────────┘      └───────────────────────────┘      └──────────────┬──────────────┘
                                                                           │
                                 ┌─────────────────────────────────────────┴─────────────┐
                                 │                                                       │
                                 ▼                                                       ▼
                    ┌─────────────────────────┐                             ┌─────────────────────────┐
                    │ 4. ADD NEW REPOSITORY   │                             │ 5. PROMPT & AGENT EDITOR│
                    │ Webhook Setup & Secrets │                             │ Custom Prompts & Rules  │
                    └─────────────────────────┘                             └─────────────────────────┘
                                 │                                                       │
                                 └─────────────────────────┬─────────────────────────────┘
                                                           │
                                                           ▼
                                            ┌─────────────────────────────┐
                                            │ 6. TRIGGER ON BUILD FAIL    │
                                            │ CI Webhook / Manual Re-run  │
                                            └──────────────┬──────────────┘
                                                           │
                                                           ▼
                                            ┌─────────────────────────────┐
                                            │ 7. SOLVE STEPS & LIVE VIEW  │
                                            │ Real-time Agent & Sandbox   │
                                            └──────────────┬──────────────┘
                                                           │
                                                           ▼
                                            ┌─────────────────────────────┐
                                            │ 8. TOKEN LIMIT GOVERNOR     │
                                            │ Budget Meters & Circuit Brk │
                                            └──────────────┬──────────────┘
                                                           │
                                                           ▼
                                            ┌─────────────────────────────┐
                                            │ 9. VERIFIED PULL REQUEST    │
                                            │ 1-Click Merge on GitHub     │
                                            └─────────────────────────────┘
```

---

### Step 1: Authentication (`/auth` or `/login`)
- **Primary Method:** **GitHub OAuth 2.0** (`repo`, `read:org`, `workflow`, `write:repo_hook`).
- **Alternative Method:** **Personal Access Token (PAT)** for fine-grained organizational policies.
- **Capabilities Granted:**
  - Secure identity verification.
  - Automatic reading of repository lists and workflow failure runs.
  - Automatic registration of webhook endpoints on repositories.
  - Opening branches and Pull Requests under the authenticated GitHeal Bot identity.

---

### Step 2: Repository Selection & Onboarding (`/onboarding`)
- **Repository Selector:**
  - Searchable list of all repositories accessible under the user's GitHub account or organizations.
  - One-click **"Connect & Enable GitHeal"** button that automatically deploys the GitHub Actions webhook to the selected repository.
- **"Skip for Now" Action:**
  - Prominent **"Skip for now $\rightarrow$ Go to Dashboard"** button.
  - Bypasses immediate repository connection, allowing the developer to explore the dashboard immediately.
  - Populates dashboard with an interactive **"Demo Playground Repo"** (`demo-python-payment-service`) with pre-loaded mock build failures to test the platform safely.

---

### Step 3: Central Developer Dashboard (`/dashboard`)

The dashboard serves as mission control for repository health and automated healing activity:

#### 1. Repository Overview & Health Status Table
Displays all monitored repositories with live status tags:
- 🟢 **Healthy / Passing:** All CI builds green.
- 🟡 **Healing in Progress:** CI failed; GitHeal sandbox is actively diagnosing/patching.
- 🔵 **Healed (PR Ready):** Self-healing succeeded; sandbox verified; Pull Request awaiting merge.
- 🔴 **Escalated / Action Needed:** Automated budget reached or manual developer intervention required.
- ⚪ **Monitoring / Idle:** Webhook installed, waiting for pipeline activity.

#### 2. Reliability & Performance Graphs
- **Self-Healing Success Rate (%):** Proportion of failing CI builds resolved automatically vs escalated.
- **MTTR (Mean Time to Resolution) Trend:** Time taken from CI build failure to verified green PR (e.g., benchmarked at ~1.8 minutes).
- **Test Failure Distribution Chart:** Bar chart showing top flaky or failing test files across all repositories.
- **Monthly Token & Cost Consumption Chart:** Running spend breakdown across LLM models.

#### 3. "Add New Repo" Action
- Modal dialog with real-time search across GitHub repositories.
- Default settings auto-detection: detects Python (`pytest`), TypeScript/Node (`vitest`/`jest`), or Go (`go test`).
- 1-click webhook enablement.

---

### Step 4: Build Failure Triggers
GitHeal activates through two trigger modes:

1. **Automatic Webhook Trigger (Primary CI/CD Flow):**
   - GitHub webhook delivers `workflow_run.completed` with `conclusion: "failure"`.
   - GitHeal extracts: repository URL, commit SHA, branch name, failed job logs, and triggering workflow run ID.
2. **Manual Simulation / Re-run Trigger (Dashboard UI):**
   - From any repository card on the dashboard, developers can click **"Simulate Build Failure"** or **"Trigger Manual Heal"**.
   - Accepts a custom Git branch and test command (e.g., `pytest tests/test_auth.py`).

---

### Step 5: Solve Steps & Live Execution View ("View What Is Going On")

When a failure is triggered, the dashboard navigates to the **Live Healing Session** screen (`/runs/:id`), providing complete visual transparency into the multi-agent reasoning:

```
[ Step 1: Webhook Received ] ──> [ Step 2: Sandbox Initialized ] ──> [ Step 3: Investigator Diagnosis ]
                                                                                   │
[ Step 7: Verified PR Opened ] <── [ Step 6: Security Critic ] <── [ Step 4: Coder & Sandbox Test ]
```

#### The Visual Solve Steps Stepper
1. **Step 1: Webhook Ingested & Logs Parsed**
   - Extracts failed test names, exception types, and stack trace line numbers.
2. **Step 2: Ephemeral Docker Sandbox Provisioning**
   - Spins up an isolated container, mounts the workspace, and runs baseline tests to reproduce failure.
3. **Step 3: Investigator Agent (Root Cause Analysis)**
   - Correlates stack traces with AST source code; pinpoints exact culprit file and functions.
4. **Step 4: Coder Agent (Search & Replace Patch)**
   - Generates minimal surgical diffs targeting the bug.
5. **Step 5: Sandbox Verification & Time-Travel Rollback**
   - Applies the patch inside the container; re-runs the test suite.
   - If secondary regressions occur, executes **deterministic rollback** to checkpoint and retries.
6. **Step 6: Security & Quality Critic Agent**
   - Audits the passing diff for deleted assertions, security leaks, or unauthorized file changes.
7. **Step 7: PR Published & Developer Notified**
   - Commits fix to branch `githeal/fix-<branch>`, opens Pull Request with proof of sandbox pass.

#### "View What Is Going On" Real-Time Observability Panes
- **Agent Thought Stream:** Real-time stream of the agent's chain-of-thought (e.g., *"Investigator identified KeyError in auth_token parser; delegating to Coder to add default fallback"*).
- **Live Terminal / Docker Console:** Real-time streaming stdout/stderr output directly from the Docker container as `pytest` executes.
- **Unified Diff Viewer:** Interactive side-by-side Monaco / CodeMirror diff showing proposed code changes in real time before and after sandbox execution.

---

### Step 6: Prompt & Agent Configuration Editor (`/settings/prompts`)

Developers and engineering leads can fine-tune agent behavior to match team conventions:

#### 1. Agent Prompt Customization
- **Investigator Prompt Editor:** Define how deep the agent looks into dependencies, stack frames, and error categorization.
- **Coder Prompt Editor:** Set coding standards (e.g., PEP8, TypeScript strictness), comment conventions, and minimal diff preferences.
- **Critic & Security Prompt Editor:** Define prohibited modifications (e.g., "Never allow deleting tests or disabling linter checks", "Check for hardcoded secrets or environment variables").

#### 2. Dynamic Variable Injection
Prompts support template variables evaluated at runtime:
- `{{repo_name}}` — Current repository name.
- `{{failed_test}}` — Specific failing test path and signature.
- `{{error_trace}}` — Truncated runtime exception stack trace.
- `{{test_command}}` — Test execution command (`pytest`, `npm test`, etc.).
- `{{coding_standards}}` — Custom team rules stored in `.githeal/rules.md`.

#### 3. Repository-Level Overrides
- Configure per-repo settings, custom test commands, Docker base images (e.g., `python:3.11-slim`, `node:20-alpine`), and execution timeouts.

---

### Step 7: Token Limit Observability & Circuit Breakers ("What is the Token Limit Reached")

To eliminate the fear of runaway LLM costs, GitHeal implements granular token monitoring and hard circuit breakers:

#### 1. Real-Time Token & Budget Meter
Every active healing session displays a real-time HUD:
- **Session Token Counter:** `Prompt Tokens: 18,420` | `Completion Tokens: 2,150` | `Total: 20,570`.
- **Session Budget Progress Bar:** Visual indicator showing consumption against the session limit (e.g., `20,570 / 80,000 Tokens (25%)`).
- **Cost Estimation:** Estimated USD spend for the current run based on active model rates.
- **Per-Agent Token Breakdown:** Visual pie/bar breakdown showing tokens consumed by Investigator vs Coder vs Critic.

#### 2. Token Limit Reached Protocol (The Circuit Breaker)
When a healing session reaches the configured ceiling (default: 80,000 tokens or 3 retry cycles):

1. **Immediate Execution Freeze:** The Supervisor agent halts all further LLM calls immediately.
2. **State Preservation:** The current Docker container snapshot and Git checkpoint are saved for manual inspection.
3. **UI Alert Banner:** The dashboard displays:
   > ⚠️ **Token Budget Limit Reached (80,000 tokens)**  
   > *Self-healing paused to prevent runaway API billing. GitHeal generated 2 attempted patches, but the test suite has not fully passed.*
4. **Graceful Human Handoff (Options):**
   - **"Approve Budget Extension (+30,000 Tokens)"**: Let the agent continue for one more cycle.
   - **"Export Diagnostics & Create Issue"**: Automatically post a detailed diagnostic breakdown to GitHub as an issue or PR comment with error traces and attempted diffs.
   - **"Discard & Close Session"**: Tear down the container and release resources.

---

## 4. System Architecture & Component Interaction

```mermaid
flowchart TD
    subgraph Client ["Developer Web App (Next.js / React)"]
        UI_Auth[GitHub OAuth / Login]
        UI_Dash[Dashboard & Graphs]
        UI_Editor[Prompt & Rules Editor]
        UI_Live[Live Solve Steps & Stream]
        UI_Token[Token & Budget HUD]
    end

    subgraph BackendGateway ["GitHeal Backend API (FastAPI / Node.js)"]
        API[REST / Webhook Ingestion API]
        SSE[SSE / WebSocket Event Streamer]
        TokenGov[Token Governor & Circuit Breaker]
        DB[(SQLite / PostgreSQL & Redis)]
    end

    subgraph SupervisionLayer ["Supervisor Agent Orchestrator (LangGraph)"]
        S[Supervisor Orchestrator]
        M1[Investigator Agent]
        M2[Coder Agent]
        M3[Sandbox / Tester Agent]
        M4[Security Critic Agent]
    end

    subgraph SandboxLayer ["Docker Execution Engine"]
        DockerMgr[Docker Container Manager]
        Container[Isolated Docker Sandbox]
    end

    subgraph External ["External Services"]
        GH[GitHub API & Webhooks]
        LLM[LLM API: Claude 3.5 / GPT-4o]
    end

    UI_Auth --> API
    UI_Dash --> API
    UI_Editor --> API
    GH -->|Workflow Failure Webhook| API
    API --> DB
    API --> S
    S --> TokenGov
    TokenGov -->|Check Token Ceiling| LLM
    S --> M1 & M2 & M3 & M4
    M3 --> DockerMgr --> Container
    Container -->|Stdout / Stderr & Exit Code| DockerMgr --> S
    S --> SSE --> UI_Live
    TokenGov --> SSE --> UI_Token
    S -- Verified Green Diff --> GH
```

---

## 5. Advanced Enterprise Patterns

### 1. Multi-Agent Separation of Concerns
- **Supervisor (Lead Architect):** Manages overall session state, coordinates subagents, evaluates exit codes, and monitors token quotas.
- **Investigator (Root Cause Analyst):** Specialized in error log parsing, stack trace line matching, and AST navigation.
- **Coder (Patch Specialist):** Strictly instructed to generate surgical search/replace diffs without touching unrelated files.
- **Tester (Sandbox Orchestrator):** Controls the Docker container lifecycle and executes test commands safely.
- **Security & Critic (Quality Gate):** Independent reviewer auditing the passing diff to guarantee no deleted tests or security regressions.

### 2. Time-Travel & Deterministic Rollback
- Before each patch is applied, Git tags the commit (`checkpoint-attempt-N`).
- If an attempt fails or causes secondary tests to break, the Supervisor issues a hard reset (`git reset --hard checkpoint-attempt-0`), reverting to a clean state.
- Completely prevents "hallucination cascade" where subsequent attempts compound earlier errors.

### 3. Hardened Sandboxing & Resource Ceilings
- **Isolated Containers:** Code executes in ephemeral containers without root privileges or host filesystem access.
- **Execution Ceilings:** 30–60 second maximum execution timeout per test run with 512MB RAM ceiling to neutralize infinite loops and memory leaks.
- **Network Isolation:** Internal test execution disables external outbound network calls to block unauthorized data exfiltration.

---

## 6. Frontend & Backend Component Breakdown

| Module | Location / Tech | Responsibility |
| :--- | :--- | :--- |
| **Auth Service** | NextAuth.js / GitHub OAuth | Handles developer sign-in, token storage, and GitHub API permissions. |
| **Onboarding Modal** | React / Tailwind UI | Repo search, 1-click webhook deployment, and "Skip for now" navigation. |
| **Dashboard Views** | React / Recharts / Lucide | Status cards, repo tables, failure trends, MTTR charts, and token spend graphs. |
| **Live Solve Steps UI** | React / Framer Motion / Monaco | Visual stepper, live terminal streaming logs, real-time agent thought feed, and diff editor. |
| **Prompt Editor** | Monaco Editor / React Form | In-browser prompt and rules configuration with preview and test runs. |
| **Token Monitor HUD** | SSE Stream Consumer | Live token meter, progress bar, cost counter, and circuit breaker alert modals. |
| **API & Webhook Gateway** | FastAPI / Express.js | Ingests GitHub webhooks, verifies HMAC signatures, and manages asynchronous job queues. |
| **Agent Reasoning Engine** | LangGraph (Python) | Executes stateful supervisor graph with SQLite state checkpointers. |
| **Docker Engine** | Docker SDK (`docker-py`) | Spins up isolated containers, mounts repositories, captures terminal output. |

---

## 7. Recommended Technology Stack

| Layer | Recommended Technology | Rationale |
| :--- | :--- | :--- |
| **Frontend Framework** | **Next.js (App Router) + TypeScript** | Standard modern web stack with built-in SSR and API proxying. |
| **UI & Styling** | **Tailwind CSS + shadcn/ui** | Clean, accessible developer-focused dashboard components. |
| **Charts & Metrics** | **Recharts** | Lightweight, reactive graphing for MTTR, success rates, and token trends. |
| **Backend API** | **FastAPI (Python 3.11+)** | High performance async API; seamless native integration with LangGraph and Docker SDK. |
| **Agent Framework** | **LangGraph** | Industry standard for stateful multi-agent workflows and checkpointed time-travel. |
| **LLM Reasoning Core**| **Claude 3.5 Sonnet / OpenAI GPT-4o** | Best-in-class code intelligence, structured diff outputs, and instruction following. |
| **Sandboxing** | **Docker Engine (via `docker-py`)** | Secure runtime isolation and process resource caps (CPU/memory limits). |
| **Database & Queue** | **PostgreSQL / SQLite + Redis** | Persistent storage for repos, prompt configurations, and session transcripts. |
| **Streaming** | **Server-Sent Events (SSE)** | Unidirectional low-latency streaming for live logs, thoughts, and token counters. |

---

## 8. Implementation Roadmap

### Phase 1: Authentication, Onboarding & Dashboard UI (Days 1–3)
- [ ] Implement GitHub OAuth login and session handling.
- [ ] Build repo selector with 1-click webhook setup and **"Skip for now"** button to jump directly to the dashboard.
- [ ] Create central dashboard with repository statuses (Healthy, Healing, Needs Review) and Recharts metrics (MTTR, Success Rate).
- [ ] Add **"Add New Repo"** modal and **"Simulate Build Failure"** action for quick demonstration.

### Phase 2: Live Solve Steps & Terminal Stream (Days 4–6)
- [ ] Construct the 7-step visual **Solve Steps** execution stepper.
- [ ] Connect SSE/WebSocket stream to feed live Docker terminal output (`stdout`/`stderr`) and agent reasoning thoughts to the UI.
- [ ] Integrate side-by-side unified diff viewer showing proposed fixes before and after sandbox execution.

### Phase 3: Prompt Editor & Customization (Days 7–8)
- [ ] Build prompt configuration interface for Investigator, Coder, and Critic agents.
- [ ] Implement variable interpolation (`{{repo_name}}`, `{{failed_test}}`, `{{error_trace}}`).
- [ ] Persist customized prompts and coding rules per repository in the database.

### Phase 4: Docker Sandbox, Multi-Agent Graph & Time-Travel (Days 9–11)
- [ ] Implement LangGraph supervisor graph with Investigator, Coder, Tester, and Critic agents.
- [ ] Wire Docker SDK to spin up containers, enforce 30s timeouts, and capture exit codes.
- [ ] Implement Git commit checkpointing and deterministic time-travel rollback for regression prevention.

### Phase 5: Token Limit Governor & Circuit Breaker (Days 12–13)
- [ ] Implement real-time token tracking hook (prompt tokens, completion tokens, USD cost).
- [ ] Build token limit circuit breaker (halts run at ceiling, alerts user, offers extension or human handoff).
- [ ] Add per-agent token breakdown visualization in the live dashboard.

### Phase 6: GitHub Integration & Portfolio Polish (Days 14–15)
- [ ] Wire GitHub REST API to push verified fix branch and open Pull Request with proof of sandbox pass.
- [ ] Polish README, record a 2-minute video walkthrough showcasing the complete flow (OAuth $\rightarrow$ Dashboard $\rightarrow$ Webhook trigger $\rightarrow$ Live solve steps $\rightarrow$ Token HUD $\rightarrow$ Green PR).

---

## 9. Resume & Portfolio Impact

### Resume Bullet Points
- **GitHeal — Autonomous Multi-Agent CI/CD Self-Healing Platform**
  - Built an end-to-end developer platform featuring **GitHub OAuth**, an interactive **Next.js dashboard**, and real-time **SSE observability** for monitoring CI pipeline health.
  - Architected a **Multi-Agent Supervision system** (Supervisor, Investigator, Coder, Critic) using **LangGraph** and **Docker sandboxes** to autonomously resolve failing test suites.
  - Engineered a **deterministic time-travel rollback engine** via Git checkpoints, eliminating regression cascades and code hallucination rot.
  - Developed a **Token Budget & Circuit Breaker engine**, tracking real-time LLM token consumption and preventing runaway API costs with automatic execution freezing and graceful human handoff.
  - Integrated customizable **Prompt & Rules Editors**, allowing development teams to enforce coding standards and security policies across automated fixes.

### Interview Talking Points
1. **The Complete Developer Experience:** Explain how GitHeal moves beyond a raw CLI script into a production developer platform—from GitHub OAuth and onboarding to live terminal streams and prompt editing.
2. **Token & Cost Governance:** Discuss how you solved one of the biggest enterprise objections to AI agents—unpredictable token spend—by engineering hard circuit breakers and transparent per-agent budget tracking.
3. **Multi-Agent Division of Labor:** Explain why separating Investigator, Coder, and Critic prevents self-approval bias and ensures code meets strict security gates before opening a PR.
4. **Time-Travel Rollback Resilience:** Explain how checkpointing container and Git state guarantees that patches never introduce secondary regressions.
