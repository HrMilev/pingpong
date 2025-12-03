import { useEffect, useRef } from "react";

/**
 * Custom hook for handling keyboard controls
 * @returns {Object} keyStateRef - Reference to the current keyboard state
 */
function useKeyboardControls() {
  const keyStateRef = useRef({ ArrowUp: false, ArrowDown: false });

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
      event.preventDefault();
      keyStateRef.current = { ...keyStateRef.current, [event.key]: true };
    };

    const handleKeyUp = (event) => {
      if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
      event.preventDefault();
      keyStateRef.current = { ...keyStateRef.current, [event.key]: false };
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, []);

  return keyStateRef;
}

export default useKeyboardControls;
