# Phase 1: Evolution Engine (The Core Engine)

The Evolution Engine is responsible for keeping OhMyWorkflow (OMW) up-to-date with the latest best practices from the global AI development community.

## Components

### 1. Watcher (OMW-Watcher)
- **Role**: Source Monitor.
- **Input**: A list of GitHub repository URLs (e.g., `git@github.com:steve-dev/awesome-cursorrules.git`, `git@github.com:antigravity-ai/antigravity-skills.git`).
- **Action**:
  - Periodically checks for new commits.
  - Pulls updated files to a `tmp/` directory.
  - Generates a "Delta Report" identifying what has changed (new rules, updated skills, etc.).

### 2. Evolver (OMW-Evolver)
- **Role**: AI Architect (LangGraph-based).
- **Process**:
  - **Node: Analysis**: Read the Delta Report and compare with current local `modules/`.
  - **Node: Reasoning**: Decide if the update is beneficial.
    - *Scenario A*: Better prompt engineering for Kotlin. -> Update local module.
    - *Scenario B*: New skill for AWS Lambda. -> Add as a new module.
    - *Scenario C*: Contradictory rules. -> Flag for human review or prioritize existing OMW standards.
  - **Node: Refactoring**: Rewrite the local rules/workflows to incorporate improvements.
  - **Node: Validation**: Ensure the generated files are syntactically correct and follow OMW formatting rules.

### 3. Sync Agent
- **Role**: Local Committer.
- **Action**: Applies changes to `modules/` and commits them with a descriptive message (e.g., `OMW-Auto: Updated Kotlin rules based on Awesome-Cursorrules #v1.2`).

## Data Flow
```mermaid
graph TD
    A[External Repos] -->|Watch| B[OMW-Watcher]
    B -->|New Deltas| C[OMW-Evolver]
    C -->|Analyze & Refactor| D[Updated Modules]
    D -->|Test & Validate| E[OMW-Master Library]
    E -->|Symlinks| F[Local Projects]
```
