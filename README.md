# Simple Calculator

A clean, minimalist, and accessible web-based calculator built from scratch using vanilla HTML, CSS, and JavaScript. Created as a hands-on project to practice core frontend fundamentals, layout design, and web accessibility standards.

## Features

- **Core Arithmetic Operations:** Supports addition (`+`), subtraction (`-`), multiplication (`×`), and division (`÷`).
- **Live Equation & Result Display:** Updates the selected operator and calculated output dynamically in real time.
- **Input Validation & Edge-Case Handling:** Prompts the user when one or both inputs are empty and prevents division by zero.
- **One-Click Reset:** Clear button resets both number fields, the operator indicator, and the output display.
- **Accessible & Semantic UI:** Built with semantic landmarks (`<main>`, `<header>`), `aria-label` attributes on icon buttons, `aria-live="polite"` on the result region, and WCAG-compliant color contrast.

## Tech Stack

- **HTML5:** Semantic structure, viewport configuration, meta description, numeric inputs (`type="number"`), and ARIA attributes.
- **CSS3:** Flexbox for centering and equation alignment, CSS Grid for evenly distributed controls, focus states, and minimalist card styling.
- **JavaScript (ES6):** DOM manipulation, `parseFloat()` and `isNaN()` validation, `if / else if` conditionals, `switch` statements, and event listeners.

## Project Structure

```text
calculator/
├── index.html   # Semantic markup and accessibility attributes
├── style.css    # Layout (Flexbox & Grid), typography, and theme styling
└── app.js       # Calculation logic, validation, and event handling