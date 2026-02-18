# 🚀 Shooting Stars - Space Battle Game

A dual-interface space shooter game featuring both terminal-based and web-based implementations sharing a common functional core architecture.

## 📋 Requirements

- Node.js (v18 or later)
- npm
- terminal-kit (for terminal version)

## 🔧 Installation

```bash
# Install main project dependencies
npm install

# Install web application dependencies
cd web
npm install
cd ..
```

## 🎮 Running the Game

### Terminal Version
```bash
# Compile and launch
make build
make run-terminal
```

**Controls:**
- `↑↓←→` : Move spaceship
- `Space` : Fire
- `Q` : Quit

### Web Version (Recommended)
```bash
# Launch development server
make run-web

# Opens automatically at http://localhost:3001
```

**Controls:**
- `↑↓←→` or `WASD` : Move spaceship
- `Space` : Fire
- `P` or `Esc` : Pause
- `Q` : Quit

## 🏗️ Architecture Overview

### Shared Core Engine (`src/core/`)
Pure functional implementation used by both interfaces:
- `types.ts` - Immutable type definitions
- `position.ts` - Position manipulation functions
- `actors.ts` - Actor creation and manipulation
- `collisions.ts` - Collision detection and resolution

### Terminal Implementation (`src/game_display.ts`)
- Terminal-kit ASCII rendering
- Interactive keyboard input handling
- Real-time game loop (100ms ticks)

### Web Implementation (`web/src/`)
- React 18 component architecture
- Canvas 2D rendering with custom graphics
- Responsive design with modern CSS
- React hooks for game state management

## 🎓 Game Mechanics

- **Objective**: Eliminate all enemies without losing health
- **Progressive Difficulty**: Each level increases enemy count
- **Collision System**: Walls, projectiles, and enemies interact realistically
- **Score Tracking**: Points awarded for enemy elimination
- **Health System**: Player starts with 100 health

## 📊 Project Structure

```
project/
├── src/
│   ├── core/              # Pure functional game engine
│   ├── game_display.ts    # Terminal implementation
│   └── ...                # Supporting files
├── web/
│   ├── src/
│   │   ├── core/         # Engine adapted for React
│   │   ├── components/   # React UI components
│   │   ├── hooks/        # Custom React hooks
│   │   └── styles/       # CSS styling
│   └── package.json
├── data/                  # ASCII sprite files
├── Makefile              # Build commands
├── ARCHITECTURE.md       # Detailed architecture
└── QUICKSTART.md         # Quick reference guide
```

## 🛠️ Build Commands

```bash
# Full build and cleanup
make all

# Compile TypeScript only
make build

# Run terminal version
make run-terminal

# Run web version
make run-web

# Watch mode (recompile on changes)
make watch

# Code linting
make eslint

# Run tests
make test

# Clean build artifacts
make clean
```

## 🎨 Key Features

- ✅ Dual interface (Terminal + Web)
- ✅ Pure functional architecture
- ✅ Collision detection system
- ✅ Enemy AI with sinusoidal movement
- ✅ Progressive level system
- ✅ Real-time performance (60+ FPS on web)
- ✅ Immutable state management
- ✅ Responsive design

## 📚 Documentation

- **Architecture Details**: See [ARCHITECTURE.md](./ARCHITECTURE.md)
- **Quick Start**: See [QUICKSTART.md](./QUICKSTART.md)  
- **Web Documentation**: See [web/README.md](./web/README.md)

## 🔗 Project References

- Course Page: https://www.labri.fr/perso/renault/working/teaching/projets/2024-25-S6-Js-Actors.php
- Project Repository: https://thor.enseirb-matmeca.fr/ruby/projects/1395

## 📦 Technology Stack

**Core Engine:**
- TypeScript 5.x
- Pure Functional Programming

**Terminal Version:**
- terminal-kit
- Node.js File System API

**Web Version:**
- React 18
- Vite 5
- Canvas 2D
- CSS3 with animations

## 🏆 Code Quality

- ✅ Full TypeScript type safety
- ✅ No external game libraries
- ✅ Pure functional design patterns
- ✅ Collision detection optimized
- ✅ Zero runtime dependencies for core engine

## 👨‍💻 Development Workflow

1. **Core Logic**: Modify `src/core/` for game mechanics
2. **Terminal UI**: Edit `src/game_display.ts`
3. **Web UI**: Edit `web/src/components/` and `web/src/styles/`
4. **Rebuild**: Run `make build`
5. **Test**: Launch both versions to verify changes

## 🤝 Contributing

When adding features:
1. Keep pure functions in `src/core/`
2. Avoid side effects in game logic
3. Update both UI implementations
4. Maintain TypeScript strict mode
5. Test on both terminal and web versions


