import { useEffect, useRef, useState } from "react";
import "./App.css";

// Components
import { ModeSelector, Scoreboard, GameArena } from "./components";

// Hooks
import { useKeyboardControls, useGameLoop } from "./hooks";

// Constants and utilities
import {
  BOARD_HEIGHT,
  PADDLE_HEIGHT,
  GAME_MODES,
} from "./constants/gameConfig";
import { clamp, centerPaddle, centerBall } from "./utils/gameHelpers";

/**
 * Main App component - Ping Pong Duel Game
 * Manages game state and orchestrates child components
 */
function App() {
  // Game mode state
  const [mode, setMode] = useState(GAME_MODES.MULTIPLAYER);
  const isSinglePlayer = mode === GAME_MODES.SINGLE;

  // Game state
  const [leftPaddleY, setLeftPaddleY] = useState(() => centerPaddle());
  const [rightPaddleY, setRightPaddleY] = useState(() => centerPaddle());
  const [ballPosition, setBallPosition] = useState(centerBall);
  const [score, setScore] = useState({ left: 0, right: 0 });

  // Refs for real-time position tracking
  const leftYRef = useRef(leftPaddleY);
  const rightYRef = useRef(rightPaddleY);

  // Custom hooks
  const keyStateRef = useKeyboardControls();
  const { resetBall } = useGameLoop({
    isSinglePlayer,
    leftYRef,
    rightYRef,
    keyStateRef,
    setLeftPaddleY,
    setRightPaddleY,
    setBallPosition,
    setScore,
  });

  // Reset game when mode changes
  useEffect(() => {
    const centered = centerPaddle();
    leftYRef.current = centered;
    rightYRef.current = centered;

    // Use requestAnimationFrame to defer state updates
    requestAnimationFrame(() => {
      setLeftPaddleY(centered);
      setRightPaddleY(centered);
      setScore({ left: 0, right: 0 });
      resetBall(Math.random() > 0.5 ? 1 : -1);
    });
  }, [mode, resetBall]);

  // Handle mouse movement for multiplayer mode
  const handleMouseMove = (event) => {
    if (isSinglePlayer) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const y = event.clientY - rect.top - PADDLE_HEIGHT / 2;
    const clamped = clamp(y, 0, BOARD_HEIGHT - PADDLE_HEIGHT);
    rightYRef.current = clamped;
    setRightPaddleY(clamped);
  };

  // UI text based on game mode
  const playerTwoLabel = isSinglePlayer ? "Bot" : "Player 2";
  const hintText = isSinglePlayer
    ? "Arrow keys → Left paddle · Bot auto-tracks the ball"
    : "Arrow keys → Left paddle · Move mouse → Right paddle";

  return (
    <div className="app">
      <h1>Ping Pong Duel</h1>

      <ModeSelector currentMode={mode} onModeChange={setMode} />

      <Scoreboard
        leftScore={score.left}
        rightScore={score.right}
        rightPlayerLabel={playerTwoLabel}
      />

      <GameArena
        leftPaddleY={leftPaddleY}
        rightPaddleY={rightPaddleY}
        ballPosition={ballPosition}
        onMouseMove={handleMouseMove}
      />

      <p className="hint">{hintText}</p>
    </div>
  );
}

export default App;
