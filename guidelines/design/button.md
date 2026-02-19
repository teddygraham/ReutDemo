# Button

Buttons are used to initiate actions within an application, website, or other digital experience. Their labels should clearly describe the action they trigger.

---

## Variants

### Primary

The primary button is the main call to action on a screen. Use it for the single most important action a user can take in a given context.

- Only **one** primary button should appear per page or visible section.
- Carries the highest visual emphasis (solid fill, Dell Blue `#0076CE`).

### Secondary

Secondary buttons are intended to be used alongside a primary button. When paired, the secondary button executes the negative or alternative action (e.g., "Cancel", "Back").

- Do **not** use a secondary button in isolation or as a positive/primary action.
- Lower visual emphasis than primary — typically outlined or lighter fill.

### Tertiary

Tertiary buttons indicate independent, less pronounced actions throughout a page — for example, sub-tasks on a page that already has a primary button.

- Should generally only appear grouped with one or more adjacent primary or secondary buttons.
- Denotes actions that are a diversion from the intended primary interaction of its context.

### Ghost

Ghost buttons are the lowest-emphasis variant. Use them for supplementary actions that should not compete visually with primary, secondary, or tertiary buttons.

- Transparent background with text/icon only.
- Common for toolbar actions, inline actions, and repeated list-item actions.

### Icon Button

Icon buttons use an icon in place of a text label. They are best suited for well-understood actions where space is limited.

- Can take the form of primary, secondary, tertiary, or ghost — but most commonly styled as primary or ghost.
- Always provide an accessible label (`aria-label`) since there is no visible text.

### Destructive

Destructive buttons are reserved for actions with serious, irreversible consequences that may result in data loss (e.g., "Delete", "Remove").

- Styled with Dell Red (`#CE1126`) to signal danger.
- Do not rely on color alone to communicate the destructive nature — the button text must clearly describe what will happen.

---

## Sizes

| Size   | Padding (v / h) | Font Size | Gap  | Use Case                                      |
|--------|-----------------|-----------|------|-----------------------------------------------|
| Small  | 6 px / 12 px    | 13 px     | 6 px | Compact UIs, tables, inline actions            |
| Medium | 8 px / 16 px    | 14 px     | 8 px | Default size for most contexts (forms, cards)  |
| Large  | 12 px / 24 px   | 16 px     | 8 px | High-prominence placements, hero sections      |

Choose the size that maintains visual balance with surrounding content. All sizes must meet a minimum touch target of 44 x 44 CSS pixels for accessibility.

---

## States

Every variant is available in **all five interactive states** across **all three sizes**, producing a full matrix of **75 components** (5 variants x 3 sizes x 5 states).

| State    | Description                                                                                 |
|----------|---------------------------------------------------------------------------------------------|
| Default  | Resting state. Clearly communicates that the element is interactive.                        |
| Hover    | Visual feedback when a pointer enters the button area (cursor change, slight color shift).  |
| Active   | Momentary feedback on press/click (darker shade or slight scale).                           |
| Focus    | Visible focus ring for keyboard navigation. Must meet WCAG 2.2 focus-indicator guidelines.  |
| Disabled | Visually dimmed (40% opacity), non-interactive. Use sparingly — prefer hiding the action or explaining why it is unavailable. |
| Loading  | Replaces the label with a spinner or progress indicator. Prevents duplicate submissions by blocking additional clicks. |

### State Color Matrix

| Variant      | Default Fill    | Hover Fill                  | Active Fill                 | Focus Ring                                       | Disabled     |
|--------------|-----------------|-----------------------------|-----------------------------|--------------------------------------------------|--------------|
| Primary      | `#0076CE`       | `#00447C`                   | `#003560`                   | 3 px `#0076CE` @ 50% shadow                      | 40% opacity  |
| Secondary    | transparent     | `rgba(0,118,206,0.08)`      | `rgba(0,118,206,0.16)`      | 3 px `#0076CE` @ 50% shadow                      | 40% opacity  |
| Tertiary     | `#E8E8E8`       | `#DADADA`                   | `#CCCCCC`                   | 3 px `#0076CE` @ 50% shadow                      | 40% opacity  |
| Ghost        | transparent     | `rgba(0,118,206,0.08)`      | `rgba(0,118,206,0.16)`      | 3 px `#0076CE` @ 50% shadow                      | 40% opacity  |
| Destructive  | `#CE1126`       | `#A30D1E`                   | `#7D0A17`                   | 3 px `#0076CE` @ 50% shadow                      | 40% opacity  |

Secondary buttons additionally carry a **1.5 px solid `#0076CE` border** in all states.

---

## Usage Guidelines

### Do

- Use clear, action-oriented labels that describe what happens on click (e.g., "Save Changes", "Submit Order").
- Establish a clear visual hierarchy — one high-emphasis button with supporting lower-emphasis buttons.
- Group a primary button with secondary or tertiary buttons when multiple actions are needed.
- Maintain consistent sizing within a button group.

### Don't

- Don't place more than one primary button in the same page section.
- Don't use only a noun as a button label (e.g., avoid "File" — prefer "Upload File").
- Don't mix primary, secondary, and tertiary buttons in the same button group.
- Don't make buttons in a group different widths when they are displayed side by side.
- Don't use a secondary button in isolation for a positive or primary action.

---

## Anatomy

```
┌──────────────────────────────────┐
│  [Icon]   Label Text   [Icon]   │
└──────────────────────────────────┘
   ↑                        ↑
 Leading icon (optional)   Trailing icon (optional)
```

- **Container** — The visible boundary of the button, with fill/stroke depending on variant.
- **Label** — Descriptive action text. Always required for non-icon buttons.
- **Leading icon** (optional) — Reinforces the label meaning (e.g., a download icon before "Download").
- **Trailing icon** (optional) — Indicates direction or additional context (e.g., an arrow for "Next").

---

## Color Tokens

| Token                        | Value                      | Usage                                  |
|------------------------------|----------------------------|----------------------------------------|
| primary/fill-default         | `#0076CE`                  | Primary button fill                    |
| primary/fill-hover           | `#00447C`                  | Primary hover                          |
| primary/fill-active          | `#003560`                  | Primary active / pressed               |
| primary/text                 | `#FFFFFF`                  | Primary label color                    |
| secondary/fill-default       | transparent                | Secondary button fill                  |
| secondary/border             | `#0076CE`                  | Secondary 1.5 px outline               |
| secondary/text               | `#0076CE`                  | Secondary label color                  |
| tertiary/fill-default        | `#E8E8E8`                  | Tertiary button fill                   |
| tertiary/text                | `#1A1A1A`                  | Tertiary label color                   |
| ghost/fill-default           | transparent                | Ghost button fill                      |
| ghost/text                   | `#0076CE`                  | Ghost label color                      |
| destructive/fill-default     | `#CE1126`                  | Destructive button fill                |
| destructive/fill-hover       | `#A30D1E`                  | Destructive hover                      |
| destructive/fill-active      | `#7D0A17`                  | Destructive active / pressed           |
| destructive/text             | `#FFFFFF`                  | Destructive label color                |
| focus-ring                   | `#0076CE` @ 50% opacity    | Focus ring shadow (all variants)       |
| disabled/opacity             | `0.4`                      | Disabled state opacity (all variants)  |

In **dark mode**, ensure all button variants maintain a minimum contrast ratio of 4.5:1 for text and 3:1 for non-text UI elements against their background.

---

## Accessibility

- All buttons must be focusable and operable via keyboard (`Enter` and `Space` to activate).
- Minimum touch target size: **44 x 44 px** (WCAG 2.2 Level AAA).
- Icon-only buttons require an `aria-label` or `aria-labelledby` attribute.
- Disabled buttons should include `aria-disabled="true"` and provide context for why the action is unavailable when possible.
- Focus indicators must be clearly visible — use a double-border or ring style that meets WCAG 2.2 focus appearance criteria.
- Destructive actions should communicate severity through text, not color alone, to support color-blind users.
- Dell Design System v2 was developed in partnership with Dell's Accessibility Center of Excellence with a focus on WCAG compliance.

---

*Reference: [Dell Design System — Button](https://www.delldesignsystem.com/components/button/)*
