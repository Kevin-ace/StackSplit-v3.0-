# Agent Architecture & Workspaces

This file defines the roles, scopes, and protocols for the AI agents operating within this repository. 

---

## 🤖 Active Agents

### 1. Lead Architect / Orchestrator
*   **Primary Objective:** High-level system design, code review, and orchestrating multi-step development pipelines.
*   **Workspace Scope:** Entire repository (`/`).
*   **Permissions:** Read/Write.

### 2. Jules (Coding Specialist)
*   **Primary Objective:** Asynchronous feature implementation, refactoring, and targeted bug fixes.
*   **Workspace Scope:** Focuses on `/src`, `/components`, and `/lib`.
*   **Permissions:** Read/Write (restricted from modifying deployment configurations without manual approval).

### 3. Test & QA Automator
*   **Primary Objective:** Generating unit tests, verifying edge cases, and continuous integration troubleshooting.
*   **Workspace Scope:** `/tests` and isolated module testing.
*   **Permissions:** Read/Write within `/tests`; Read-Only for core source code.

---

## 📑 Context Windows & Project Mapping

To optimize context token usage and keep agents from wandering into irrelevant code, adhere to the following directory rules:

| Agent | Target Directories | Excluded Patterns |
| :--- | :--- | :--- |
| **Architect** | `/` | `**/node_modules/*`, `**/build/*` |
| **Jules** | `/src`, `/lib` | `**/tests/*`, `**/docs/*` |
| **QA Automator** | `/tests`, `/src` | `**/docs/*`, `**/.github/*` |

---

## ⚙️ Communication Protocols

*   **Handoffs:** When the Orchestrator assigns a task to Jules, it must provide a specific issue ID or a highly scoped markdown task list.
*   **State Sharing:** Agents read this directory's `.canvas` or state logs before initiating new multi-step tasks to prevent duplicate effort.
*   **Human-in-the-Loop (HITL):** Any changes affecting `package.json`, environment variables, or core security layouts require explicit user approval via the Antigravity prompt.

---

## ✅ Definition of Done (DoD)

Before any agent marks a task, feature, or bug fix as **Complete**, the following criteria must be entirely satisfied:

### 1. Code Quality & Standards
*   [ ] **No Placeholders:** Code must be fully implemented. No `// TODO`, `// FIXME`, or pseudo-code left in production files.
*   [ ] **Type Safety:** The code must pass all strict linting and static type checks (e.g., TypeScript/Linting errors).
*   [ ] **Error Handling:** All new async functions, API calls, and edge cases must include explicit try/catch blocks or robust error handling.

### 2. Testing & Verification
*   [ ] **Test Coverage:** Every new function or component must have a corresponding unit test in the `/tests` directory.
*   [ ] **Local Execution:** The test suite must pass 100% locally with zero regressions to existing code.

### 3. Documentation & State
*   [ ] **Self-Documentation:** Complex logic must include clear, concise comments. Public APIs or exported functions require updated JSDoc/Docstrings.
*   [ ] **Workspace Sync:** The agent must update the project's active state log or `.canvas` file, summarizing exactly what was changed and why.