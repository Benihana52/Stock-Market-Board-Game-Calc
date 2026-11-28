# Roadmap

## 1.2.0 — Project Restoration & Foundation

Restore the original application and establish a reliable foundation for future development.

- [x] Remove archived dependencies and generated files from version control.
- [x] Update `.gitignore`.
- [x] Establish GitHub branch structure.
- [x] Restore GitHub authentication.
- [x] Add calculator regression tests and verify a Windows production build.
- [x] Document the app, saved games, current calculator behavior, and testing steps.
- [x] Prepare a production build from committed `Development` code.
- [x] Test the compiled app in a browser using the checklist in [TESTING.md](TESTING.md).
- [ ] Merge verified development changes into `master`.
- [x] Publish the verified static files to `Build` for deployment.
- [ ] Verify deployment to the family server.
- [ ] Update project documentation and changelog.
- [x] Tag the release source as `v1.2.0`.

## 1.3.0 — Responsive Interface & Accessibility

Improve the calculator layout for phones, tablets, laptops, and desktops while maintaining identical functionality across all devices.

- [x] Request a numeric keyboard for quantity and wallet fields. On iPad, Safari still shows the numbers-and-symbols keyboard.
- [x] Enlarge Action Bar buttons and quantity fields on touch screens.
- [x] Improve Stock Owned text, row alignment, and table hover contrast across screen sizes.
- [x] Cap the width of Stock Owned fields on wider screens.
- [x] Hide browser stepper arrows on calculator number fields.
- [x] Replace negative entries in Stock Owned with zero.
- [x] Show readable Sell Stock and Sub. Stock errors below the Action Bar and dismiss them after six seconds or when the player edits the quantity.
- [ ] Verify that subtracting 5 from 0 or selling 6 of 5 leaves holdings and wallet unchanged. Verify that selling or subtracting exactly 5 of 5 leaves 0 shares.
- [ ] Review existing interface and hardcoded styling.
- [ ] Separate interface components from calculation logic where appropriate.
- [ ] Develop a dedicated mobile layout.
- [ ] Develop a dedicated desktop layout.
- [ ] Optimize tablet and iPad layouts.
- [ ] Automatically select layouts based on available screen space.
- [ ] Add a manual mobile/desktop layout override.
- [ ] Add a display settings menu.
- [ ] Add adjustable UI scaling.
- [ ] Add compact, comfortable, and spacious interface options.
- [ ] Improve text readability and color contrast.
- [ ] Increase button and input touch target sizes.
- [ ] Preserve original stock colors.
- [ ] Improve wallet and net worth visibility.
- [ ] Improve Action Bar layout and usability.
- [ ] Improve Stock Controls layout.
- [ ] Improve Buy Calculator layout.
- [ ] Save display preferences to browser storage.
- [ ] Preserve display preferences when resetting the game.
- [ ] Support portrait and landscape orientations.
- [ ] Support browser zoom and accessibility settings.
- [ ] Test on iPhone, iPad, Android, and desktop browsers.
- [ ] Verify identical functionality across all layouts.
- [ ] Complete testing, documentation, and release.

## 1.4.0 — Transaction Management

Introduce transaction history and allow players to recover from mistakes.

- [ ] Design a shared transaction data structure.
- [ ] Generate unique transaction IDs.
- [ ] Record transaction dates and times.
- [ ] Track stock purchases and sales.
- [ ] Track dividend collections.
- [ ] Track brokerage fees.
- [ ] Track wallet additions and deductions.
- [ ] Track manual stock adjustments.
- [ ] Track share multipliers.
- [ ] Track sales at base price.
- [ ] Track market position changes.
- [ ] Create a transaction history interface.
- [ ] Implement undo functionality.
- [ ] Implement redo functionality.
- [ ] Group related financial changes into single transactions.
- [ ] Handle new transactions after undoing previous actions.
- [ ] Save transaction history to browser storage.
- [ ] Preserve transaction history after closing or refreshing the app.
- [ ] Keep hypothetical Buy Calculator activity separate from actual transactions.
- [ ] Verify transaction accuracy and state restoration.
- [ ] Complete testing, documentation, and release.

## 1.5.0 — Player Identity & Game Sessions

Introduce player personalization, unique game sessions, and basic game tracking.

- [ ] Add player name configuration.
- [ ] Add game piece selection.
- [ ] Add player color selection.
- [ ] Add optional player-colored background or interface theme.
- [ ] Add player preference storage.
- [ ] Generate a unique game session ID.
- [ ] Generate a new session ID when starting or resetting a game.
- [ ] Record game start date and time.
- [ ] Record game completion date and time.
- [ ] Add basic game duration tracking.
- [ ] Add basic player statistics.
- [ ] Add a game completion interface.
- [ ] Separate player preferences from active game data.
- [ ] Add game save export functionality.
- [ ] Add game save import functionality.
- [ ] Preserve player preferences when resetting a game.
- [ ] Complete testing, documentation, and release.

## 1.6.0 — Historical Leaderboards

Introduce permanent winners and losers leaderboards hosted on the family server.

- [ ] Select a backend framework.
- [ ] Select a database technology.
- [ ] Establish backend hosting on the family server.
- [ ] Establish persistent server-side score storage.
- [ ] Create a winners leaderboard for scores above $100,000.
- [ ] Confirm whether exactly $100,000 qualifies.
- [ ] Create a losers leaderboard for scores below $5,000.
- [ ] Add an end-of-game score submission button.
- [ ] Allow players to enter their name when submitting.
- [ ] Record final net worth.
- [ ] Record the game completion date.
- [ ] Associate each submission with a unique player session ID.
- [ ] Enforce one successful submission per player session.
- [ ] Prevent duplicate score submissions.
- [ ] Prevent modification of previously submitted scores.
- [ ] Establish server-side score validation.
- [ ] Display player names, rankings, scores, and game dates.
- [ ] Sort winners from highest to lowest score.
- [ ] Sort losers from lowest to highest score.
- [ ] Prepare the database structure for future multiplayer integration.
- [ ] Complete testing, documentation, and release.

## 2.0.0 — Multiplayer Integration

Allow players to connect to a shared game session while preserving independent standalone functionality.

- [ ] Preserve standalone calculator mode.
- [ ] Add standalone and multiplayer mode selection.
- [ ] Add multiplayer game creation.
- [ ] Generate unique multiplayer game IDs.
- [ ] Require a matching game ID to join an existing game.
- [ ] Add a multiplayer lobby.
- [ ] Support multiple independent games simultaneously.
- [ ] Generate individual player session IDs.
- [ ] Synchronize shared market position.
- [ ] Synchronize current stock prices.
- [ ] Synchronize player financial standings.
- [ ] Maintain individual player portfolios.
- [ ] Implement real-time server communication.
- [ ] Create a live in-game leaderboard.
- [ ] Display player names and game piece colors.
- [ ] Handle simultaneous player actions.
- [ ] Prevent duplicate network transactions.
- [ ] Support player disconnection and reconnection.
- [ ] Persist active multiplayer sessions.
- [ ] Establish shared market control permissions.
- [ ] Display final game standings.
- [ ] Integrate historical leaderboard submissions.
- [ ] Verify compatibility between mobile and desktop players.
- [ ] Complete testing, documentation, and release.

## 2.1.0 — Game Administration & Banker Functionality

Introduce optional game administration tools without requiring a dedicated non-playing administrator.

- [ ] Create a game host role.
- [ ] Allow a participating player to host a game.
- [ ] Create an optional non-playing banker role.
- [ ] Establish player, host, and banker permissions.
- [ ] Create a game administration interface.
- [ ] Allow administrators to manage connected players.
- [ ] Allow administrators to control the shared market position.
- [ ] Allow administrators to start and end games.
- [ ] Allow authorized financial and portfolio corrections.
- [ ] Record administrative changes in transaction history.
- [ ] Establish shared market undo permissions.
- [ ] Add an optional dedicated scoreboard display.
- [ ] Verify player and administrator permissions.
- [ ] Complete testing, documentation, and release.

## 2.2.0 — Advanced Game Analytics

Introduce detailed game statistics and analyze gameplay performance and efficiency.

- [ ] Track total game duration.
- [ ] Track the number of participating players.
- [ ] Record player experience levels.
    - Beginner
    - Experienced
    - Veteran
- [ ] Track total transactions.
- [ ] Track stocks purchased and sold.
- [ ] Track total dividends earned.
- [ ] Track total brokerage fees paid.
- [ ] Track highest and lowest player net worth.
- [ ] Track historical market movements.
- [ ] Track individual stock performance.
- [ ] Chart player net worth over time.
- [ ] Record historical wins and losses.
- [ ] Calculate average final scores.
- [ ] Calculate average game duration.
- [ ] Compare historical game results.
- [ ] Analyze the relationship between player count and game duration.
- [ ] Analyze the relationship between player experience and game duration.
- [ ] Evaluate gameplay efficiency improvements.
- [ ] Create a game analytics dashboard.
- [ ] Complete testing, documentation, and release.

## 3.0.0 — Physical Board Integration

Develop an electronically monitored physical market slider that automatically synchronizes with the calculator.

- [ ] Measure the original physical board and market slider.
- [ ] Design a removable 3D-printed slider assembly.
- [ ] Research magnetic position sensing technologies.
- [ ] Select position sensing hardware.
- [ ] Select a microcontroller.
- [ ] Design sensor mounting and electronic enclosures.
- [ ] Reliably detect all 51 market positions.
- [ ] Calibrate physical and digital market positions.
- [ ] Establish wireless communication with the application.
- [ ] Integrate hardware with active game sessions.
- [ ] Automatically synchronize physical market movements.
- [ ] Handle accidental or incomplete slider movements.
- [ ] Support hardware disconnection and reconnection.
- [ ] Preserve manual market controls as a fallback.
- [ ] Test standalone mode integration.
- [ ] Test multiplayer mode integration.
- [ ] Preserve the functionality of the original physical board.
- [ ] Complete hardware documentation.
- [ ] Complete testing, documentation, and release.

---

## Release Checklist

Complete the following before releasing each version.

- [ ] Complete all required version objectives.
- [ ] Run automated regression tests.
- [ ] Perform manual functionality testing.
- [ ] Verify existing game calculations.
- [ ] Verify saved game compatibility.
- [ ] Resolve or document known bugs.
- [ ] Update README.md.
- [ ] Update ROADMAP.md.
- [ ] Update CHANGELOG.md.
- [ ] Update ARCHITECTURE.md as necessary.
- [ ] Update GAME_RULES.md as necessary.
- [ ] Update TESTING.md as necessary.
- [ ] Commit and push development changes.
- [ ] Generate and verify the production build.
- [ ] Merge verified changes into `master`.
- [ ] Publish production files to `Build`.
- [ ] Tag the release source.
- [ ] Verify production deployment.
- [ ] Prepare a development handoff for the next version.
- [ ] Create the next version's development conversation.

---

## Development Principles

- Preserve the original 2023 application and Git history.
- Reduce gameplay time and repetitive mathematical work.
- Preserve the original physical board game mechanics.
- Maintain identical functionality across mobile and desktop layouts.
- Keep standalone gameplay available.
- Make multiplayer participation optional.
- Preserve saved game data whenever practical.
- Preserve player preferences when resetting a game.
- Do not remove existing functionality without approval.
- Do not silently modify financial calculations.
- Avoid unnecessary dependency upgrades.
- Test changes before production deployment.
- Do not force push or rewrite Git history unnecessarily.
- Keep project documentation synchronized with development.
- Maintain one development conversation per version.
- Create continuation conversations when additional context space is required.

## Git Branches

- `master` — Stable and verified application source.
- `Development` — Active application development.
- `Build` — Compiled production files for deployment.

## Project Milestones

- [ ] v1.2.0 — Restored and documented application.
- [ ] v1.5.0 — Modernized standalone calculator.
- [ ] v1.6.0 — Persistent server-hosted leaderboards.
- [ ] v2.2.0 — Complete multiplayer game assistant.
- [ ] v3.0.0 — Intelligent physical board integration.

---

The roadmap is subject to change as development progresses.
