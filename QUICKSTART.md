# 🎮 Quick Start Guide - Shooting Stars

## 📦 Initial Setup (One Time Only)

```bash
# At project root
npm install

# For web version
cd web
npm install
cd ..
```

## 🚀 Launch Options

### Option 1: Web Version (Modern Interface - Recommended)
```bash
make run-web
```
Automatically opens http://localhost:3001 in your browser

**Controls:**
- `↑↓←→` or `WASD` : Move spaceship
- `Space` : Fire
- `P` or `Esc` : Pause
- `Q` : Quit

### Option 2: Terminal Version (Classic Interface)
```bash
make build
make run-terminal
```

**Controls:**
- `↑↓←→` : Move spaceship
- `Space` : Fire
- `Q` : Quit to exit

## 🔧 Essential Commands

```bash
# Compile TypeScript
make build

# Clean build artifacts
make clean

# Watch mode (auto-recompile)
make watch

# Run code linter
make eslint

# Run tests
make test
```

## 📁 Where to Find Things

### Game Code
- **Shared Engine (Both Versions)**: `src/core/`
- **Terminal Implementation**: `src/game_display.ts`
- **Web Implementation**: `web/src/components/`, `web/src/hooks/`

### Game Data
- **ASCII Sprites**: `data/*.txt` and `data/*.sbuf`
- **Configuration**: `Makefile`, `web/vite.config.ts`

### Documentation
- **Main README**: [README.md](./README.md)
- **Full Architecture**: [ARCHITECTURE.md](./ARCHITECTURE.md)
- **Web Specific**: [web/README.md](./web/README.md)

## 🐛 Troubleshooting

### Error: "Port 3000 already in use"
Vite automatically uses port 3001. If that fails:
```bash
# Find and kill the process
lsof -i :3001
kill -9 <PID>
```

### Error: "Cannot find module 'react'"
```bash
# Reinstall web dependencies
cd web
rm -rf node_modules package-lock.json
npm install
cd ..
```

### Error: "terminal-kit not found"
```bash
# Reinstall main dependencies
rm -rf node_modules package-lock.json
npm install
```

## 🎮 Gameplay Basics

**Goal**: Destroy all enemies without losing your spaceship

**Mechanics**:
- 👾 Enemies spawn and move down-up randomly
- 🔫 Fire projectiles with Space bar
- 🧱 Walls block shots and cause damage on contact
- ❤️ Health system: Start with 100 HP
- 📊 Score increases (+100 per enemy killed)
- 🆙 Progressive levels: More enemies each round

## 🏗️ Architecture Summary

```
┌────────────────────────────────────┐
│  Pure Functional Game Engine       │
│  (src/core/ - Shared by both)      │
├────────────────────────────────────┤
│ Types | Position | Actors | Collisions
└────────────────┬──────────────────┘
         ┌───────┴────────┐
         │                │
    ┌────▼─────┐    ┌─────▼──────┐
    │ Terminal │    │   React    │
    │ Version  │    │  Web Ver.  │
    │Terminal- │    │ Canvas 2D  │
    │kit       │    │ Modern UI  │
    └──────────┘    └────────────┘
```

Both versions share the same game logic!

## 💡 Key Points

✅ **Shared Logic**: Core game engine used by both UIs
✅ **No Duplication**: One place to fix game bugs
✅ **Extensible**: Easy to add third interface
✅ **Pure Functions**: Testable, predictable code
✅ **Both Functional**: Terminal AND Web working perfectly

## 🤝 For Developers

Making changes to the game?

1. **Game Logic** → Edit `src/core/`
2. **Terminal UI** → Edit `src/game_display.ts`
3. **Web UI** → Edit `web/src/`
4. **Always**: `make build` and test both versions

Keep the core pure and effect-free - it's what enables clean UIs!

---

**Next Steps**: Read [ARCHITECTURE.md](./ARCHITECTURE.md) for detailed system design.
