import PropTypes from "prop-types";
import { GAME_MODES } from "../constants/gameConfig";

/**
 * Game mode selector component
 */
function ModeSelector({ currentMode, onModeChange }) {
  return (
    <div className="mode-switch">
      <button
        type="button"
        className={currentMode === GAME_MODES.SINGLE ? "active" : ""}
        onClick={() => onModeChange(GAME_MODES.SINGLE)}
      >
        Single Player
      </button>
      <button
        type="button"
        className={currentMode === GAME_MODES.MULTIPLAYER ? "active" : ""}
        onClick={() => onModeChange(GAME_MODES.MULTIPLAYER)}
      >
        Multiplayer
      </button>
    </div>
  );
}

ModeSelector.propTypes = {
  currentMode: PropTypes.string.isRequired,
  onModeChange: PropTypes.func.isRequired,
};

export default ModeSelector;
