import { useEffect, useRef, useCallback } from "react";
import {
  BOARD_HEIGHT,
  BOARD_WIDTH,
  PADDLE_WIDTH,
  PADDLE_HEIGHT,
  PADDLE_OFFSET,
  PADDLE_SPEED,
  BOT_SPEED,
  BALL_SIZE,
  SPEED_ACCEL,
} from "../constants/gameConfig";
import { clamp, centerBall, randomVelocity } from "../utils/gameHelpers";

/**
 * Custom hook for the main game loop
 */
function useGameLoop({
  isSinglePlayer,
  leftYRef,
  rightYRef,
  keyStateRef,
  setLeftPaddleY,
  setRightPaddleY,
  setBallPosition,
  setScore,
}) {
  const ballRef = useRef(centerBall());
  const velocityRef = useRef(null);
  const animationRef = useRef(null);
  const lastTimeRef = useRef(null);
  const initializedRef = useRef(false);

  const updateLeftPaddle = useCallback(
    (delta) => {
      const { ArrowUp, ArrowDown } = keyStateRef.current;
      const dir = ArrowUp === ArrowDown ? 0 : ArrowUp ? -1 : 1;
      if (!dir) return;

      setLeftPaddleY((prev) => {
        const next = clamp(
          prev + dir * PADDLE_SPEED * delta,
          0,
          BOARD_HEIGHT - PADDLE_HEIGHT
        );
        leftYRef.current = next;
        return next;
      });
    },
    [keyStateRef, leftYRef, setLeftPaddleY]
  );

  const updateBotPaddle = useCallback(
    (delta) => {
      if (!isSinglePlayer) return;
      const target = clamp(
        ballRef.current.y + BALL_SIZE / 2 - PADDLE_HEIGHT / 2,
        0,
        BOARD_HEIGHT - PADDLE_HEIGHT
      );
      const current = rightYRef.current;
      const direction = target === current ? 0 : target > current ? 1 : -1;
      const maxStep = BOT_SPEED * delta;
      const next = clamp(
        current + direction * maxStep,
        0,
        BOARD_HEIGHT - PADDLE_HEIGHT
      );
      const finalPosition =
        Math.abs(target - current) <= maxStep ? target : next;
      rightYRef.current = finalPosition;
      setRightPaddleY(finalPosition);
    },
    [isSinglePlayer, rightYRef, setRightPaddleY]
  );

  const resetBall = useCallback(
    (direction) => {
      const fresh = centerBall();
      ballRef.current = { ...fresh };
      velocityRef.current = randomVelocity(direction);
      setBallPosition(fresh);
    },
    [setBallPosition]
  );

  useEffect(() => {
    // Initialize velocity on mount
    if (!initializedRef.current) {
      velocityRef.current = randomVelocity(Math.random() > 0.5 ? 1 : -1);
      initializedRef.current = true;
    }

    const loop = (timestamp) => {
      if (!lastTimeRef.current) {
        lastTimeRef.current = timestamp;
        animationRef.current = requestAnimationFrame(loop);
        return;
      }

      const delta = (timestamp - lastTimeRef.current) / 1000;
      lastTimeRef.current = timestamp;

      updateLeftPaddle(delta);
      updateBotPaddle(delta);

      const position = ballRef.current;
      const velocity = velocityRef.current;

      position.x += velocity.vx * delta;
      position.y += velocity.vy * delta;

      // Top and bottom wall collision
      if (position.y <= 0) {
        position.y = 0;
        velocity.vy = Math.abs(velocity.vy);
      } else if (position.y + BALL_SIZE >= BOARD_HEIGHT) {
        position.y = BOARD_HEIGHT - BALL_SIZE;
        velocity.vy = -Math.abs(velocity.vy);
      }

      // Left paddle collision
      const leftTop = leftYRef.current;
      const leftBottom = leftTop + PADDLE_HEIGHT;
      if (
        velocity.vx < 0 &&
        position.x <= PADDLE_OFFSET + PADDLE_WIDTH &&
        position.x + BALL_SIZE >= PADDLE_OFFSET &&
        position.y + BALL_SIZE >= leftTop &&
        position.y <= leftBottom
      ) {
        position.x = PADDLE_OFFSET + PADDLE_WIDTH;
        velocity.vx = Math.abs(velocity.vx) + SPEED_ACCEL;
        const offset =
          position.y + BALL_SIZE / 2 - (leftTop + PADDLE_HEIGHT / 2);
        velocity.vy += offset * 8;
      }

      // Right paddle collision
      const rightStart = BOARD_WIDTH - PADDLE_OFFSET - PADDLE_WIDTH;
      const rightTop = rightYRef.current;
      const rightBottom = rightTop + PADDLE_HEIGHT;
      if (
        velocity.vx > 0 &&
        position.x + BALL_SIZE >= rightStart &&
        position.x <= rightStart + PADDLE_WIDTH &&
        position.y + BALL_SIZE >= rightTop &&
        position.y <= rightBottom
      ) {
        position.x = rightStart - BALL_SIZE;
        velocity.vx = -Math.abs(velocity.vx) - SPEED_ACCEL;
        const offset =
          position.y + BALL_SIZE / 2 - (rightTop + PADDLE_HEIGHT / 2);
        velocity.vy += offset * 8;
      }

      // Scoring
      let scored = null;
      if (position.x + BALL_SIZE < 0) scored = "right";
      else if (position.x > BOARD_WIDTH) scored = "left";

      if (scored) {
        setScore((prev) => ({ ...prev, [scored]: prev[scored] + 1 }));
        resetBall(scored === "right" ? 1 : -1);
      } else {
        setBallPosition({ x: position.x, y: position.y });
      }

      animationRef.current = requestAnimationFrame(loop);
    };

    animationRef.current = requestAnimationFrame(loop);

    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
      lastTimeRef.current = null;
    };
  }, [
    isSinglePlayer,
    updateLeftPaddle,
    updateBotPaddle,
    resetBall,
    leftYRef,
    rightYRef,
    setScore,
    setBallPosition,
  ]);

  return { resetBall };
}

export default useGameLoop;
