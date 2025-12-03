# Component Architecture

## Component Hierarchy

```
App (Container Component)
├── ModeSelector
│   └── Button (Single Player)
│   └── Button (Multiplayer)
│
├── Scoreboard
│   └── PlayerScore (Left)
│   └── PlayerScore (Right)
│
├── GameArena (Presentational Component)
│   ├── CenterLine
│   ├── Paddle (Left)
│   ├── Paddle (Right)
│   └── Ball
│
└── HintText
```

## Data Flow

```
┌─────────────────────────────────────────────────────┐
│                      App.jsx                        │
│  ┌────────────────────────────────────────────┐    │
│  │         State & Logic Management            │    │
│  │  • mode, score, positions                   │    │
│  │  • useKeyboardControls()                    │    │
│  │  • useGameLoop()                            │    │
│  └────────────────────────────────────────────┘    │
│                       ▼                              │
│  ┌────────────────────────────────────────────┐    │
│  │          Props Distribution                 │    │
│  └────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────┘
         │              │              │
         ▼              ▼              ▼
┌──────────────┐ ┌──────────────┐ ┌──────────────┐
│ ModeSelector │ │  Scoreboard  │ │  GameArena   │
│              │ │              │ │              │
│ • mode       │ │ • leftScore  │ │ • positions  │
│ • onChange   │ │ • rightScore │ │ • onMouseMove│
└──────────────┘ └──────────────┘ └──────────────┘
                                          │
                        ┌─────────────────┼─────────────────┐
                        ▼                 ▼                 ▼
                   ┌────────┐        ┌────────┐       ┌────────┐
                   │ Paddle │        │ Paddle │       │  Ball  │
                   │ (Left) │        │(Right) │       │        │
                   └────────┘        └────────┘       └────────┘
```

## Custom Hooks

```
┌──────────────────────────────────────┐
│    useKeyboardControls Hook          │
│  ┌────────────────────────────────┐ │
│  │ • Manages Arrow Key State      │ │
│  │ • Returns keyStateRef          │ │
│  │ • Event Listener Cleanup       │ │
│  └────────────────────────────────┘ │
└──────────────────────────────────────┘
                  │
                  ▼
┌──────────────────────────────────────┐
│        useGameLoop Hook              │
│  ┌────────────────────────────────┐ │
│  │ • Animation Frame Loop         │ │
│  │ • Physics Calculations         │ │
│  │ • Collision Detection          │ │
│  │ • Score Updates                │ │
│  │ • Returns resetBall function   │ │
│  └────────────────────────────────┘ │
└──────────────────────────────────────┘
```

## State Management

### Component State (useState)

- `mode`: Current game mode (single/multiplayer)
- `leftPaddleY`: Left paddle Y position
- `rightPaddleY`: Right paddle Y position
- `ballPosition`: Ball X,Y coordinates
- `score`: Object with left and right scores

### Refs (useRef)

- `leftYRef`: Real-time left paddle position
- `rightYRef`: Real-time right paddle position
- `keyStateRef`: Current keyboard state
- `ballRef`: Current ball position (in hook)
- `velocityRef`: Current ball velocity (in hook)
- `animationRef`: RequestAnimationFrame ID (in hook)
- `lastTimeRef`: Last timestamp for delta calculation (in hook)

### Why Both State and Refs?

- **State**: Triggers re-renders for UI updates
- **Refs**: Performance optimization for high-frequency calculations in game loop

## File Organization

```
src/
├── components/              # React Components
│   ├── Ball.jsx            # Ball display component
│   ├── GameArena.jsx       # Game field container
│   ├── ModeSelector.jsx    # Mode selection buttons
│   ├── Paddle.jsx          # Paddle display component
│   ├── Scoreboard.jsx      # Score display
│   └── index.js            # Component exports
│
├── hooks/                  # Custom React Hooks
│   ├── useGameLoop.js      # Game loop logic
│   ├── useKeyboardControls.js  # Keyboard handling
│   └── index.js            # Hook exports
│
├── utils/                  # Pure Functions
│   └── gameHelpers.js      # Math & helper functions
│
├── constants/              # Configuration
│   └── gameConfig.js       # Game constants
│
├── docs/                   # Documentation
│   └── BEST_PRACTICES.md   # Best practices guide
│
├── App.jsx                 # Main application
├── App.css                 # App styles
├── main.jsx                # Entry point
└── index.css               # Global styles
```

## Benefits of This Architecture

### 1. Modularity

- Each component has a single responsibility
- Easy to locate and modify specific features
- Components are reusable

### 2. Testability

- Pure functions in utils/ are easily testable
- Components can be tested in isolation
- Hooks can be tested independently

### 3. Maintainability

- Clear separation between logic and presentation
- Consistent patterns throughout codebase
- Easy to understand data flow

### 4. Scalability

- Adding new features is straightforward
- New components can be added without affecting others
- Custom hooks can be reused across features

### 5. Performance

- Refs prevent unnecessary re-renders
- Memoization opportunities clear
- Efficient game loop outside React lifecycle

## Example: Adding a New Feature

### Adding Power-ups

1. **Create Component**: `src/components/PowerUp.jsx`
2. **Add State**: In `App.jsx`
   ```jsx
   const [powerUps, setPowerUps] = useState([]);
   ```
3. **Update Hook**: Modify `useGameLoop.js` for collision detection
4. **Add Config**: New constants in `gameConfig.js`
5. **Render**: Add to `GameArena.jsx`

No need to touch unrelated components!

## Development Workflow

```
1. Modify component/hook/util
   ↓
2. Hot Module Replacement (HMR) updates instantly
   ↓
3. PropTypes validation in console (development)
   ↓
4. ESLint checks on save
   ↓
5. Build optimizes for production
```

## Key Patterns Used

- **Container/Presentational Pattern**: App manages state, components render
- **Custom Hooks Pattern**: Encapsulate complex logic
- **Compound Components**: GameArena composes Paddle + Ball
- **Controlled Components**: All state flows from App
- **PropTypes Validation**: Runtime type checking

---

This architecture provides a solid foundation for a maintainable, scalable React application.
