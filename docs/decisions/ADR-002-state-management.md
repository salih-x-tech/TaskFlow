# ADR-002 — State Management Strategy

**Project:** TaskFlow  
**ADR Number:** 002  
**Status:** Accepted
**Date:** 2026-11-16  
**Decision Area:** Application State Management

---

## 1. Context

TaskFlow requires application state to manage projects, tasks, themes, and other shared application information.

Multiple components and features need access to the same project and task data.

The state management solution must keep data consistent, reduce unnecessary complexity, and support maintainable feature-based development.

## 2. Decision

TaskFlow will use **Zustand** for global application state management.

Different state categories will use the most appropriate state management approach:

| State Category | Proposed Solution |
|---|---|
| Projects | Zustand |
| Tasks | Zustand |
| Theme selection | Zustand |
| Form values | React Hook Form |
| Temporary component UI state | React useState |
| Derived application values | Selectors and reusable calculation functions |

Global state will be separated into logical stores where appropriate.

Initial proposed stores:

- Project Store
- Task Store
- Theme Store

## 3. Alternatives Considered

### React Context API

React Context can share application data between components.

However, using Context alone for frequently changing project and task collections may introduce unnecessary re-rendering and more manual state management.

### Redux Toolkit

Redux Toolkit provides structured global state management, middleware, and a mature ecosystem.

However, its additional setup and conventions may be unnecessary for the current MVP.

### Zustand

Zustand provides a lightweight store-based approach with selectors and minimal setup.

It is suitable for sharing project and task state across multiple features.

## 4. Reasons for the Decision

- Minimal configuration.
- Straightforward React integration.
- Selective state subscriptions.
- Separation of project and task state.
- Suitable for feature-based architecture.
- Less boilerplate than a traditional Redux implementation.

## 5. State Management Rules

### 5.1 Global State

Use Zustand for shared application data that multiple features need to access.

### 5.2 Local Component State

Use React's built-in state for temporary UI information.

Examples:

- Whether a dropdown is open.
- Whether a dialog is visible.
- Temporary tab selection.

### 5.3 Form State

Use React Hook Form for form values, submission state, and validation interaction.

Do not duplicate the same form values in Zustand without a specific requirement.

### 5.4 Derived State

Do not independently store values that can be calculated from existing project and task data.

Examples:

- Total task count.
- Completed task count.
- Pending task count.
- Project progress.
- Task distribution by status.
- Analytics summaries.

Calculate these values through selectors or reusable functions.

### 5.5 Persistence

Zustand will initially manage in-memory application state.

Browser persistence will be introduced separately during the persistence roadmap phase.

The persistence implementation must validate stored data before restoring it.

## 6. Consequences

### Positive Consequences

- Simple global state management.
- Reduced unnecessary state duplication.
- Easier sharing of data between features.
- Improved separation between application state and form state.
- Testable business logic.

### Negative Consequences

- Developers must understand when to use global versus local state.
- Poor store design could create unnecessary dependencies.
- Derived state must be calculated consistently.
- Persistence requires additional implementation and error handling.

## 7. Future Considerations

If TaskFlow introduces a backend, authentication, or real-time collaboration, the state management strategy must be reviewed.

Any major change must be documented in a new or updated ADR.

## 8. Related Documents

- `SRS.md`
- `ARCHITECTURE.md`
- `ADR-001-frontend-stack.md`

---

**ADR Status:** Accepted  
**Next Action:** Implement the approved state management strategy according to ARCHITECTURE.md.