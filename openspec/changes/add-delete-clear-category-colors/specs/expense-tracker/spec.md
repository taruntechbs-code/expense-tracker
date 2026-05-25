# Expense Tracker Spec Delta

## ADDED Requirements

### Requirement: Delete individual expenses
The app SHALL provide a delete button on each expense card.

#### Scenario: User deletes one expense
- **GIVEN** at least one expense exists
- **WHEN** the user activates the expense card delete button
- **THEN** the card SHALL fade out smoothly
- **AND** the expense SHALL be removed from the displayed list
- **AND** the expense SHALL be removed from localStorage
- **AND** the total amount SHALL update

### Requirement: Clear all expenses
The app SHALL provide a small clear-all button near the expenses heading.

#### Scenario: User clears all expenses
- **GIVEN** one or more expenses exist
- **WHEN** the user activates the clear-all button
- **THEN** all expense cards SHALL be removed from the displayed list
- **AND** all expenses SHALL be removed from localStorage
- **AND** the total amount SHALL show zero

### Requirement: Category accent colors
Expense cards SHALL visually distinguish categories with bright accent colors.

#### Scenario: Category color mapping is shown
- **GIVEN** an expense has a category
- **WHEN** the expense card is rendered
- **THEN** Food SHALL use orange
- **AND** Travel SHALL use blue
- **AND** Shopping SHALL use pink
- **AND** Other SHALL use purple
