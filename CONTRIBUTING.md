# Contributing to Ping Pong Duel

First off, thanks for taking the time to contribute! 🎉

The following is a set of guidelines for contributing to Ping Pong Duel. These are mostly guidelines, not rules. Use your best judgment, and feel free to propose changes to this document in a pull request.

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [How Can I Contribute?](#how-can-i-contribute)
- [Development Process](#development-process)
- [Style Guidelines](#style-guidelines)
- [Commit Guidelines](#commit-guidelines)

## Code of Conduct

This project and everyone participating in it is governed by basic principles of respect and professionalism. By participating, you are expected to uphold this standard.

## How Can I Contribute?

### Reporting Bugs

Before creating bug reports, please check existing issues. When you create a bug report, include as many details as possible:

- **Use a clear and descriptive title**
- **Describe the exact steps to reproduce the problem**
- **Provide specific examples** (code snippets, screenshots)
- **Describe the behavior you observed** and what you expected
- **Include your environment details** (OS, browser, Node version)

### Suggesting Enhancements

Enhancement suggestions are tracked as GitHub issues. When creating an enhancement suggestion:

- **Use a clear and descriptive title**
- **Provide a detailed description** of the proposed feature
- **Explain why this enhancement would be useful**
- **List any alternatives you've considered**

### Pull Requests

1. Fork the repo and create your branch from `main`
2. Follow the [development process](#development-process)
3. Ensure your code follows the [style guidelines](#style-guidelines)
4. Make sure your code builds successfully
5. Update documentation if needed
6. Write a clear pull request description

## Development Process

### Setup

1. **Fork and clone the repository**

   ```bash
   git clone https://github.com/your-username/pingpong.git
   cd pingpong
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Create a feature branch**
   ```bash
   git checkout -b feature/my-new-feature
   ```

### Development

4. **Start the development server**

   ```bash
   npm run dev
   ```

5. **Make your changes**

   - Write clean, readable code
   - Follow existing patterns in the codebase
   - Add PropTypes to new components
   - Update documentation as needed

6. **Test your changes**
   - Test in the browser
   - Check console for errors/warnings
   - Run lint: `npm run lint`
   - Build: `npm run build`

### Submission

7. **Commit your changes**

   ```bash
   git add .
   git commit -m "Add: brief description of changes"
   ```

8. **Push to your fork**

   ```bash
   git push origin feature/my-new-feature
   ```

9. **Open a Pull Request**
   - Provide a clear title and description
   - Reference any related issues
   - Include screenshots if UI changes

## Style Guidelines

### JavaScript/React

- **Use ES6+ features** (arrow functions, destructuring, etc.)
- **Functional components** with hooks
- **PropTypes** for all components
- **JSDoc comments** for functions and components
- **Single quotes** for strings
- **Semicolons** at end of statements
- **2-space indentation**

### File Organization

```jsx
// 1. Imports - React first, then third-party, then local
import { useState, useEffect } from "react";
import PropTypes from "prop-types";
import { MyComponent } from "./components";

// 2. Component definition with JSDoc
/**
 * Description of component
 */
function MyComponent({ prop1, prop2 }) {
  // 3. Hooks
  const [state, setState] = useState(null);

  // 4. Event handlers
  const handleClick = () => {
    // ...
  };

  // 5. Return JSX
  return <div>...</div>;
}

// 6. PropTypes
MyComponent.propTypes = {
  prop1: PropTypes.string.isRequired,
  prop2: PropTypes.number,
};

// 7. Export
export default MyComponent;
```

### Naming Conventions

- **Components**: PascalCase (`GameArena`, `ModeSelector`)
- **Files**: Match component names (`GameArena.jsx`)
- **Functions/Variables**: camelCase (`handleMouseMove`, `ballPosition`)
- **Constants**: SCREAMING_SNAKE_CASE (`BOARD_WIDTH`, `PADDLE_SPEED`)
- **CSS Classes**: kebab-case (`game-arena`, `mode-switch`)

### Component Best Practices

✅ **Do:**

```jsx
// Small, focused components
function Ball({ x, y }) {
  return (
    <div className="ball" style={{ transform: `translate(${x}px, ${y}px)` }} />
  );
}

// PropTypes validation
Ball.propTypes = {
  x: PropTypes.number.isRequired,
  y: PropTypes.number.isRequired,
};
```

❌ **Don't:**

```jsx
// Large monolithic components
function Game() {
  // 500 lines of mixed concerns
}

// Missing PropTypes
function Ball({ x, y }) {
  return <div className="ball" />;
}
```

### Custom Hooks Best Practices

✅ **Do:**

```jsx
// Pure logic, no UI
function useKeyboardControls() {
  const keyStateRef = useRef({});

  useEffect(() => {
    // Setup and cleanup
    return () => {
      /* cleanup */
    };
  }, []);

  return keyStateRef;
}
```

❌ **Don't:**

```jsx
// Mixed concerns
function useGameStuff() {
  // Too many responsibilities
  return { key1, key2, key3, key4, key5 };
}
```

## Commit Guidelines

### Commit Message Format

```
<type>: <subject>

<body>

<footer>
```

### Type

- **Add**: New feature
- **Fix**: Bug fix
- **Update**: Modify existing feature
- **Refactor**: Code restructuring without changing functionality
- **Docs**: Documentation only changes
- **Style**: CSS/formatting changes
- **Test**: Adding or updating tests
- **Chore**: Maintenance tasks (dependencies, build, etc.)

### Examples

```bash
# Good commits
Add: power-up collection system
Fix: ball collision detection on corners
Update: increase bot difficulty
Refactor: extract paddle logic into custom hook
Docs: add architecture diagram
Style: update neon glow effects

# Bad commits
updated stuff
fix bug
changes
```

### Subject

- Use imperative mood ("Add" not "Added" or "Adds")
- Don't capitalize first letter
- No period at the end
- Limit to 50 characters

### Body (optional)

- Explain what and why, not how
- Wrap at 72 characters

### Footer (optional)

- Reference issues: `Fixes #123` or `Closes #456`

## Areas for Contribution

### Good First Issues

- Add sound effects
- Implement winning screen
- Add particle effects
- Improve bot AI
- Add keyboard shortcuts
- Enhance mobile support

### Feature Ideas

- **Game Modes**: Time attack, survival, tournament
- **Power-ups**: Speed boost, paddle size, ball split
- **Customization**: Theme picker, difficulty settings
- **Analytics**: Track win/loss statistics
- **Multiplayer**: Online play with WebRTC
- **Accessibility**: Keyboard-only mode, high contrast theme

### Code Quality

- Add unit tests
- Add integration tests
- Improve TypeScript types
- Performance optimization
- Accessibility improvements

## Questions?

- Check [ARCHITECTURE.md](./ARCHITECTURE.md) for code structure
- Review [BEST_PRACTICES.md](./BEST_PRACTICES.md) for patterns
- See [DEVELOPER_GUIDE.md](./DEVELOPER_GUIDE.md) for setup help
- Open a discussion issue for questions

## Recognition

Contributors will be added to the project's contributor list. Thank you for helping make this project better!

---

**Thank you for contributing!** 🙏
