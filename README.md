# Battleship

A browser-based implementation of the classic Battleship game built using vanilla JavaScript, HTML, and CSS. This project focuses on object-oriented programming, game state management, and DOM manipulation while recreating the core mechanics of Battleship.

---

## The Problem

The objective of this project was to build a playable version of the Battleship game while understanding how multiple JavaScript objects interact with one another.

Instead of relying on large functions or global variables, the game was designed by separating responsibilities into different classes:

- `Ship` manages the state of each ship.
- `Gameboard` handles ship placement, attacks, and game logic.
- `Player` represents the human player and the computer opponent.
- `main.js` controls rendering, turns, and user interaction.

This approach made the project an exercise in designing software rather than simply displaying a game on the screen.

---

## How It Was Built

The game is structured using ES6 modules to keep responsibilities separate.

### Core Logic

- A 10 × 10 game board is represented using a two-dimensional array.
- Ships are randomly placed while preventing overlaps and out-of-bound placements.
- Each ship is an object that keeps track of its own hits and sunk status.
- Every attack checks whether the selected coordinate contains a ship or empty water.
- Previously attacked cells cannot be attacked again.
- The game ends once all ships belonging to a player have been sunk.

### User Interface

- Built using HTML, CSS, and Vanilla JavaScript.
- The player's ships are visible while enemy ships remain hidden.
- Different cell colors indicate:
  - Ship positions
  - Successful hits
  - Missed attacks
- The computer plays by selecting random unattacked positions after the player's turn.

---

## What I Learned

Working on this project helped me understand:

- Object-Oriented Programming (Classes and Objects)
- ES6 Modules (`import` / `export`)
- Two-dimensional arrays
- DOM manipulation
- Event handling
- Managing application state
- Separating logic from presentation

One of the biggest takeaways was learning how multiple grid cells can reference the same `Ship` object, allowing every hit on that ship to update a single shared state.

---

## Project Structure

```
battleship/
│
├── index.html
├── main.js
├── gameboard.js
├── player.js
└── ship.js
```

---

## Future Improvements

Some features that could be added in future versions include:

- Manual ship placement
- Ship rotation before placement
- Smarter computer AI
- Animations and sound effects
- Mobile responsiveness
- Score tracking and game statistics
- Restart without refreshing the page

---

## Final Outcome

This project successfully recreates the core mechanics of Battleship while emphasizing clean code organization through object-oriented design.

More importantly, it served as a practical way to understand how independent components communicate with each other to create a complete application. The project demonstrates foundational JavaScript concepts that can be applied to larger software projects beyond games.
