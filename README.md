# String Art

A browser-based animation of multicolored bouncing lines with a ripple/trail effect. Built with vanilla HTML5 Canvas — no animation libraries.

![String Art animation: a multicolored gradient line bounces around a dark canvas, leaving a fading trail of 15 ghost copies]

## How it works

- A gradient line moves across the canvas, each endpoint following its own independent trajectory.
- When an endpoint hits a wall it bounces, with a slight random angle change to keep the motion unpredictable.
- The last 15 positions are kept in a trail — oldest copies fade to nearly invisible, newest is fully opaque, creating a ripple effect.
- The line's color slowly cycles through the hue spectrum on every frame.

## Getting started

```bash
npm install
npm start        # starts a local server at http://localhost:3000
```

Then open **http://localhost:3000** in your browser.

> The project uses ES modules, so it must be served over HTTP — opening `index.html` directly from the filesystem will not work.

## Controls

| Slider | Range | Effect |
|--------|-------|--------|
| Lines  | 1–8   | Number of independent bouncing lines |
| Length | 50–600 px | Length of each line |
| Speed  | 1–10  | Pixels moved per frame (20 ms interval) |

Changing any slider immediately restarts the animation with the new settings.

## Running tests

```bash
npm test
```

13 unit tests cover the physics and rendering logic (Jest + jsdom).

## Project structure

```
string-art/
├── index.html          # Canvas + controls UI
├── style.css           # Full-viewport dark layout
├── js/
│   ├── Line.js         # Endpoint positions, velocities, bounce physics
│   ├── Renderer.js     # Trail history, opacity fade, gradient drawing
│   └── main.js         # Animation loop, resize handling, controls wiring
└── tests/
    ├── Line.test.js
    └── Renderer.test.js
```

## Tech

- Vanilla HTML5 / CSS3 / JavaScript (ES6 modules)
- HTML5 Canvas API
- Jest + Babel + jsdom (tests only)
