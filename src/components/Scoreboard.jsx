import PropTypes from "prop-types";

/**
 * Scoreboard component displaying player scores
 */
function Scoreboard({ leftScore, rightScore, rightPlayerLabel }) {
  return (
    <div className="scoreboard">
      <div>
        <span className="label">Player 1</span>
        <span className="value">{leftScore}</span>
      </div>
      <div>
        <span className="label">{rightPlayerLabel}</span>
        <span className="value">{rightScore}</span>
      </div>
    </div>
  );
}

Scoreboard.propTypes = {
  leftScore: PropTypes.number.isRequired,
  rightScore: PropTypes.number.isRequired,
  rightPlayerLabel: PropTypes.string.isRequired,
};

export default Scoreboard;
