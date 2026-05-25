# Expense Tracker

![HTML](https://img.shields.io/badge/HTML-5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![OpenSpec](https://img.shields.io/badge/OpenSpec-Spec--Driven-4B5563?style=for-the-badge)

A lightweight, browser-based expense tracker built with plain HTML, CSS, and JavaScript. The app lets users add expenses, categorize them, view totals, delete entries, clear all expenses, and persist data locally with `localStorage`.

This repository also demonstrates two practical development approaches:

- Vibe coding: fast, intuition-led implementation.
- Spec-driven development: structured implementation guided by OpenSpec artifacts and Codex.

## Project Overview

Expense Tracker is a small frontend project designed to demonstrate how a simple product can evolve through different development workflows. It has no framework, build step, package manager, backend, or external runtime dependency.

The project is intentionally minimal so the contrast between implementation styles stays clear. The `sdd_submission` branch includes OpenSpec change artifacts that describe the requested behavior before implementation.

## Features ✨

- Add expense name, amount, and category.
- Display all expenses as cards.
- Calculate and display the running total.
- Persist expenses in browser `localStorage`.
- Delete individual expense cards.
- Clear all expenses at once.
- Show category-specific accent colors:
  - Food: orange
  - Travel: blue
  - Shopping: pink
  - Other: purple
- Restore saved expenses after page refresh.

## Tech Stack 🧰

| Layer | Technology |
| --- | --- |
| Markup | HTML5 |
| Styling | CSS3 |
| Logic | Vanilla JavaScript |
| Persistence | Browser `localStorage` |
| Specification workflow | OpenSpec |
| AI assistance | Codex |

## Architecture And Workflow

The app follows a simple client-side architecture:

```text
User input
  -> JavaScript event handlers
  -> In-memory expenses array
  -> localStorage sync
  -> DOM render update
```

There is no server or database. The browser owns the application state, and `localStorage` is used as the persistence layer.

## Project Structure

```text
expense-tracker/
|-- app.js
|-- index.html
|-- style.css
|-- openspec/
|   |-- config.yaml
|   `-- changes/
|       `-- add-delete-clear-category-colors/
|           |-- proposal.md
|           |-- specs/
|           |   `-- expense-tracker/
|           |       `-- spec.md
|           `-- tasks.md
`-- README.md
```

## Branch Explanation 🌿

| Branch | Purpose | Development Style |
| --- | --- | --- |
| `main` | Base branch for the repository. | Reference / shared baseline |
| `vibe_coded_submission` | Version built through fast, intuition-led iteration. | Vibe coding |
| `sdd_submission` | Version implemented from OpenSpec proposal, spec, and task artifacts. | Spec-driven development |

## Vibe Coding Vs Spec-Driven Development

| Approach | Description | Strengths | Tradeoffs |
| --- | --- | --- | --- |
| Vibe coding | Build quickly by following intuition, visual feedback, and iterative adjustment. | Fast exploration, low ceremony, useful for prototypes. | Requirements can drift, edge cases may be missed, harder to audit decisions later. |
| Spec-driven development | Define expected behavior first, then implement against explicit requirements and tasks. | Clear scope, traceable decisions, easier validation, better for collaboration. | Requires more upfront structure and discipline. |

Both approaches can be useful. This repository uses the same small app to make the difference visible in code, workflow, and documentation.

## OpenSpec Workflow In `sdd_submission`

The `sdd_submission` branch uses OpenSpec to guide implementation:

1. A change proposal defines why the change exists and what it affects.
2. A spec delta defines required behavior and scenarios.
3. A task list breaks the implementation into trackable steps.
4. Codex implements the change while following the OpenSpec artifacts.
5. Tasks are checked off after the matching behavior is completed and verified.

Relevant files:

```text
openspec/changes/add-delete-clear-category-colors/proposal.md
openspec/changes/add-delete-clear-category-colors/specs/expense-tracker/spec.md
openspec/changes/add-delete-clear-category-colors/tasks.md
```

## Setup Instructions

No installation is required.

Clone the repository:

```bash
git clone <repository-url>
cd expense-tracker
```

Switch to a branch:

```bash
git checkout sdd_submission
```

Open the app:

```bash
start index.html
```

On macOS or Linux, open `index.html` from your file explorer or use an equivalent browser command.

## Screenshots 📸

Screenshots can be added here.

```text
Placeholder: Add application screenshots after capturing them from the browser.
```

## Future Improvements

- Add edit support for existing expenses.
- Add filtering by category.
- Add monthly summaries.
- Add import/export for expense data.
- Add accessibility and keyboard navigation review.
- Add automated browser tests for persistence and deletion flows.

## Learning Outcomes

- Practiced building a complete app with plain frontend technologies.
- Used `localStorage` for lightweight persistence.
- Compared fast prototyping with specification-first implementation.
- Used OpenSpec to define requirements before coding.
- Used Codex to assist with implementation while preserving scope discipline.
- Reinforced the value of traceable tasks and behavior-focused specs.

## Acknowledgements

- OpenSpec for the spec-driven workflow structure.
- Codex for implementation assistance and workflow support.
- Browser Web APIs for enabling persistence without backend infrastructure.

## Conclusion

Expense Tracker is intentionally small, but it captures an important engineering lesson: the same product can be built through different workflows, and those workflows shape clarity, confidence, and maintainability. This repository keeps both approaches visible for comparison.
