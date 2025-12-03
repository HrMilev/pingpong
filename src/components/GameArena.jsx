import PropTypes from "prop-types";
import Paddle from "./Paddle";
import Ball from "./Ball";

/**
 * Game arena component containing the playing field
 */
function GameArena({ leftPaddleY, rightPaddleY, ballPosition, onMouseMove }) {
  return (
    <div className="arena" onMouseMove={onMouseMove}>
      <div className="center-line" />
      <Paddle position={leftPaddleY} side="left" />
      <Paddle position={rightPaddleY} side="right" />
      <Ball x={ballPosition.x} y={ballPosition.y} />
    </div>
  );
}

GameArena.propTypes = {
  leftPaddleY: PropTypes.number.isRequired,
  rightPaddleY: PropTypes.number.isRequired,
  ballPosition: PropTypes.shape({
    x: PropTypes.number.isRequired,
    y: PropTypes.number.isRequired,
  }).isRequired,
  onMouseMove: PropTypes.func.isRequired,
};

export default GameArena;
