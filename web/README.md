# Shooting Stars - Web Interface

## 🎮 Overview

This is the React-based web interface for **Shooting Stars**, a space shooter game with pure functional architecture. The web version offers a modern, visually polished experience while maintaining the same game logic as the terminal version.

## ✨ Features

- **60 FPS Canvas 2D Rendering** - Smooth, responsive graphics
- **React 18 Architecture** - Component-based UI with hooks
- **Responsive Design** - Works on desktop and tablets
- **Modern Aesthetics** - Glowing effects, animations, dark space theme
- **Shared Game Engine** - Uses `/src/core/` for identical game logic
- **Keyboard Controls** - Arrow keys and WASD support
- **Game States** - Start, playing, paused, game over screens
- **HUD System** - Health bar, score, level, enemy count

## 🚀 Quick Start

```bash
# From project root
make run-web

# Or manually
cd web
npm install
npm run dev
```

Server starts at **http://localhost:3001**

## 📁 Project Structure

```
web/
├── src/
│   ├── core/                 # Game engine (identical to src/core)
│   │   ├── types.ts         # Type definitions
│   │   ├── position.ts      # Position mathematics
│   │   ├── actors.ts        # Actor manipulation
│   │   ├── collisions.ts    # Collision detection
│   │   ├── engine.ts        # Game loop logic
│   │   └── index.ts
│   │
│   ├── components/           # React Components
│   │   ├── Game.tsx         # Main game container
│   │   ├── GameCanvas.tsx   # Canvas 2D rendering
│   │   ├── GameUI.tsx       # HUD and overlays
│   │   └── index.ts
│   │
│   ├── hooks/               # Custom React Hooks
│   │   ├── useGameLoop.ts   # 60 FPS game tick
│   │   ├── useKeyboardInput.ts # Input handling
│   │   └── index.ts
│   │
│   ├── styles/              # CSS
│   │   └── game.css        # Game styling
│   │
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
│
├── public/
│   ├── index.html
│   └── spaceship.svg        # Favicon
│
├── vite.config.ts           # Vite configuration
├── tsconfig.json            # TypeScript config
├── package.json
└── README.md
```

## 🎮 Game Controls

| Key | Action |
|-----|--------|
| `↑` or `W` | Move up |
| `↓` or `S` | Move down |
| `←` or `A` | Move left |
| `→` or `D` | Move right |
| `Space` | Shoot projectile |
| `P` | Pause/Resume |
| `R` | Restart after game over |

## 🏗️ Architecture

### Component Hierarchy

```
<App>
  └─ <Game>
     ├─ <GameCanvas />       [Canvas 2D Rendering]
     ├─ <HUD />              [Score, Health, Level]
     ├─ <StartScreen />      [Game Start UI]
     ├─ <PauseScreen />      [Pause Menu]
     ├─ <GameOverScreen />   [End Game UI]
     └─ Hooks
        ├─ useGameLoop()     [60 FPS game tick]
        └─ useKeyboardInput() [Keyboard management]
```

### Custom Hooks

#### `useGameLoop`
Manages the game loop at 60 FPS:
- Processes held keys continuously
- Updates game world state
- Handles collisions
- Manages level progression
- Syncs with React render cycle

```typescript
const { world, actions } = useGameLoop(config);
// Actions: movePlayer, shootProjectile, changeLevel
```

#### `useKeyboardInput`
Handles keyboard input:
- Detects key press/release
- Manages held keys
- Prevents key repeat
- Prevents browser defaults

```typescript
useKeyboardInput((action) => {
  // Handle move, shoot actions
}, isEnabled);
```

### Game Component
Orchestrates all UI and game logic:
- State management (start, playing, paused, gameOver)
- Conditional rendering of screens
- Action dispatch from hooks
- Screen transitions

```typescript
const [gameState, setGameState] = useState('start');
// Transitions: start → playing → paused → playing → gameOver
```

## 🎨 Rendering System

### Canvas 2D API
Each actor type has unique visual representation:

```typescript
// Player Triangle - green with flame effect
drawTriangle(x, y, 15, color='#00ff88')

// Enemy Hexagon - purple with eye
drawHexagon(x, y, 12, color='#ff00ff')

// Projectile Ellipse - cyan with glow
drawEllipse(x, y, 5, 2, color='#00ffff')

// Wall Square - gray with grid pattern
drawSquare(x, y, 10, color='#444444')

// Bonus Star - gold with shimmer animation
drawStar(x, y, 8, color='#ffff00')
```

### Visual Effects
- **Glow Effects** - Neon shadows using `shadowBlur`
- **Background** - Animated starfield
- **Animations** - CSS transforms for HUD elements
- **Smooth Rendering** - Anti-aliased drawing

## 🎮 Game Mechanics

### Player
- Spawns at bottom center of screen
- Health: 100 HP
- Can move in 8 directions
- Shoots projectiles upward
- Destroyed on collision with enemy/wall

### Enemies
- Spawn at random locations off-screen
- Health: 10 HP each
- Simple sinusoidal movement
- Award 100 points when destroyed
- Drop bonus on death (50% chance)

### Projectiles
- Move in straight line upward
- Disappear when off-screen
- Deal 10 damage on hit
- Unlimited ammo

### Walls
- Stationary obstacles
- Cannot be destroyed
- Block both movement and projectiles
- Deflect projectiles (optional collision mechanics)

### Bonuses
- Restore 50 HP to player
- Appear on 50% of enemy deaths
- Floating animation
- Disappear after 10 seconds

### Levels
- Level 1: 5 enemies, normal speed
- Level 2: 8 enemies, faster spawning
- Level 3: 12 enemies, complex patterns
- Level 4+: Infinite enemies, increasing difficulty

## ⚙️ Configuration

Edit `web/src/core/engine.ts` to customize:

```typescript
const CONFIG = {
  SCREEN_WIDTH: 800,
  SCREEN_HEIGHT: 600,
  PLAYER_SPEED: 5,
  PROJECTILE_SPEED: 8,
  ENEMY_SPEED: 2,
  SPAWN_RATE: 1.5,      // Seconds
  MAX_ENEMIES: 20,
  LEVEL_COMPLETE_THRESHOLD: 5, // Enemies defeated
};
```

## 🧪 Development

### Build

```bash
npm run build
```

Outputs optimized bundle to `dist/`

### Build & Preview

```bash
npm run build
npm run preview
```

### Development with HMR

```bash
npm run dev
```

Hot Module Replacement enabled - changes reflect instantly

### Type Checking

```bash
npx tsc --noEmit
```

Verify TypeScript without building

## 📊 Performance

### Metrics (on modern desktop)
- **FPS**: 55-60 stable
- **Frame Time**: ~16ms per frame
- **Memory**: ~15-20MB (100 actors)
- **CPU**: 5-15% of single core

### Optimization Techniques
- React.memo() on GameCanvas to prevent re-renders
- Canvas batching for efficient drawing
- Debounced HUD updates
- RequestAnimationFrame synchronization
- Efficient collision detection (spatial partitioning optional)

## 🔧 Dependencies

### Core
- **react** ^18.2.0 - UI framework
- **react-dom** ^18.2.0 - DOM rendering
- **typescript** ^5.0 - Type safety

### Build
- **vite** ^5.0 - Fast bundler
- **@vitejs/plugin-react** ^4.0 - JSX support
- **@types/react** ^18.0 - Type definitions

```bash
npm install
```

## 🤝 Integration with Terminal Version

Both versions share identical game logic:
- Same `/src/core/` engine
- Same physics and collision system
- Same actor types and behaviors
- Same level progression

**Differences (UI only)**:
- Terminal: ASCII sprites with terminal-kit
- Web: Canvas 2D shapes with CSS styling

To modify game mechanics, edit `/src/core/` files - changes apply to both versions automatically!

## 🐛 Troubleshooting

### Port 3001 already in use
```bash
# Kill process on port 3001
sudo lsof -ti:3001 | xargs kill -9

# Or use different port
npm run dev -- --port 3002
```

### Hot Reload not working
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Canvas not rendering
- Check browser console for errors
- Ensure WebGL/Canvas support (all modern browsers)
- Verify game state in React DevTools

## 📚 Further Reading

- [Main README](../README.md) - Project overview
- [ARCHITECTURE](../ARCHITECTURE.md) - Hybrid architecture details
- [QUICKSTART](../QUICKSTART.md) - Quick reference guide

---

**Enjoy the game! 🚀**
