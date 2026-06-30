# 🎮 Tetris – Privek Creations

A modern desktop implementation of the classic **Tetris** game built with **React**, **Vite**, and **Electron**. Designed with responsive gameplay, polished visuals, persistent leaderboards, and a custom combo-based scoring system, this project recreates the timeless puzzle experience with a modern desktop-first approach.

> **Developed independently by Ayush Srivastava**
>
> **Privek Creations** is my personal development brand, created by combining my parents' names. It represents my independent software and game development projects.

---

## ✨ Features

* 🎲 Classic 10 × 20 Tetris playfield
* 🧩 Standard 7 Tetromino pieces
* 🔀 Modern 7-Bag Randomizer
* 👻 Live Ghost Piece preview
* ⏭️ NEXT Piece preview
* 📈 Progressive level system
* ⚡ Increasing game speed with levels
* 🔥 Custom Combo Multiplier scoring system
* 🏆 Persistent local leaderboard
* 👤 Player name entry after Game Over
* 💾 Automatic score saving
* 📱 Portrait-only responsive interface
* 🎨 Animated modern UI
* 🌌 Dynamic background animations
* 🖥️ Native Windows desktop application
* 🚀 Packaged as both Portable EXE and Installer

---

# 🕹️ Controls

| Key      | Action              |
| -------- | ------------------- |
| ←        | Move Left           |
| →        | Move Right          |
| ↑        | Rotate Piece        |
| ↓ (Hold) | Soft Drop           |
| Space    | Hard Drop           |
| P / Esc  | Pause / Resume      |
| R        | Restart (Game Over) |

---

# 🎯 Gameplay

The game follows modern Tetris mechanics while introducing a unique combo scoring system.

### Included Mechanics

* Standard Tetromino movement
* Collision detection
* Wall kicks
* Line clearing
* Ghost Piece
* NEXT Piece Preview
* Progressive gravity
* Automatic level progression
* Persistent leaderboard

---

# 🏆 Scoring System

## Base Scores

| Lines Cleared | Points |
| ------------- | ------ |
| Single        | 100    |
| Double        | 300    |
| Triple        | 500    |
| Tetris        | 800    |

## Combo Multiplier

Unlike traditional Tetris scoring, this game rewards consecutive successful line clears.

Example:

Single → 100

Single → 200

Single → 300

Single → 400

Single → 500

Miss → Combo Reset

Tetris → 3200

This creates rewarding high-score gameplay while remaining easy to understand.

---

# 📈 Level Progression

Players level up every **5000 points**.

Each new level increases gravity speed, making gameplay progressively more challenging.

The drop speed follows an exponential curve while maintaining a minimum delay to ensure the game remains playable.

---

# 💾 Leaderboard

The leaderboard is stored locally on your computer.

Each entry contains:

* Player Name
* Score
* Level Reached
* Date Achieved

The leaderboard automatically keeps only the highest 20 scores.

---

# 🎨 User Interface

The interface was designed to be clean, modern, and highly responsive.

Features include:

* Animated menu
* Floating Tetromino background
* Responsive scaling
* Pixel-art inspired typography
* Modern HUD
* Dynamic Combo animations
* Level-up notifications
* Line clear effects

---

# 🛠️ Technology Stack

* React
* Vite
* Electron
* JavaScript (ES6)
* CSS3
* Electron Builder

---

# 📂 Project Structure

```text
electron/
src/
 ├── components/
 ├── game/
 ├── hooks/
 ├── styles/
assets/
release/
```

---

# 🚀 Getting Started

## Clone the repository

```bash
git clone https://github.com/yourusername/tetris-privek-creations.git
```

## Install dependencies

```bash
npm install
```

## Run in development mode

```bash
npm run dev
```

## Build production files

```bash
npm run build
```

## Package Windows executable

```bash
npm run dist
```

The packaged application will be generated inside:

```text
release/
```

---

# 📦 Build Outputs

The project generates:

* Windows Portable EXE
* Windows Installer (NSIS)

---

# 💡 Design Goals

This project was built with the following objectives:

* Responsive gameplay
* Smooth controls
* Modern desktop experience
* Clean code architecture
* Maintainable game engine
* Secure Electron implementation
* Native desktop feel

---

# 📸 Screenshots

> Add screenshots here after publishing the project.

Examples:

* Main Menu
* Gameplay
* Leaderboard
* Game Over
* Responsive Window

---

# 🔮 Future Improvements

Potential future additions include:

* Hold Piece
* T-Spin detection
* Sound effects
* Background music
* Theme selection
* Controller support
* Achievements
* Statistics page
* Online leaderboards
* Steam integration

---

# 🤝 Contributing

This project is primarily a personal learning and portfolio project.

Suggestions, bug reports, and pull requests are always welcome.

---

# 📄 License

This project is licensed under the MIT License.

---

# 👨‍💻 About the Developer

Hi! I'm **Ayush Srivastava**, an independent software developer with interests in:

* Full Stack Development
* Desktop Applications
* React & Electron
* Django & Python
* Mobile Applications
* UI/UX Design
* Game Development

This project was developed independently as a passion project to recreate the classic Tetris experience while experimenting with desktop application architecture and modern web technologies.

**Privek Creations** is my personal development identity, named by combining my parents' names—a small tribute to the people who have always supported my journey into software development.

If you enjoy this project, consider giving it a ⭐ on GitHub!
