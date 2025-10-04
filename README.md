# Math Superstar ⭐

An interactive web-based addition and subtraction game designed for children aged 8 years old. Practice mental math skills with configurable difficulty, multilingual voice support, and fun animations!

## 🎯 Features

### Core Gameplay
- **Mixed Operations**: Configurable addition and subtraction problems
- **Customizable Difficulty**: Adjustable number ranges (0-100)
- **Session Control**: Set target problems (5-100) and time limits (1-10 minutes)
- **Smart Subtraction**: Ensures positive results with single-digit second numbers

### Interactive Feedback
- **Emoji Reactions**: Varied celebration emojis for correct answers
- **Progress Tracking**: Visual progress bar and live statistics
- **Confetti Animation**: Celebration for successful session completion
- **Wrong Problems Review**: List of incorrect calculations for parent review (without answers)

### Multilingual Voice Support 🔊
- **Languages**: French (default), English, Italian
- **Voice Announcements**: Time updates every 30 seconds, game events
- **Configurable**: Enable/disable, volume control, language selection
- **Browser Compatible**: Graceful fallback if speech synthesis unavailable

### User Experience
- **Kid-Friendly Design**: Large text, bright colors, minimal distractions
- **Timer Display**: Updates every 30 seconds to maintain focus on problems
- **Responsive**: Works on desktop, tablet, and mobile devices
- **No Backend Required**: Runs entirely in the browser

## 🚀 Quick Start

### Prerequisites
- Node.js (version 14 or higher)
- npm (comes with Node.js)
- Modern web browser (Chrome, Firefox, Safari, Edge)

### Installation

1. **Clone or download the project**
   ```bash
   cd math-superstar
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   - Navigate to: http://localhost:3000
   - The game will automatically open

## 🎮 How to Play

### 1. Configuration
- **Number Ranges**: Set min/max values for first and second numbers
- **Operations**: Choose percentage of subtraction problems (0-100%)
- **Session**: Set target problems and maximum time
- **Voice**: Enable multilingual announcements (optional)

### 2. Gameplay
- **Solve Problems**: Type answers in the input field
- **Submit**: Press Enter or click "Check Answer"
- **Track Progress**: Watch the progress bar and statistics
- **Stay Focused**: Timer updates every 30 seconds

### 3. Results
- **View Statistics**: Problems attempted, correct answers, accuracy
- **Review Mistakes**: See wrong calculations without answers
- **Celebrate**: Enjoy confetti animation for successful completion
- **Play Again**: Return to configuration for a new session

## ⚙️ Default Configuration

```javascript
{
  minA: 0,           // First number minimum
  maxA: 10,          // First number maximum
  minB: 0,           // Second number minimum
  maxB: 10,          // Second number maximum
  duration: 240,     // Session time limit (4 minutes)
  targetProblems: 40,        // Number of problems to complete
  subtractionPercentage: 25, // 25% subtraction, 75% addition
  voiceEnabled: false,       // Voice announcements disabled
  voiceLanguage: 'fr-FR',    // French language default
  voiceVolume: 0.8          // 80% volume
}
```

## 🌍 Supported Languages

### Voice Announcements
- **Français (French)**: "Commençons!", "3 minutes restantes!", "Bravo!"
- **English**: "Let's start!", "3 minutes left!", "Great job!"
- **Italiano (Italian)**: "Iniziamo!", "3 minuti rimasti!", "Fantastico!"

## 🛠️ Development

### Available Scripts
- `npm start` - Start development server (http://localhost:3000)
- `npm run build` - Create production build
- `npm test` - Run test suite
- `npm run eject` - Eject from Create React App (irreversible)

### Project Structure
```
math-superstar/
├── public/
│   └── index.html          # HTML template
├── src/
│   ├── App.js             # Main game logic
│   ├── App.css            # Game styling
│   └── index.js           # React entry point
├── package.json           # Dependencies and scripts
├── README.md             # This file
└── CLAUDE.md            # Detailed business rules
```

### Technology Stack
- **React 18**: User interface framework
- **CSS3**: Styling and animations
- **Web Speech API**: Voice synthesis
- **Create React App**: Build tooling

## 🎯 Educational Goals

### Skills Development
- **Mental Math**: Quick addition and subtraction practice
- **Pattern Recognition**: Mixed operation exposure
- **Time Management**: Working within time constraints
- **Self-Assessment**: Understanding accuracy and improvement areas

### Motivation Features
- **Immediate Feedback**: Instant response to answers
- **Progress Visualization**: Clear completion tracking
- **Achievement Recognition**: Celebrations and encouraging messages
- **Customizable Challenge**: Difficulty adapts to child's level

## 🌟 Tips for Parents

### Getting Started
1. **Test Voice Settings**: Enable voice announcements in child's preferred language
2. **Adjust Difficulty**: Start with smaller number ranges (0-5) for beginners
3. **Set Realistic Goals**: Begin with fewer problems (20-30) and shorter sessions
4. **Review Together**: Use the wrong problems list to practice challenging calculations

### Best Practices
- **Encourage Effort**: Focus on improvement rather than perfect scores
- **Regular Practice**: Short, frequent sessions work better than long ones
- **Celebrate Progress**: Acknowledge improvements in speed and accuracy
- **Stay Positive**: Use mistakes as learning opportunities

## 🔧 Browser Compatibility

### Fully Supported
- Chrome 60+
- Firefox 62+
- Safari 14+
- Edge 79+

### Voice Synthesis
- Requires modern browser with Web Speech API support
- Gracefully degrades to silent mode if unavailable
- Some browsers may require user interaction before speech works

## 📝 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit issues or pull requests.

### Future Enhancement Ideas
- Multiplication and division operations
- User accounts and progress tracking
- Additional languages and voices
- Difficulty progression system
- Sound effects and themes
- Accessibility improvements

---

**Math Superstar** - Making math practice fun, one problem at a time! ⭐🧮