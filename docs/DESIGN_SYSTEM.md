# TaskFlow — Design System

**Document Version:** 1.0  
**Project:** TaskFlow  
**Document Status:** Approved — Version 1.0 
**Related Documents:** PRD.md, SRS.md, USER_FLOWS.md, UI_UX_GUIDELINES.md  
**Next Action:** Review ARCHITECTURE.md.

---

## 1. Purpose

This document defines the visual design system for TaskFlow.

It establishes the visual identity, color palette, typography, spacing, sizing, borders, shadows, component styles, and design tokens used throughout the application.

The purpose is to ensure visual consistency, maintainability, accessibility, and a predictable user experience.

## 2. Design Direction

TaskFlow will follow a Modern SaaS Dashboard design direction.

The visual style should communicate:

- Professionalism.
- Simplicity.
- Clarity.
- Productivity.
- Reliability.
- Modern software design.

### 2.1 Visual Characteristics

The interface should use:

- Clean and organized layouts.
- Clear visual hierarchy.
- Subtle shadows.
- Consistent rounded corners.
- Neutral backgrounds.
- Carefully selected accent colors.
- Readable typography.
- Consistent spacing.
- Minimal decorative elements.

### 2.2 Design Philosophy

The design system must prioritize usability over decoration.

Visual elements should help users understand information and complete tasks rather than distract them.

## 3. Brand Identity

### 3.1 Product Name

TaskFlow

### 3.2 Brand Personality

TaskFlow should appear:

- Modern.
- Organized.
- Reliable.
- Approachable.
- Professional.

### 3.3 Brand Color

The primary brand color will be Indigo.

The brand color will be used for:

- Primary buttons.
- Active navigation.
- Important links.
- Selected controls.
- Focus indicators where appropriate.
- Important interactive elements.

The primary brand color must maintain sufficient contrast with its foreground text and surrounding surfaces.

## 4. Color System

TaskFlow will use semantic design tokens rather than hardcoded colors throughout individual components.

The color system supports light and dark themes.

### 4.1 Light Theme Colors

| Token | Color | Purpose |
|---|---|---|
| Primary | #4F46E5 | Primary actions and brand |
| Primary Hover | #4338CA | Primary hover state |
| Primary Light | #EEF2FF | Selected backgrounds |
| Background | #F8FAFC | Application background |
| Surface | #FFFFFF | Cards and panels |
| Surface Secondary | #F1F5F9 | Secondary surfaces |
| Text Primary | #0F172A | Main text |
| Text Secondary | #64748B | Supporting text |
| Text Muted | #94A3B8 | Muted information |
| Border | #E2E8F0 | Standard borders |
| Border Strong | #CBD5E1 | Emphasized borders |
| Success | #16A34A | Successful operations |
| Warning | #D97706 | Warnings |
| Danger | #DC2626 | Errors and destructive actions |
| Info | #2563EB | Informational messages |

### 4.2 Dark Theme Colors

| Token | Color | Purpose |
|---|---|---|
| Primary | #818CF8 | Primary actions and brand |
| Primary Hover | #A5B4FC | Primary hover state |
| Primary Light | #312E81 | Selected backgrounds |
| Background | #0F172A | Application background |
| Surface | #1E293B | Cards and panels |
| Surface Secondary | #334155 | Secondary surfaces |
| Text Primary | #F8FAFC | Main text |
| Text Secondary | #CBD5E1 | Supporting text |
| Text Muted | #94A3B8 | Muted information |
| Border | #334155 | Standard borders |
| Border Strong | #475569 | Emphasized borders |
| Success | #4ADE80 | Successful operations |
| Warning | #FBBF24 | Warnings |
| Danger | #F87171 | Errors and destructive actions |
| Info | #60A5FA | Informational messages |

### 4.3 Semantic Color Usage

Colors must communicate meaning consistently.

| Semantic Meaning | Usage |
|---|---|
| Primary | Main application actions |
| Success | Completed operations |
| Warning | Attention required |
| Danger | Errors and destructive operations |
| Info | General information |
| Neutral | Supporting interface information |

Color must never be the only way to communicate status, priority, or errors. Use readable labels or icons as additional indicators.

### 4.4 Task Status Colors

| Status | Light Theme | Dark Theme |
|---|---|---|
| To Do | #64748B | #94A3B8 |
| In Progress | #2563EB | #60A5FA |
| Done | #16A34A | #4ADE80 |

### 4.5 Task Priority Colors

| Priority | Light Theme | Dark Theme |
|---|---|---|
| Low | #16A34A | #4ADE80 |
| Medium | #D97706 | #FBBF24 |
| High | #DC2626 | #F87171 |

Priority indicators must also include text labels.

## 5. Typography System

TaskFlow will use a modern, readable sans-serif typeface.

Preferred font family:

**Inter**

Fallback fonts:

- system-ui
- -apple-system
- Segoe UI
- sans-serif

### 5.1 Font Sizes

| Token | Size | Usage |
|---|---|---|
| xs | 12px | Small labels and helper text |
| sm | 14px | Secondary text |
| base | 16px | Default body text |
| lg | 18px | Emphasized body text |
| xl | 20px | Small headings |
| 2xl | 24px | Section headings |
| 3xl | 30px | Page headings |
| 4xl | 36px | Large dashboard headings |

### 5.2 Font Weights

| Weight | Value | Usage |
|---|---|---|
| Regular | 400 | Body text |
| Medium | 500 | Labels and navigation |
| Semibold | 600 | Buttons and headings |
| Bold | 700 | Important headings |

### 5.3 Typography Guidelines

- Use consistent heading levels.
- Keep body text readable.
- Avoid excessive font weights.
- Use sufficient contrast.
- Maintain consistent line heights.
- Avoid unnecessarily small text.

## 6. Spacing System

TaskFlow will use a consistent spacing scale based on 4px increments.

| Token | Value | Usage |
|---|---|---|
| 1 | 4px | Minimal spacing |
| 2 | 8px | Small spacing |
| 3 | 12px | Compact spacing |
| 4 | 16px | Standard spacing |
| 5 | 20px | Medium spacing |
| 6 | 24px | Section spacing |
| 8 | 32px | Large spacing |
| 10 | 40px | Major section spacing |
| 12 | 48px | Large layout spacing |
| 16 | 64px | Page-level spacing |

### 6.1 Spacing Guidelines

- Use consistent spacing between related elements.
- Keep form fields appropriately separated.
- Maintain consistent card padding.
- Avoid unnecessarily large empty spaces.
- Use smaller spacing for closely related elements.

## 7. Border Radius System

TaskFlow will use rounded corners consistently.

| Token | Value | Usage |
|---|---|---|
| sm | 4px | Small controls |
| md | 8px | Inputs and buttons |
| lg | 12px | Cards |
| xl | 16px | Large panels and dialogs |
| 2xl | 24px | Special large surfaces |
| full | 9999px | Pills and circular elements |

Guidelines:

- Use consistent corner radii.
- Avoid mixing too many radius styles.
- Use pill shapes only where appropriate.

## 8. Shadow System

Shadows should create subtle visual depth.

| Token | Usage |
|---|---|
| sm | Small cards and controls |
| md | Elevated cards and dropdowns |
| lg | Dialogs and prominent overlays |

Guidelines:

- Prefer subtle shadows.
- Avoid heavy shadows.
- Maintain appropriate shadow contrast in both themes.
- Do not use shadows as the only way to distinguish components.

## 9. Layout and Sizing

### 9.1 Application Layout

The main application layout consists of:

- Sidebar.
- Main content area.
- Page header.
- Content sections.

### 9.2 Sidebar Width

Initial design values:

| State | Width |
|---|---|
| Expanded | 256px |
| Compact | 80px |
| Mobile | Responsive overlay or drawer |

### 9.3 Content Width

- Main content should use available viewport space.
- Important content must remain readable.
- Avoid unnecessarily wide text sections.
- Forms should use appropriate maximum widths.
- Layouts should adapt to smaller devices.

### 9.4 Card Sizing

Cards should:

- Have consistent internal padding.
- Maintain clear content hierarchy.
- Adapt to available width.
- Avoid unnecessary fixed heights.

## 10. Button System

Buttons must have consistent sizing, hierarchy, and interaction states.

### 10.1 Button Variants

| Variant | Purpose |
|---|---|
| Primary | Main actions |
| Secondary | Supporting actions |
| Outline | Less prominent actions |
| Ghost | Minimal interface actions |
| Danger | Destructive actions |

### 10.2 Button Sizes

| Size | Height |
|---|---|
| Small | 32px |
| Medium | 40px |
| Large | 48px |

### 10.3 Button States

Every applicable button must support:

- Default.
- Hover.
- Focus.
- Active.
- Disabled.
- Loading.

### 10.4 Button Guidelines

- Use clear action labels.
- Avoid ambiguous text.
- Destructive actions must be visually distinguishable.
- Buttons must have visible focus indicators.
- Disabled buttons must communicate their unavailable state.

## 11. Form Components

Forms must use consistent styles.

### 11.1 Input Fields

Inputs should include:

- Label.
- Input control.
- Optional helper text.
- Validation message when required.

### 11.2 Input States

Support:

- Default.
- Focus.
- Filled.
- Error.
- Disabled.

### 11.3 Textarea

Textareas should:

- Provide sufficient space for descriptions.
- Support readable multiline content.
- Use consistent border and spacing styles.

### 11.4 Select Controls

Select controls should:

- Have clear labels.
- Display the selected value.
- Support keyboard interaction.
- Provide a recognizable dropdown indicator.

## 12. Card System

Cards are used to organize related information.

Potential card types:

- Dashboard summary card.
- Project card.
- Task card.
- Analytics card.
- Settings card.

Guidelines:

- Use consistent surface colors.
- Apply consistent padding.
- Use appropriate borders and shadows.
- Keep content organized.
- Avoid unnecessary decoration.

## 13. Badge System

Badges communicate compact information.

Examples:

- Task status.
- Task priority.
- Category or label when supported.

Guidelines:

- Use consistent badge sizing.
- Use semantic colors.
- Include readable text.
- Maintain sufficient contrast.
- Avoid relying on color alone.

## 14. Modal and Dialog System

Dialogs are used for confirmation and important interactions.

Guidelines:

- Use a clear title.
- Explain the action.
- Provide appropriate action buttons.
- Support keyboard interaction.
- Manage focus correctly.
- Prevent accidental interaction with the background.
- Use appropriate responsive sizing.

Destructive confirmation dialogs must clearly distinguish the destructive action from the safe cancel action.

## 15. Icon System

TaskFlow will use **Lucide React** as its primary icon library.

Guidelines:

- Use consistent icon styles.
- Use icons that match their actions.
- Avoid unnecessary decorative icons.
- Provide accessible labels for icon-only controls.
- Use consistent icon sizing.

Initial icon size guidance:

| Size | Value | Usage |
|---|---|---|
| Small | 16px | Inline icons |
| Medium | 20px | Buttons and navigation |
| Large | 24px | Prominent interface icons |

## 16. Progress Indicators

Project progress must use a consistent progress bar component.

Guidelines:

- Display progress as a percentage.
- Use a clear visual fill indicator.
- Provide an accessible text representation.
- Ensure the displayed value matches the calculated project progress.
- Display 0% when a project has no associated tasks, according to the SRS.

## 17. Theme Tokens

Theme-dependent colors must be managed through semantic tokens.

Initial token naming conventions:

- `--color-primary`
- `--color-primary-hover`
- `--color-background`
- `--color-surface`
- `--color-surface-secondary`
- `--color-text-primary`
- `--color-text-secondary`
- `--color-text-muted`
- `--color-border`
- `--color-border-strong`
- `--color-success`
- `--color-warning`
- `--color-danger`
- `--color-info`

Components should reference semantic tokens instead of defining their own unrelated color values.

## 18. Responsive Design Tokens

The implementation should align with the following initial breakpoint values:

| Token | Width |
|---|---|
| sm | 640px |
| md | 768px |
| lg | 1024px |
| xl | 1280px |
| 2xl | 1536px |

These values follow the intended Tailwind CSS breakpoint conventions and may be adjusted during implementation if usability testing identifies a need.

## 19. Accessibility Standards

The design system must support the accessibility goals defined in the UI/UX Guidelines and SRS.

Requirements:

- Maintain sufficient text contrast.
- Provide visible keyboard focus.
- Use readable font sizes.
- Provide accessible labels.
- Do not communicate information through color alone.
- Ensure controls have appropriate interactive sizes.
- Support both themes without losing contrast.
- Respect reduced-motion preferences.

The implementation should aim for WCAG 2.1 Level AA compliance.

## 20. Component State Standards

Reusable components must define their visual states consistently.

Common states:

| State | Purpose |
|---|---|
| Default | Normal appearance |
| Hover | Pointer interaction |
| Focus | Keyboard or programmatic focus |
| Active | Currently pressed or selected |
| Disabled | Interaction unavailable |
| Loading | Operation in progress |
| Error | Invalid or failed state |
| Success | Successful operation |

Not every component requires every state. Only applicable states should be implemented.

## 21. Design Token Implementation Strategy

The design system should be implemented using:

- Tailwind CSS utilities.
- CSS custom properties for semantic theme colors.
- Shared typography and spacing conventions.
- Reusable React components.
- Centralized component variants where useful.

### 21.1 Implementation Principles

1. Avoid duplicated visual values.
2. Keep theme colors centralized.
3. Use consistent naming conventions.
4. Build reusable components.
5. Avoid unnecessary custom styling.
6. Keep the design system easy to extend.

Exact implementation details will be finalized in the architecture and application foundation phases.

## 22. Design System Acceptance Criteria

The Design System will be considered ready when:

1. Brand identity and visual direction are defined.
2. Light and dark color palettes are documented.
3. Semantic colors are defined.
4. Typography scale is established.
5. Spacing scale is established.
6. Border radius and shadow conventions are defined.
7. Button variants and states are documented.
8. Form component standards are documented.
9. Card and badge styles are documented.
10. Dialog standards are documented.
11. Icon conventions are established.
12. Progress indicators are defined.
13. Responsive breakpoints are documented.
14. Theme tokens follow consistent naming.
15. Accessibility requirements are included.
16. Design decisions are consistent with the approved UI/UX Guidelines.

## 23. Related Documents

This document must be read alongside:

- `PRD.md` — Product requirements and scope.
- `SRS.md` — Functional and non-functional requirements.
- `USER_FLOWS.md` — User journeys and interaction sequences.
- `UI_UX_GUIDELINES.md` — UI and UX behavior standards.
- `ARCHITECTURE.md` — Application architecture and structure.

If a conflict exists, approved SRS requirements take precedence over visual design preferences.

---

**Document Status:** Approved — Version 1.0
**Related Documents:** PRD.md, SRS.md, USER_FLOWS.md, UI_UX_GUIDELINES.md
**Next Action:** Review ARCHITECTURE.md.