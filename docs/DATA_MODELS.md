# TaskFlow — Data Models Document

**Document Version:** 1.0  
**Project:** TaskFlow  
**Document Status:** Approved — Version 1.0 
**Related Documents:** PRD.md, SRS.md, ARCHITECTURE.md, ADR-001-frontend-stack.md, ADR-002-state-management.md  
**Next Action:** Review and approve Data Models.

---

## 1. Purpose

This document defines the data structures, relationships, validation rules, and business constraints used by TaskFlow.

It establishes a consistent data model before application development begins.

The initial implementation will use TypeScript interfaces and types. Browser persistence will be introduced in a later development phase.

## 2. Data Modeling Principles

TaskFlow data models must follow these principles:

- Use TypeScript for static type safety.
- Give every project and task a unique identifier.
- Keep project and task relationships consistent.
- Use explicit types for task status and priority.
- Store dates in a consistent ISO 8601 format.
- Separate stored data from calculated values.
- Validate data before accepting user input.
- Never automatically delete tasks when deleting projects.
- Keep the data model suitable for future expansion.

## 3. Core Entities

The MVP contains two primary entities:

1. Project
2. Task

A project can contain multiple tasks.

Every task must belong to exactly one existing project.

## 4. Project Data Model

### 4.1 Project Properties

| Property | Type | Required | Description |
|---|---|---|---|
| id | string | Yes | Unique project identifier |
| name | string | Yes | Project name |
| description | string | No | Project description |
| color | string | No | Project display color |
| createdAt | string | Yes | Creation timestamp |
| updatedAt | string | Yes | Last modification timestamp |

### 4.2 TypeScript Interface

```typescript
export interface Project {
  id: string;
  name: string;
  description: string;
  color: string;
  createdAt: string;
  updatedAt: string;
}
```

### 4.3 Project Validation Rules

- Project ID must be unique and non-empty.
- Project name is required.
- Project name must contain between 2 and 50 characters after trimming whitespace.
- Description is optional.
- Description must not exceed 500 characters.
- Color must be a valid supported color value.
- Creation and modification timestamps must contain valid ISO 8601 date-time values.
- Updating a project must update its `updatedAt` value.
- A project must not be deleted while associated tasks exist.

## 5. Task Data Model

### 5.1 Task Properties

| Property | Type | Required | Description |
|---|---|---|---|
| id | string | Yes | Unique task identifier |
| projectId | string | Yes | ID of the associated project |
| title | string | Yes | Task title |
| description | string | No | Task description |
| status | TaskStatus | Yes | Current task status |
| priority | TaskPriority | Yes | Task priority |
| dueDate | string or null | No | Optional due date |
| createdAt | string | Yes | Creation timestamp |
| updatedAt | string | Yes | Last modification timestamp |

### 5.2 TypeScript Interface

```typescript
export interface Task {
  id: string;
  projectId: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate: string | null;
  createdAt: string;
  updatedAt: string;
}
```

### 5.3 Task Validation Rules

- Task ID must be unique and non-empty.
- Task title is required.
- Task title must contain between 2 and 100 characters after trimming whitespace.
- Description is optional and must not exceed 2000 characters.
- Every task must reference an existing project.
- Status must be one of the supported task statuses.
- Priority must be one of the supported priority values.
- Due date may be empty.
- If provided, due date must be a valid date in `YYYY-MM-DD` format.
- Creation and modification timestamps must contain valid ISO 8601 date-time values.
- Updating a task must update its `updatedAt` value.

## 6. Task Status Model

TaskFlow uses three task statuses.

```typescript
export type TaskStatus =
  | "todo"
  | "in-progress"
  | "done";
```

| Status | Display Name | Meaning |
|---|---|---|
| todo | To Do | Task has not started |
| in-progress | In Progress | Task is currently being worked on |
| done | Done | Task has been completed |

### Status Rules

- Every task must have exactly one status.
- New tasks must default to `todo`.
- Moving a task between Kanban columns must update its status.
- A task with `done` status counts as completed.
- A task must never have an unsupported status value.

## 7. Task Priority Model

TaskFlow uses three priority levels.

```typescript
export type TaskPriority =
  | "low"
  | "medium"
  | "high";
```

| Priority | Display Name | Meaning |
|---|---|---|
| low | Low | Can be completed without urgency |
| medium | Medium | Normal importance |
| high | High | Requires greater attention |

### Priority Rules

- Every task must have exactly one priority.
- New tasks must default to `medium`.
- Priority must be one of the supported values.
- Changing priority must update the task's `updatedAt` value.

## 8. Entity Relationships

### 8.1 Project-to-Task Relationship

The relationship between projects and tasks is one-to-many.

- One project can have zero or multiple tasks.
- Every task belongs to exactly one project.
- A task cannot reference a nonexistent project.

### 8.2 Relationship Diagram

```text
+----------------------+
|        Project       |
+----------------------+
| id                   |
| name                 |
| description          |
| color                |
| createdAt            |
| updatedAt            |
+----------------------+
           |
           | 1
           |
           | 0..*
           |
+----------------------+
|         Task         |
+----------------------+
| id                   |
| projectId            |
| title                |
| description          |
| status               |
| priority             |
| dueDate              |
| createdAt            |
| updatedAt            |
+----------------------+
```

### 8.3 Relationship Integrity Rules

- `Task.projectId` must reference an existing `Project.id`.
- A task cannot exist without an associated project.
- Moving a task to another project must update its `projectId`.
- A project with associated tasks cannot be deleted.
- Associated tasks must first be moved to another existing project or deleted individually.
- The application must never automatically delete associated tasks.

## 9. Project Progress Calculation

Project progress is a derived value. It must not be independently stored in the Project entity.

### Formula

```text
Project Progress =
(Completed Tasks / Total Tasks) × 100
```

Where:

- Completed Tasks = number of associated tasks with status `done`.
- Total Tasks = all tasks associated with the project.

### Rules

- A project with no tasks has 0% progress.
- Only tasks with `done` status count as completed.
- Progress must be recalculated when a task is created, deleted, moved, or changes status or project association.
- Displayed progress must be between 0% and 100%.

### Example

| Total Tasks | Completed Tasks | Progress |
|---:|---:|---:|
| 0 | 0 | 0% |
| 4 | 1 | 25% |
| 5 | 3 | 60% |
| 10 | 10 | 100% |

## 10. Dashboard Derived Data

Dashboard statistics must be calculated from the current project and task collections.

The following values are derived:

| Metric | Calculation |
|---|---|
| Total Projects | Number of projects |
| Total Tasks | Number of tasks |
| Completed Tasks | Tasks with `done` status |
| Pending Tasks | Tasks without `done` status |
| In Progress Tasks | Tasks with `in-progress` status |
| To Do Tasks | Tasks with `todo` status |
| Completion Rate | Completed tasks divided by total tasks, multiplied by 100 |

If there are no tasks, the overall completion rate must be 0%.

Derived statistics must update when the underlying project or task data changes.

## 11. Search and Filtering Data

Search and filtering operate on existing project and task properties.

### Searchable Task Properties

- Task title.
- Task description.

### Searchable Project Properties

- Project name.
- Project description.

### Filterable Task Properties

- Status.
- Priority.
- Associated project.

Search and filtering must not modify the original stored entities.

## 12. Date and Time Standards

- Store creation and modification timestamps as ISO 8601 date-time strings.
- Use UTC timestamps for `createdAt` and `updatedAt`.
- Store due dates as date-only strings using `YYYY-MM-DD`.
- Display dates according to the application's presentation requirements.
- Validate date values before accepting them.
- Do not use formatted display dates as stored date values.

## 13. Identifier Strategy

Every project and task must have a unique identifier.

The application will use `crypto.randomUUID()` where supported.

Example:

```typescript
const projectId = crypto.randomUUID();
const taskId = crypto.randomUUID();
```

Identifiers must remain unchanged when an existing entity is edited.

## 14. Initial Application Data

TaskFlow may use mock data during early development.

Initial mock data should contain:

- Multiple projects.
- Tasks with different statuses.
- Tasks with different priority levels.
- Projects with no tasks.
- Projects with completed and incomplete tasks.

Mock data must follow the same TypeScript interfaces and validation rules as real application data.

## 15. Data Integrity and Error Handling

The application must protect the consistency of its data.

Required rules:

- Reject duplicate project IDs and task IDs.
- Reject tasks referencing nonexistent projects.
- Reject unsupported status and priority values.
- Validate imported or restored data before using it.
- Prevent project deletion when associated tasks exist.
- Prevent task deletion without explicit confirmation.
- Preserve task data when deletion is cancelled.
- Handle invalid or corrupted browser-stored data safely.
- Avoid partial updates that leave project and task relationships inconsistent.

## 16. Future Extensibility

The data model may be extended in future versions to support:

- User accounts.
- Team workspaces.
- Task assignments.
- Task comments.
- Labels and tags.
- Subtasks.
- Attachments.
- Activity history.
- Notifications.
- Backend database synchronization.

These properties are outside the MVP and must not be implemented without an approved requirement.

## 17. Type Organization

The proposed TypeScript type organization is:

```text
src/
└── types/
    ├── project.ts
    ├── task.ts
    └── index.ts
```

Responsibilities:

- `project.ts`: Project interface.
- `task.ts`: Task interface and task-related types.
- `index.ts`: Central exports for shared types.

These files will be created during the application foundation phase.

## 18. Acceptance Criteria

This document is ready for approval when:

- Project properties are defined.
- Task properties are defined.
- Task status and priority types are defined.
- Project-to-task relationships are documented.
- Validation rules are specified.
- Project progress calculation is defined.
- Dashboard derived metrics are defined.
- Date and identifier standards are documented.
- Data integrity rules match the SRS.
- Future extensions are separated from MVP requirements.

## 19. Related Documents

- `PRD.md`
- `SRS.md`
- `USER_FLOWS.md`
- `ARCHITECTURE.md`
- `ADR-001-frontend-stack.md`
- `ADR-002-state-management.md`

---

**Document Status:** Approved — Version 1.0  
**Related Documents:** PRD.md, SRS.md, ARCHITECTURE.md, ADR-001-frontend-stack.md, ADR-002-state-management.md  
**Next Action:** Review and approve Data Models / Review TESTING_STRATEGY.md