# HackSlash Web Development Induction: Team 405

**Name:** Shreya Chaurasia<br>
**Roll No:** 2649020

## About the Project
This repository contains my two induction tasks, built with HTML, CSS and
JavaScript, without any framework, backend or database.
## Task 1: Workshop Pass Maker
Lets a student personalise a name badge for a HackSlash workshop.

- The pass updates instantly as you type a name or select a workshop
- Shows "Your name" when the name field is empty
- Switches between two colour themes without losing details
- Reset button restores the starting pass

**How it works:** An event listener detects typing in the name field and
updates the text on the pass. If the field is empty, it shows "Your name".

## Task 2: Canteen Budget Planner
Helps a student choose snacks within a budget of ₹100.

- Snacks with prices and checkboxes
- Total and remaining amount update on every selection
- Shows "Budget reached" at exactly ₹100
- Shows the extra amount when over budget
- Clear all button removes every selection

**How it works:** Whenever a checkbox changes, JavaScript adds up the prices
of the checked items and compares the total with ₹100.

## How to Open
1. Download or clone this repository
2. Open `pass.html` in a browser for Task 1
3. Open `budget.html` in a browser for Task 2

## Project Structure
- `pass.html`: Workshop Pass Maker
- `budget.html`: Canteen Budget Planner
- `style.css`: styling

## Resources Used
- **Gemini AI:** I know only the basics of HTML and CSS, so I used Gemini to
  help write the code, including the JavaScript.
- **Claude AI:** Used to help write the content of this README.
