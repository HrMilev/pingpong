# Ping Pong Duel

Two-player browser game built with React and Vite. A neon court, arcade physics, and simple controls make it easy to jump in for a quick rally.

## 🎮 Features

- **Single Player Mode**: Battle against an AI bot that tracks the ball
- **Multiplayer Mode**: Play with a friend using keyboard and mouse controls
- **Dynamic Gameplay**: Ball speed increases with each paddle hit for progressive difficulty
- **Neon Visual Design**: Eye-catching arcade-style aesthetics with glowing effects
- **Responsive Controls**: Smooth paddle movement and precise ball physics
- **Score Tracking**: Real-time score display for both players
- **Game Reset**: Automatic ball reset after each point

## 🎯 Gameplay & Controls

### Single Player

- **Player 1 (Left Paddle)**: Arrow keys (↑/↓)
- **AI Bot (Right Paddle)**: Automatically tracks the ball

### Multiplayer

- **Player 1 (Left Paddle)**: Arrow keys (↑/↓)
- **Player 2 (Right Paddle)**: Mouse movement (vertical)
- Keep your mouse pointer inside the game arena for Player 2 control

### Game Mechanics

- The ball speeds up slightly after every paddle hit, increasing the challenge
- Missing the ball awards a point to the opponent
- Ball automatically relaunches from center after each point
- First to reach the target score wins!

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository** (or download the project)

   ```bash
   git clone <repository-url>
   cd pingpong
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm run dev
   ```

4. **Open in browser**
   - Navigate to the local URL shown in the terminal (typically `http://localhost:5173`)
   - Keep the pointer inside the arena for Player 2 control in Multiplayer mode

## 📜 Available Scripts

- **`npm run dev`** – Start Vite development server with hot module replacement (HMR)
- **`npm run build`** – Create an optimized production build in the `dist/` folder
- **`npm run preview`** – Serve the production build locally for testing
- **`npm run lint`** – Run ESLint to check code quality (if configured)

## 🛠️ Technology Stack

- **React 18** – UI library for building component-based interfaces
- **Vite** – Next-generation frontend build tool with lightning-fast HMR
- **JavaScript/JSX** – Modern JavaScript with React JSX syntax
- **CSS3** – Custom styling with animations and neon effects
- **ESLint** – Code linting and quality checks

## 📁 Project Structure

```
pingpong/
├── docs/                   # Documentation
│   ├── ARCHITECTURE.md    # Component architecture guide
│   └── BEST_PRACTICES.md  # Development best practices
├── public/                 # Static assets
├── src/
│   ├── assets/            # Images, fonts, and other media
│   ├── components/        # React UI components
│   │   ├── Ball.jsx
│   │   ├── GameArena.jsx
│   │   ├── ModeSelector.jsx
│   │   ├── Paddle.jsx
│   │   ├── Scoreboard.jsx
│   │   └── index.js
│   ├── hooks/             # Custom React hooks
│   │   ├── useGameLoop.js
│   │   ├── useKeyboardControls.js
│   │   └── index.js
│   ├── utils/             # Utility functions
│   │   └── gameHelpers.js
│   ├── constants/         # Game configuration
│   │   └── gameConfig.js
│   ├── App.jsx           # Main application component
│   ├── App.css           # Application styles
│   ├── main.jsx          # Application entry point
│   └── index.css         # Global styles
├── index.html             # HTML template
├── package.json           # Project dependencies and scripts
├── vite.config.js         # Vite configuration
├── eslint.config.js       # ESLint configuration
└── README.md              # Project documentation
```

### Architecture

This project follows React best practices with:

- **Component-based architecture** for modularity and reusability
- **Custom hooks** for separating logic from presentation
- **PropTypes validation** for type checking
- **Separation of concerns** with organized folder structure

📖 See [ARCHITECTURE.md](./docs/ARCHITECTURE.md) for detailed component hierarchy and data flow
📖 See [BEST_PRACTICES.md](./docs/BEST_PRACTICES.md) for development guidelines

## 🎨 Customization Options

Feel free to customize the game to your preferences:

### Gameplay Adjustments

- **Game Constants**: Modify values in `src/constants/gameConfig.js`
  - `PADDLE_SPEED`: Paddle movement speed
  - `BOT_SPEED`: AI bot tracking speed
  - `BASE_BALL_SPEED`: Initial ball velocity
  - `SPEED_ACCEL`: Ball speed increase per hit
  - `BOARD_WIDTH/HEIGHT`: Arena dimensions
- **Physics**: Adjust collision detection in `src/hooks/useGameLoop.js`
- **Winning Score**: Add score limit logic in `App.jsx`

### Visual Enhancements

- **Colors**: Update the neon color scheme in `App.css`
- **Paddle Size**: Adjust paddle dimensions for easier/harder gameplay
- **Ball Size**: Modify ball radius for visual preference
- **Animations**: Add trails, particles, or other visual effects

### Audio Features

- Add sound effects for paddle hits, scoring, and game events
- Implement background music for enhanced ambiance
- Include volume controls for audio settings

## 🐛 Troubleshooting

### Common Issues

**Dev server won't start:**

- Ensure Node.js is installed: `node --version`
- Delete `node_modules` and reinstall: `rm -rf node_modules && npm install`
- Check if port 5173 is already in use

**Mouse controls not working:**

- Make sure your cursor is inside the game canvas
- Check browser console for JavaScript errors

**Build fails:**

- Clear Vite cache: `rm -rf node_modules/.vite`
- Update dependencies: `npm update`

## 📝 License

This project is open source and available for educational and personal use.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to:

- Report bugs
- Suggest new features
- Submit pull requests
- Improve documentation

## 🎓 Learning Resources

This project demonstrates:

- React component lifecycle and state management
- Canvas API for 2D game rendering
- Game loop implementation with `requestAnimationFrame`
- Collision detection algorithms
- Event handling for keyboard and mouse input

---

**Enjoy the game and may the best player win!** 🏓
