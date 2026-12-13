# TaskFlow — User Flows

**Document Version:** 1.0
**Project:** TaskFlow
**Document Status:** Approved — Version 1.0
**Related Documents:** PRD.md, SRS.md

---

## 1. Introduction

This document describes the main user journeys and interactions within TaskFlow.

It defines how users navigate the application, manage projects and tasks, monitor progress, and configure their workspace.

The purpose is to establish clear interaction flows before frontend implementation begins.

## 2. User Roles

### 2.1 Individual Workspace User

The MVP supports one individual user working in a personal workspace.

The user can:

- View dashboard information.
- Create, edit, and delete projects.
- Create, edit, and delete tasks.
- Organize tasks using a Kanban board.
- Search and filter projects and tasks.
- Switch between light and dark themes.
- View project progress and analytics.

Authentication and multiple user roles are outside the MVP scope.

## 3. Application Navigation

The application will provide the following main navigation areas:

| Navigation Item | Purpose |
|---|---|
| Dashboard | Overview of projects, tasks, and progress |
| Projects | Manage all projects |
| My Tasks | View and manage tasks |
| Board | Manage tasks using Kanban columns |
| Analytics | View productivity statistics |
| Settings | Configure application preferences |

The navigation must remain usable on desktop, tablet, and mobile devices.

## 4. User Flow 1 — Application Entry

**Goal:** Allow the user to enter TaskFlow and access the dashboard.

**Flow:**

1. User opens TaskFlow in a browser.
2. Application loads its main interface.
3. Application checks for previously saved workspace data when browser persistence is implemented.
4. If valid data exists, the application restores it.
5. If no saved data exists, the application displays an initial empty workspace.
6. User lands on the Dashboard.

**Alternative flows:**

- If saved data is missing, initialize an empty workspace.
- If saved data is corrupted or invalid, recover safely without crashing.
- If browser storage is unavailable, display an appropriate message.

**Expected Result:** The user can access the dashboard without an authentication process.

## 5. User Flow 2 — Dashboard

**Goal:** Give the user a quick overview of their workspace.

**Flow:**

1. User opens Dashboard.
2. Application displays total projects.
3. Application displays total tasks.
4. Application displays completed tasks.
5. Application displays pending tasks.
6. Application displays project progress.
7. User can navigate to Projects, My Tasks, Board, or Analytics.

**Alternative flows:**

- If no projects exist, display a project empty state with a Create Project action.
- If no tasks exist, display an appropriate task empty state.
- If some tasks are completed, update the dashboard statistics automatically.

**Expected Result:** Dashboard information reflects the current workspace data.

## 6. User Flow 3 — Create a Project

**Goal:** Allow the user to create a new project.

**Flow:**

1. User opens Projects.
2. User selects Create Project.
3. Application displays the project form.
4. User enters a project name.
5. User optionally enters a description.
6. User selects Save Project.
7. Application validates the form.
8. If valid, application creates the project with a unique ID.
9. Application displays the new project in the project list.

**Alternative flows:**

- If the project name is empty, display a validation error.
- If the name contains only whitespace, reject it.
- If the user cancels, return without creating a project.

**Expected Result:** A valid project is created and displayed.

## 7. User Flow 4 — View and Edit a Project

**Goal:** Allow the user to inspect and update project information.

**View flow:**

1. User opens Projects.
2. User selects a project.
3. Application displays its information.
4. Application displays associated tasks.
5. Application displays calculated project progress.

**Edit flow:**

1. User opens a project.
2. User selects Edit Project.
3. Application displays the existing project information in an editable form.
4. User changes the project name or description.
5. User selects Save Changes.
6. Application validates the updated information.
7. Application updates the project.
8. Application displays the updated information.

**Alternative flows:**

- Invalid project names must be rejected.
- Canceling the edit must not save changes.

**Expected Result:** The project information is updated without affecting its associated tasks.

## 8. User Flow 5 — Delete a Project

**Goal:** Allow deletion of projects without accidentally losing associated tasks.

**Flow:**

1. User opens Projects.
2. User selects a project.
3. User selects Delete Project.
4. Application checks whether the project has associated tasks.

**If the project has no associated tasks:**

5. Application displays a confirmation dialog.
6. User confirms deletion.
7. Application deletes the project.
8. Application updates the project list and dashboard.

**If the project has associated tasks:**

5. Application prevents deletion.
6. Application explains that associated tasks must first be moved to another existing project or deleted.
7. User returns to the project.

**Alternative flows:**

- If the user cancels the confirmation dialog, the project remains unchanged.
- The application must never automatically delete associated tasks.

**Expected Result:** Only empty projects can be deleted, and deletion requires confirmation.

## 9. User Flow 6 — Create a Task

**Goal:** Allow the user to create a task inside an existing project.

**Flow:**

1. User opens My Tasks or a project.
2. User selects Create Task.
3. Application displays the task form.
4. User enters a task title.
5. User optionally enters a description.
6. User selects an existing project.
7. User selects a priority: Low, Medium, or High.
8. User optionally selects a due date.
9. User selects a status: To Do, In Progress, or Done.
10. User selects Save Task.
11. Application validates the task information.
12. Application creates the task with a unique ID.
13. Application displays the task in the appropriate location.

**Alternative flows:**

- Empty or whitespace-only titles must be rejected.
- A task cannot be created without selecting an existing project.
- Invalid priority or status values must be rejected.
- Canceling the form must not create a task.

**Expected Result:** A valid task is created and associated with an existing project.

## 10. User Flow 7 — View, Edit, and Delete Tasks

### 10.1 View Task

1. User opens My Tasks, a project, or the Board.
2. User selects a task.
3. Application displays its available information, including title, description, project, priority, status, and due date.

### 10.2 Edit Task

1. User selects a task.
2. User selects Edit.
3. Application displays the existing task information.
4. User updates the required fields.
5. User selects Save Changes.
6. Application validates the updated information.
7. Application updates the task.
8. Application refreshes the relevant task views and statistics.

### 10.3 Delete Task

1. User selects a task.
2. User selects Delete Task.
3. Application displays a confirmation dialog.
4. User chooses one of the following actions:

**If the user confirms deletion:**

5. Application deletes the selected task.
6. Application updates the task list.
7. Application recalculates the associated project's progress.
8. Application updates dashboard statistics and analytics.
9. Application displays the updated workspace.

**If the user cancels deletion:**

5. Application closes the confirmation dialog.
6. Application preserves the selected task and all its data.
7. Application leaves project progress, dashboard statistics, and analytics unchanged.

**Expected Result:** A task is deleted only after explicit user confirmation. Cancelling deletion must never modify the task or its associated workspace data.

**Alternative flows:**

- Canceling deletion leaves the task unchanged.
- Invalid task information must not be saved.

**Expected Result:** Task operations update the workspace consistently.

## 11. User Flow 8 — Kanban Board

**Goal:** Allow the user to manage task status visually.

**Flow:**

1. User opens Board.
2. Application displays three columns:
   - To Do
   - In Progress
   - Done
3. Application displays each task in the column matching its status.
4. User drags a task from one column to another.
5. Application updates the task status.
6. Application refreshes the board and relevant statistics.

**Alternative flows:**

- If a column contains no tasks, display an appropriate empty state.
- If a status update fails, retain or restore the previous valid task state.
- Tasks must not disappear when moved between columns.

**Expected Result:** The board accurately reflects task statuses.

## 12. User Flow 9 — Search and Filtering

**Goal:** Help users find specific projects and tasks.

### 12.1 Search

1. User opens Projects or My Tasks.
2. User enters a search term.
3. Application searches the relevant project or task information.
4. Application displays matching results.
5. User can clear the search term.

### 12.2 Filtering

1. User opens My Tasks.
2. User selects a status filter.
3. Application displays tasks matching the selected status.
4. User can additionally filter by priority or project.
5. Application displays tasks matching the active filters.
6. User selects Clear Filters to restore the unfiltered list.

**Alternative flows:**

- If no matching results exist, display a no-results message.
- Clearing filters must restore the complete task list.
- Search and filters must not modify the original workspace data.

**Expected Result:** Users can locate tasks and projects efficiently.

## 13. User Flow 10 — Theme Switching

**Goal:** Allow users to change the application appearance.

**Flow:**

1. User opens the application.
2. User accesses the theme control.
3. User selects Light or Dark.
4. Application updates the interface theme.
5. All relevant interface elements follow the selected theme.

**Alternative flows:**

- Switching themes repeatedly must not break the interface.
- Theme preference persistence across browser reloads is outside the MVP scope.
- The selected theme must remain consistent across the currently displayed application interface.

**Expected Result:** The application consistently displays the selected theme.

## 14. User Flow 11 — Browser Persistence

**Goal:** Preserve workspace data across browser reloads.

**Flow:**

1. User creates or updates projects and tasks.
2. Application saves supported workspace data to browser storage.
3. User reloads the browser page.
4. Application reads the saved data.
5. Application validates the stored information.
6. Application restores valid projects and tasks.
7. Dashboard, projects, tasks, board, and analytics display the restored data.

**Alternative flows:**

- If no stored data exists, initialize an empty workspace.
- If stored data is invalid or corrupted, recover safely and notify the user when appropriate.
- If browser storage fails, display a clear error message and avoid claiming that data was saved.

**Expected Result:** Valid workspace data remains available after a page reload.

## 15. User Flow 12 — Analytics

**Goal:** Help users understand their productivity.

**Flow:**

1. User opens Analytics.
2. Application reads the current project and task data.
3. Application calculates task completion statistics.
4. Application calculates project progress.
5. Application displays relevant productivity information.
6. When tasks are created, updated, or deleted, analytics reflect the updated data.

**Alternative flows:**

- If no tasks exist, display an empty analytics state.
- If no project progress data exists, display 0% progress for projects without tasks.
- Statistics must be calculated from actual workspace data.

**Expected Result:** Analytics accurately represent the current workspace.

## 16. Common Error and Empty-State Handling

The application must handle the following situations:

| Situation | Expected Behavior |
|---|---|
| Empty project name | Display validation error |
| Empty task title | Display validation error |
| Missing project association | Prevent task creation |
| Project has associated tasks | Prevent project deletion and explain why |
| No projects exist | Display project empty state |
| No tasks exist | Display task empty state |
| No search results | Display no-results message |
| Invalid browser data | Recover safely |
| Browser storage unavailable | Display an appropriate error |
| User cancels an action | Preserve existing data |

## 17. Responsive User Experience

TaskFlow must support:

- Desktop screens.
- Tablet screens.
- Mobile screens.

The main navigation, forms, project views, task lists, Kanban board, and analytics must remain usable at different screen sizes.

On smaller screens, the interface may adapt its layout and navigation structure while preserving the main functionality.

## 18. Accessibility and Interaction Requirements

The application should:

- Support keyboard navigation.
- Provide visible focus indicators.
- Use appropriate labels for form fields.
- Provide understandable validation messages.
- Use sufficient color contrast.
- Avoid relying on color alone to communicate task status or priority.
- Provide accessible alternatives for important drag-and-drop interactions.

## 19. Flow Completion Criteria

The user-flow design is considered complete when:

1. All primary MVP features have documented flows.
2. Project and task operations have defined success and failure paths.
3. Project deletion follows the approved SRS business rule.
4. Search and filtering behavior is documented.
5. Browser persistence and recovery behavior is documented.
6. Dashboard and analytics behavior is consistent with the SRS.
7. Responsive and accessibility requirements are considered.
8. The document has been reviewed and approved.

---

**Document Status:** Approved — Version 1.0
**Related Documents:** PRD.md, SRS.md
**Next Action:** Review UI_UX_GUIDELINES.md.