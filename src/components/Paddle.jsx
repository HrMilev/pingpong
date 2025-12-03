import PropTypes from "prop-types";

/**
 * Paddle component
 */
function Paddle({ position, side }) {
  return (
    <div
      className={`paddle ${side}`}
      style={{ transform: `translateY(${position}px)` }}
    />
  );
}

Paddle.propTypes = {
  position: PropTypes.number.isRequired,
  side: PropTypes.oneOf(["left", "right"]).isRequired,
};

export default Paddle;
