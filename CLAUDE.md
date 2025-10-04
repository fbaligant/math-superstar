# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview
Math Superstar is an interactive web-based addition and subtraction game for children aged 8 years old. Built with React, it features configurable difficulty, multilingual voice support, and engaging animations.

## Development Commands

### Essential Commands
- `npm start` - Start development server (http://localhost:3000)
- `npm run build` - Create production build in `/build` directory
- `npm test` - Run test suite (currently uses Create React App defaults)

### Common Development Tasks
- **Hot Reload**: Development server automatically reloads on file changes
- **Production Build**: Creates optimized bundle for deployment
- **Testing**: No custom tests currently implemented beyond CRA defaults

## Architecture Overview

### Single-Page Application Structure
This is a React single-page application with three main screens managed by `gameState`:
- `'config'` - Configuration/setup screen
- `'playing'` - Active gameplay screen
- `'finished'` - Results and statistics screen

### Core State Management
All game state is managed in the main `App` component using React hooks:

```javascript
const [config, setConfig] = useState({...})      // Game configuration
const [currentProblem, setCurrentProblem] = useState({...}) // Current math problem
const [stats, setStats] = useState({...})        // Session statistics
const [timeLeft, setTimeLeft] = useState(...)    // Timer countdown
const [displayTime, setDisplayTime] = useState(...) // UI timer display
```

### Key Architectural Patterns

#### Timer Management
- **Dual Timer System**: Internal `timeLeft` (updates every second) vs `displayTime` (updates every 30 seconds)
- **Timer Cleanup**: Uses `useRef` and proper cleanup in `useEffect` to prevent memory leaks
- **Voice Integration**: Timer updates trigger voice announcements

#### Problem Generation Logic
- **Operation Selection**: Random choice between addition/subtraction based on `subtractionPercentage`
- **Subtraction Constraints**: Ensures `b < 10` and `a >= b` for positive results
- **Range Validation**: Numbers generated within user-configured min/max ranges

#### Voice Synthesis Integration
- **Multilingual Support**: Message templates for French, English, Italian
- **Browser Compatibility**: Graceful degradation when Web Speech API unavailable
- **Voice Selection**: Automatically finds compatible voices for selected language

### Component Structure

#### Main Components
- `App` - Main game logic and state management
- `ConfettiAnimation` - Celebration animation component
- `EmojiReaction` - Feedback emoji display component

#### Styling Architecture
- **Single CSS File**: All styles in `App.css` with logical section organization
- **Responsive Design**: Mobile-first approach with media queries
- **CSS Custom Properties**: Uses CSS variables for consistent theming
- **Animation Classes**: Keyframe animations for confetti and emoji reactions

## Critical Business Logic

### Problem Generation Rules
```javascript
// Subtraction: b < 10, a >= b (positive results)
// Addition: within configured ranges
// Operation selection based on subtractionPercentage
```

### Session End Conditions
Game ends when EITHER condition is met:
1. Target number of problems completed
2. Time limit reached

### Voice Announcement Timing
- Every 30 seconds during gameplay
- Every 10 seconds in final 30 seconds
- Game start/end events

### Data Persistence
- **No Backend**: All data exists only in browser session
- **Session Reset**: All data cleared when returning to config screen
- **No Local Storage**: Fresh start each time

## Configuration State Structure

```javascript
{
  minA: 0,                    // First number minimum
  maxA: 10,                   // First number maximum
  minB: 0,                    // Second number minimum
  maxB: 10,                   // Second number maximum
  duration: 240,              // Session time limit (seconds)
  targetProblems: 40,         // Number of problems to complete
  subtractionPercentage: 25,  // Percentage of subtraction problems
  voiceEnabled: false,        // Voice announcements toggle
  voiceLanguage: 'fr-FR',     // Language code for voice
  voiceVolume: 0.8           // Voice volume (0-1)
}
```

## Technology Stack
- **Framework**: React 18 with hooks
- **Build Tool**: Create React App (react-scripts 5.0.1)
- **Styling**: Pure CSS3 with flexbox/grid
- **Browser APIs**: Web Speech API for voice synthesis
- **No External Libraries**: Minimal dependencies for simplicity

## Development Notes

### State Management Patterns
- Single source of truth in main App component
- No external state management (Redux, Context) needed due to simple scope
- Props passed down to child components as needed

### Performance Considerations
- Timer functions optimized to prevent unnecessary re-renders
- Voice synthesis properly cleaned up to prevent memory leaks
- Confetti animation uses CSS transforms for performance

### Browser Compatibility
- Targets modern browsers with ES6+ support
- Web Speech API gracefully degrades when unavailable
- Responsive design works on mobile and desktop

### Future Development Considerations
- Component structure ready for easy feature additions
- Configuration system easily extensible for new options
- Voice system architecture supports additional languages
- Statistics tracking ready for enhanced reporting features