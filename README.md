# Stock Market Board Game Calculator

**Current version:** 1.1.3  
**Original development:** March–April 2023  
**Development revival:** November 2026

## Overview

The Stock Market Board Game Calculator is a web-based companion application designed for the 1968 Stock Market board game.

The application was originally developed to improve gameplay speed by automating financial calculations, stock tracking, dividends, brokerage fees and other repetitive mathematical operations.

The calculator is intended to assist players using the physical board game rather than replace the board game itself.

## Project History

The application was originally developed in 2023 using React and Visual Studio 2022.

Following its original release, the application remained operational on a privately hosted family server.

In November 2026, development resumed with the goal of improving accessibility, usability, reliability and functionality while preserving the original game mechanics.

## Current Features

- Individual stock portfolio management
- Tracking of all eight stocks
- Automatic stock valuation
- Market position controls
- Automatic dividend calculations
- Brokerage fee calculations
- Stock purchases and sales
- Stock quantity adjustments
- Share multipliers
- Selling stocks at base price
- Wallet management
- Net worth calculations
- Independent hypothetical purchase calculator
- Automatic browser-based game saving
- Manual game reset
- Color-coded stock information
- Collapsible action bar

## Technology Stack

- React
- JavaScript and JSX
- HTML
- CSS
- Bootstrap
- React Bootstrap
- Create React App
- Node.js
- npm
- Browser Local Storage
- Visual Studio 2022
- GitHub

## Getting Started

### Prerequisites

- Node.js
- npm
- Git, if cloning the repository
- A compatible web browser
- Visual Studio 2022 or another compatible code editor

Use the project's existing dependency lockfiles to preserve dependency compatibility.

### Install Dependencies

From the project directory containing `package.json`, run:

```bash
npm ci
```

### Start the Development Server

```bash
npm start
```

Open http://localhost:3000 in your web browser.

The application will automatically reload when source files are modified.

### Run Tests

```bash
npm test
```

The original test suite requires further development to fully validate the application's game mechanics.

### Build for Production

```bash
npm run build
```

The production-ready application will be generated in the `build` directory.

The production build can be deployed to a compatible web server.

### Build Configuration Warning

The project currently uses Create React App.

Do not run `npm run eject` unless a deliberate decision has been made to replace the existing build configuration.

## Game Data and Storage

The current application stores game information locally within the player's web browser.

Refreshing or closing the application does not normally reset the player's game information.

Clearing browser storage or using the application's reset functionality may remove saved game information.

The current version does not synchronize game data between players or devices.

## Development Roadmap

| Version | Development Objective |
| --- | --- |
| 1.1.3 | Original application baseline |
| 1.2.0 | Project restoration and development foundation |
| 1.3.0 | Responsive mobile and desktop interfaces |
| 1.4.0 | Transaction history, undo and redo |
| 1.5.0 | Player identity, personalization and game sessions |
| 1.6.0 | Historical winners and losers leaderboards |
| 2.0.0 | Multiplayer, game IDs and live standings |
| 2.1.0 | Game host, banker and administrator functionality |
| 2.2.0 | Advanced game statistics and analytics |
| 3.0.0 | Physical board and market slider integration |

The roadmap is subject to change as development progresses.

## Development Principles

- Preserve the original board game mechanics.
- Reduce gameplay time and repetitive mathematical work.
- Maintain feature parity across mobile and desktop layouts.
- Support different screen sizes and accessibility requirements.
- Preserve independent calculator functionality.
- Make multiplayer participation optional.
- Protect saved game information.
- Test calculations before deploying updates.
- Maintain backward compatibility where practical.

## Planned Documentation

- `ROADMAP.md` — Detailed development roadmap
- `CHANGELOG.md` — Version history and release changes
- `ARCHITECTURE.md` — Application structure and technical documentation
- `GAME_RULES.md` — Game mechanics and calculation references
- `TESTING.md` — Testing procedures and validation

## License

See `LICENSE.txt` for applicable licensing information.

## Disclaimer

This project is an independent companion application for the original Stock Market board game. It is not an official digital adaptation of the board game.

The physical board game and its original rules remain the authority for gameplay.