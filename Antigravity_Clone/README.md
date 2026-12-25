# Antigravity Clone — LangChain & LangGraph Mastery Roadmap

A hands-on project to build an **AI coding agent** (like Antigravity / Cursor / Claude Code) in **TypeScript** while mastering **all core and advanced LangChain + LangGraph scenarios**, including **Guardrails** and **Evals**.

---

## Tech Stack (Recommended)
- **Runtime & Language:** Node.js + TypeScript (`tsx` for running scripts)
- **Orchestration:** `@langchain/langgraph`
- **LLM & Tools:** `@langchain/core` + your model provider (e.g., `@langchain/google-genai` or `@langchain/openai`)
- **Schemas & Validation:** `zod`
- **Persistence:** `@langchain/langgraph-checkpoint-sqlite`
- **Testing & Evals:** `vitest`

---

## Priority Legend
- **P0 (Critical):** Core agent loop—nothing works without this.
- **P1 (High):** Safety, persistence, guardrails, and evals—required for a real, reliable agent.
- **P2 (Medium):** Context scaling, RAG, and multi-agent orchestration.
- **P3 (Bonus):** Cross-project memory and background automation.

---

## Phased Roadmap & Schedule

### Phase 1: Core Coding Agent Loop (Days 1–3)
**Goal:** Build a working CLI agent that can read, search, edit files, and run terminal commands.

| Priority | Task | What You Learn (LangChain / LangGraph) | Done |
| :--- | :--- | :--- | :---: |
| **P0** | Set up TypeScript project, LLM client, and basic CLI prompt loop | Chat models, messages (`HumanMessage`, `AIMessage`) | [ ] |
| **P0** | Create core tools: `readFile`, `writeFile`, `searchCode`, `runCommand` | `tool()` with `zod` schemas | [ ] |
| **P0** | Build the ReAct agent graph (`agent` node ↔ `ToolNode`) | `StateGraph`, `MessagesAnnotation`, `ToolNode`, `toolsCondition` | [ ] |
| **P0** | Stream tokens and tool-call status updates to the terminal | `graph.stream()` (`messages` & `updates` stream modes) | [ ] |
| **P1** | Add a Planner node that outputs a structured step-by-step checklist | `withStructuredOutput(ZodSchema)` | [ ] |

---

### Phase 2: Persistence, Guardrails & Human-in-the-Loop (Days 4–7)
**Goal:** Make the agent safe, resumable, and undoable.

| Priority | Task | What You Learn (LangChain / LangGraph) | Done |
| :--- | :--- | :--- | :---: |
| **P0** | Add SQLite checkpointing so conversations resume by `thread_id` | `SqliteSaver`, `configurable: { thread_id }` | [ ] |
| **P1** | Add Human-in-the-Loop approval before running shell commands or deleting files | `interrupt()` and resuming with `new Command({ resume })` | [ ] |
| **P1** | **Input & Tool Guardrails:** Block path traversal (`../`), block dangerous commands (`rm -rf`), and redact secrets/PII | Tool wrapper validation, deterministic regex checks | [ ] |
| **P1** | **Error Recovery:** Catch tool/JSON errors and let the agent self-correct (up to N retries) | Error-handling edges, `RetryPolicy`, max-iterations cap | [ ] |
| **P2** | **Time-Travel:** Let the user rewind to a previous checkpoint and fork from an earlier step | `graph.getStateHistory()`, replaying from `checkpoint_id` | [ ] |

---

### Phase 3: Context Management & Codebase RAG (Days 8–11)
**Goal:** Handle large repositories and long coding sessions without overflowing the context window.

| Priority | Task | What You Learn (LangChain / LangGraph) | Done |
| :--- | :--- | :--- | :---: |
| **P1** | **Context Compaction:** Trim or summarize old tool outputs when token count gets high | `trimMessages`, summarization node, custom state reducers | [ ] |
| **P2** | **Semantic Code Search (RAG):** Index repo files into a vector store and expose a `semanticSearch` tool | Document loaders, code splitters, embeddings, vector store, retriever tool | [ ] |
| **P2** | **Output Guardrails:** Verify generated code/edits don't leak env vars or break required response schemas | Post-model validation node | [ ] |

---

### Phase 4: Subagents & Parallel Execution (Days 12–15)
**Goal:** Split complex work across specialized agents.

| Priority | Task | What You Learn (LangChain / LangGraph) | Done |
| :--- | :--- | :--- | :---: |
| **P2** | **Researcher Subagent:** Spawn an isolated read-only subagent to explore the codebase and return a summary | Subgraphs (nested `StateGraph`), isolated context | [ ] |
| **P2** | **Parallel Map-Reduce:** Review or lint multiple files concurrently and merge findings | LangGraph `Send` API + state reducer to aggregate results | [ ] |
| **P2** | **Coder ↔ Reviewer Loop:** Have a Reviewer node critique code changes before finalizing | Multi-node conditional routing | [ ] |

---

### Phase 5: Evals & Observability (Days 16–18)
**Goal:** Measure agent quality objectively before changing prompts or models.

| Priority | Task | What You Learn (Testing / Evals) | Done |
| :--- | :--- | :--- | :---: |
| **P1** | Write Vitest unit tests (`*.test.ts`) for guardrails, path sandboxing, and Zod schemas | Deterministic testing | [ ] |
| **P1** | Build a mini eval dataset (10–20 coding tasks in a sample sandbox repo) | Eval dataset design | [ ] |
| **P1** | Write `*.eval.ts` with deterministic checks (did tests pass?) + **LLM-as-a-Judge** (code quality/plan adherence) | Pass-rate thresholds, LLM-as-a-Judge | [ ] |
| **P2** | Enable tracing (LangSmith or local JSONL trace logger) to inspect latency, token cost, and node paths | Observability & debugging | [ ] |

---

### Phase 6: Bonus Mastery Scenarios (Days 19–21)
**Goal:** Cover the remaining edge-case LangGraph features.

| Priority | Task | What You Learn (LangChain / LangGraph) | Done |
| :--- | :--- | :--- | :---: |
| **P3** | **Long-Term Memory:** Remember user preferences (e.g., *"always use pnpm"*, *"prefer Vitest"*) across different projects | LangGraph `Store` (cross-thread memory) | [ ] |
| **P3** | **Background Automation:** Run a scheduled/triggered task (e.g., scan repo for TODOs or review latest git diff) | Event/cron-triggered graph runs | [ ] |

---

## Suggested Project Structure

```text
Antigravity_clone/
├── src/
│   ├── index.ts                # CLI entry point & streaming UI
│   ├── graph/
│   │   ├── state.ts            # State annotations & reducers
│   │   ├── mainGraph.ts        # Core StateGraph + checkpointer
│   │   ├── subagents/
│   │   │   └── researcher.ts   # Isolated read-only subgraph
│   │   └── nodes/
│   │       ├── planner.ts      # Structured plan generator
│   │       └── compactor.ts    # Context summarization node
│   ├── tools/
│   │   ├── files.ts            # readFile, writeFile, searchCode
│   │   ├── shell.ts            # runCommand (with HITL interrupt)
│   │   └── rag.ts              # semanticSearch retriever tool
│   └── guardrails/
│       ├── input.ts            # PII/secret redaction, prompt checks
│       └── sandbox.ts          # Path & command allowlist/blocklist
├── tests/
│   ├── guardrails.test.ts      # Fast deterministic unit tests
│   └── agent.eval.ts           # LLM-as-a-Judge & task-completion evals
├── package.json
├── tsconfig.json
└── README.md
```

---

## Daily Habit for Success
1. **Build one vertical slice at a time:** Don't add subagents or RAG until Phase 1 & Phase 2 work end-to-end.
2. **Every bug becomes an eval case:** Whenever the agent makes a mistake (e.g., edits the wrong file or loops forever), add that prompt to `tests/agent.eval.ts`.
3. **Never rely on prompts alone for safety:** Enforce file paths and dangerous command blocks in TypeScript code inside your guardrails/tools.
