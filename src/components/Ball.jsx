import PropTypes from "prop-types";

/**
 * Ball component
 */
function Ball({ x, y }) {
  return (
    <div
      className="ball"
      style={{
        transform: `translate(${x}px, ${y}px)`,
      }}
    />
  );
}

Ball.propTypes = {
  x: PropTypes.number.isRequired,
  y: PropTypes.number.isRequired,
};

export default Ball;
