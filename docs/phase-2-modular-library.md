# Phase 2: Modular Library (The Library)

The Modular Library is a collection of expert-written AI workflows and rule sets organized by tech stack and project characteristics.

## Library Structure

### `modules/core/` (Essential)
- `verification-before-completion.md`: Mandatory quality gate.
- `conventional-commits.md`: Rules for Git message formatting.
- `documentation-style.md`: Guidelines for writing README/Docs.

### `modules/backend/` (Language/Framework Specific)
- `kotlin-spring-boot/`: Kotlin-specific rules, Coroutine best practices, DI patterns.
- `nestjs-typescript/`: NestJS module structure, guard/pipe usage.
- `go-industrial/`: High-performance Go, error handling, worker pools.

### `modules/frontend/` (Native/Web)
- `react-native-gstack/`: RN specialized rules for cross-platform components.
- `nextjs-app-router/`: Server component patterns, SEO optimization.

### `modules/persona/` (Role/Context Specific)
- `startup-mvp/`: Speed-focused, less strict but robust.
- `scale-up/`: Reliability-focused, intensive testing requirements.
- `industrial-embedded/`: Safety-critical, strict WAL/watchdog patterns.

## Metadata Tagging (Metadata.yaml)
Each module contains a `metadata.yaml` to define its dependencies:
```yaml
name: "kotlin-spring-boot"
category: "backend"
depends_on:
  - "core/verification-before-completion"
  - "core/conventional-commits"
compatible_with:
  - "persona/scale-up"
```
This metadata is used by the Phase 3 CLI to resolve all necessary rules for a specific project.
