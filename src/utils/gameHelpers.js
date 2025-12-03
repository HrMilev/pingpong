import {
  BOARD_HEIGHT,
  BOARD_WIDTH,
  PADDLE_HEIGHT,
  BALL_SIZE,
  BASE_BALL_SPEED,
} from "../constants/gameConfig";

/**
 * Clamps a value between min and max
 */
export const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

/**
 * Calculates the centered Y position for a paddle
 */
export const centerPaddle = () => (BOARD_HEIGHT - PADDLE_HEIGHT) / 2;

/**
 * Calculates the centered position for the ball
 */
export const centerBall = () => ({
  x: BOARD_WIDTH / 2 - BALL_SIZE / 2,
  y: BOARD_HEIGHT / 2 - BALL_SIZE / 2,
});

/**
 * Generates random velocity for the ball
 * @param {number} direction - Initial horizontal direction (1 or -1)
 */
export const randomVelocity = (direction = 1) => {
  const offset = (Math.random() * 0.6 - 0.3) * BASE_BALL_SPEED;
  const vx =
    Math.sign(direction) *
    Math.sqrt(Math.max(BASE_BALL_SPEED ** 2 - offset ** 2, 0));
  return { vx, vy: offset };
};
