# Developer Quick Start Guide

## Getting Up and Running

### Initial Setup

```bash
# Clone and navigate to project
git clone <repository-url>
cd pingpong

# Install dependencies
npm install

# Start development server
npm run dev
```

Visit `http://localhost:5173` to see the app.

## Development Workflow

### Making Changes

1. Edit files in `src/` directory
2. Save - Hot Module Replacement (HMR) updates instantly
3. Check browser console for PropTypes warnings
4. Lint code: `npm run lint`
5. Build for production: `npm run build`

### Code Style

- Use single quotes for strings
- Use semicolons
- 2-space indentation (configured in editor)
- PascalCase for components
- camelCase for functions/variables
- SCREAMING_SNAKE_CASE for constants

## Project Navigation

### Need to modify...

**Game Rules/Physics**

- `src/hooks/useGameLoop.js` - Main game loop and collision logic
- `src/constants/gameConfig.js` - Speed, size, and dimension constants

**UI Components**

- `src/components/` - All visual components
- `src/App.css` - Component styles

**Controls**

- `src/hooks/useKeyboardControls.js` - Keyboard input
- `src/App.jsx` - Mouse input handler

**Game State**

- `src/App.jsx` - Main state management

**Utilities**

- `src/utils/gameHelpers.js` - Pure helper functions

## Adding a New Feature

### Example: Adding Sound Effects

1. **Install audio library** (optional)

   ```bash
   npm install use-sound
   ```

2. **Create hook** - `src/hooks/useSoundEffects.js`

   ```jsx
   import useSound from "use-sound";

   function useSoundEffects() {
     const [playHit] = useSound("/sounds/hit.mp3");
     const [playScore] = useSound("/sounds/score.mp3");
     return { playHit, playScore };
   }

   export default useSoundEffects;
   ```

3. **Use in game loop** - Modify `src/hooks/useGameLoop.js`

   ```jsx
   // Add parameter
   function useGameLoop({ ..., onPaddleHit, onScore }) {
     // In collision detection
     if (collisionDetected) {
       onPaddleHit?.(); // Play sound
     }
     // In scoring
     if (scored) {
       onScore?.(); // Play sound
     }
   }
   ```

4. **Connect in App** - `src/App.jsx`

   ```jsx
   const { playHit, playScore } = useSoundEffects();

   useGameLoop({
     // ... other props
     onPaddleHit: playHit,
     onScore: playScore,
   });
   ```

## Component Creation Template

```jsx
import PropTypes from "prop-types";

/**
 * [Component description]
 */
function MyComponent({ prop1, prop2 }) {
  return <div className="my-component">{/* Component JSX */}</div>;
}

MyComponent.propTypes = {
  prop1: PropTypes.string.isRequired,
  prop2: PropTypes.number,
};

export default MyComponent;
```

## Custom Hook Template

```jsx
import { useEffect, useRef } from "react";

/**
 * [Hook description]
 */
function useMyHook(dependency) {
  const refValue = useRef(null);

  useEffect(() => {
    // Setup

    return () => {
      // Cleanup
    };
  }, [dependency]);

  return { refValue };
}

export default useMyHook;
```

## Debugging Tips

### React DevTools

- Install React DevTools browser extension
- Inspect component tree
- View props and state in real-time
- Profile performance

### Console Logging

```jsx
// In game loop
useEffect(() => {
  console.log("Ball position:", ballPosition);
  console.log("Velocity:", velocityRef.current);
}, [ballPosition]);
```

### Common Issues

**Component not updating**

- Check if using state vs refs correctly
- Refs don't trigger re-renders
- Use state for visual updates

**Game loop running slow**

- Check delta time calculation
- Verify requestAnimationFrame cleanup
- Profile with React DevTools

**PropTypes warnings**

- Fix type mismatches immediately
- They indicate potential bugs

## Testing Strategy

### Unit Tests (Recommended)

```bash
npm install --save-dev jest @testing-library/react @testing-library/jest-dom
```

Test pure functions:

```jsx
// gameHelpers.test.js
import { clamp, centerPaddle } from "./gameHelpers";

describe("gameHelpers", () => {
  test("clamp constrains values", () => {
    expect(clamp(150, 0, 100)).toBe(100);
    expect(clamp(-10, 0, 100)).toBe(0);
    expect(clamp(50, 0, 100)).toBe(50);
  });
});
```

### Component Tests

```jsx
// Paddle.test.jsx
import { render } from "@testing-library/react";
import Paddle from "./Paddle";

describe("Paddle", () => {
  test("renders at correct position", () => {
    const { container } = render(<Paddle position={100} side="left" />);
    const paddle = container.querySelector(".paddle");
    expect(paddle.style.transform).toBe("translateY(100px)");
  });
});
```

## Build for Production

```bash
# Create optimized build
npm run build

# Preview production build locally
npm run preview

# Deploy dist/ folder to hosting service
```

### Optimization Checklist

- [ ] Remove console.logs
- [ ] Optimize images in public/
- [ ] Check bundle size: `npm run build`
- [ ] Test production build: `npm run preview`
- [ ] Verify PropTypes are stripped (automatic in production)

## Useful Commands

```bash
# Development
npm run dev              # Start dev server
npm run build            # Production build
npm run preview          # Preview production build

# Code Quality
npm run lint             # Run ESLint
npm run lint -- --fix    # Auto-fix lint issues

# Dependencies
npm install <package>    # Add dependency
npm update               # Update dependencies
npm outdated             # Check for outdated packages
```

## Git Workflow

```bash
# Create feature branch
git checkout -b feature/my-feature

# Make changes and commit
git add .
git commit -m "Add: new feature description"

# Push and create PR
git push origin feature/my-feature
```

### Commit Message Convention

- `Add:` New feature
- `Fix:` Bug fix
- `Update:` Modify existing feature
- `Refactor:` Code restructuring
- `Docs:` Documentation changes
- `Style:` CSS/styling changes

## Resources

- [React Docs](https://react.dev/) - Official React documentation
- [Vite Docs](https://vitejs.dev/) - Vite build tool guide
- [ESLint](https://eslint.org/) - Linting documentation
- [PropTypes](https://github.com/facebook/prop-types) - Type checking

## Getting Help

1. Check console for errors/warnings
2. Review [BEST_PRACTICES.md](./BEST_PRACTICES.md)
3. Review [ARCHITECTURE.md](./ARCHITECTURE.md)
4. Search issues on GitHub
5. Create new issue with reproduction steps

---

Happy coding! 🚀
