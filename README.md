# Matrix Proof Studio

Interactive visual + proof-first app for learning matrices as **linear maps**.

## What It Is

Matrix Proof Studio helps you learn matrix operations from two synchronized viewpoints:

- Geometric action on vector spaces (2D and 3D visualization)
- Rigorous proof steps with LaTeX notation and justifications

The core focus is not just computation, but the **why**:

- Basis images and standard matrix construction
- Addition and composition of linear maps
- Invertibility, injectivity/surjectivity/bijectivity
- Row space and column space structure

## Features

- Click-through proof lessons with theorem focus + proof methods
- Animated transformations tied to proof phases
- 2D and true 3x3 3D transform mode
- Interactive matrix/vector inputs
- Random integer matrix generator for `A` and `B`
- Full proof modal + intuition popup
- Proof Notation Lab tab:
  - Choose concept and dimension `n`
  - Step through formal notation
  - Highlight active matrix entries/scalars/vectors per step

## Tech Stack

- Vanilla HTML/CSS/JavaScript
- MathJax (LaTeX rendering)
- TypeScript mirror file (`main.ts`) kept in sync with runtime JS

## Local Run

No build step required.

1. Clone the repo
2. Open `index.html` in your browser

For best behavior during updates, hard refresh (`Cmd+Shift+R` on macOS).

## Project Structure

- `index.html` — app layout, controls, tabs, modals
- `styles.css` — theme, responsive layout, matrix/proof UI styling
- `main.js` — app logic, proofs, rendering, interactions
- `main.ts` — TypeScript mirror of `main.js` (`// @ts-nocheck`)
- `main.d.ts` — TS declarations

## Current Direction

This project is actively evolving toward:

- More rigorous long-form proofs (with constructive variants)
- Better proof-to-animation synchronization
- Stronger matrix-space modules (rank/nullity, subspaces, change of basis)

## License

No license file has been added yet.  
If you plan to share/reuse publicly, add a license (e.g. MIT) in `LICENSE`.
