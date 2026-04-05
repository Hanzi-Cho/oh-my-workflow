# Phase 3: Deployment Pipeline (The CLI)

The Deployment Pipeline is the bridge between the OMW Library and local developer projects.

## Deployment Method: Symbolic Linking
- **Key Feature**: We **link** instead of **copy**.
- **Result**: Any update in the OMW library (via Phase 1) is **instantly reflected** across all projects.

### [NEW] `scripts/setup.ps1`
An interactive PowerShell script for initializing a project with OMW.

**Usage**:
```powershell
# 1. Clone OMW to a central location (e.g., d:\hanwhaproject\oh-my-workflow)
# 2. Add OMW to your environment PATH.
# 3. In your new project folder:
omw init
```

**Selection Workflow**:
1. "Which tech stack are you using?" -> (A) Node.js (B) Kotlin (C) Go (D) React Native.
2. "What's the project stage?" -> (1) Startup MVP (2) Industrial Grade (3) Scale-up.
3. "Linking Core workflows..." -> Success.
4. "Linking Backend/Kotlin and Persona/Industrial..." -> Success.

---

### [NEW] Environment Configuration
- `$env:OMW_PATH`: Points to the master OMW clone.
- `.omwrc`: Local project configuration file storing the selected module choices.

---

### [NEW] MCP Server (`src/mcp/server.ts`)
- OMW will include an MCP server to provide context to AI agents (Cursor, Claude, etc.).
- **Operation**: Agents can Query OMW for the latest "Best Practice" for a specific domain without needing the files locally.
