import React, { useState, useEffect, useRef } from 'react';
import './App.css';

const generateConfetti = () => {
  const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24', '#f0932b', '#eb4d4b', '#6c5ce7'];
  const confetti = [];

  for (let i = 0; i < 100; i++) {
    confetti.push({
      id: i,
      color: colors[Math.floor(Math.random() * colors.length)],
      x: Math.random() * 100,
      delay: Math.random() * 3
    });
  }
  return confetti;
};

const ConfettiAnimation = ({ show }) => {
  const [confetti] = useState(generateConfetti);

  if (!show) return null;

  return (
    <div className="confetti-container">
      {confetti.map(piece => (
        <div
          key={piece.id}
          className="confetti-piece"
          style={{
            backgroundColor: piece.color,
            left: `${piece.x}%`,
            animationDelay: `${piece.delay}s`
          }}
        />
      ))}
    </div>
  );
};

const EmojiReaction = ({ emoji, show }) => {
  if (!show) return null;

  return (
    <div className="emoji-reaction">
      {emoji}
    </div>
  );
};

function App() {
  const [gameState, setGameState] = useState('config'); // 'config', 'playing', 'finished'
  const [config, setConfig] = useState({
    minA: 0,
    maxA: 10,
    minB: 0,
    maxB: 10,
    duration: 240,
    targetProblems: 40,
    subtractionPercentage: 25,
    voiceEnabled: false,
    voiceLanguage: 'fr-FR',
    voiceVolume: 0.8
  });

  const [currentProblem, setCurrentProblem] = useState({ a: 0, b: 0, operation: '+' });
  const [userAnswer, setUserAnswer] = useState('');
  const [timeLeft, setTimeLeft] = useState(config.duration);
  const [displayTime, setDisplayTime] = useState(config.duration);
  const [stats, setStats] = useState({
    totalProblems: 0,
    correctAnswers: 0,
    problems: []
  });

  const [showReaction, setShowReaction] = useState(false);
  const [reactionEmoji, setReactionEmoji] = useState('');
  const [showConfetti, setShowConfetti] = useState(false);

  const timerRef = useRef(null);
  const inputRef = useRef(null);
  const speechRef = useRef(null);

  // Voice message templates
  const voiceMessages = {
    'fr-FR': {
      start: 'Commençons!',
      timeLeft: (minutes, seconds) => {
        if (minutes > 0 && seconds === 0) {
          return `${minutes} minute${minutes > 1 ? 's' : ''} restante${minutes > 1 ? 's' : ''}!`;
        } else if (minutes > 0) {
          return `${minutes} minute${minutes > 1 ? 's' : ''} et ${seconds} secondes restantes!`;
        } else {
          return `${seconds} seconde${seconds > 1 ? 's' : ''} restante${seconds > 1 ? 's' : ''}!`;
        }
      },
      timeUp: 'C\'est fini!',
      correct: 'Bravo!',
      incorrect: 'Essaie encore!',
      completed: 'Fantastique! Tu as terminé!'
    },
    'en-US': {
      start: 'Let\'s start!',
      timeLeft: (minutes, seconds) => {
        if (minutes > 0 && seconds === 0) {
          return `${minutes} minute${minutes > 1 ? 's' : ''} left!`;
        } else if (minutes > 0) {
          return `${minutes} minute${minutes > 1 ? 's' : ''} and ${seconds} seconds left!`;
        } else {
          return `${seconds} second${seconds > 1 ? 's' : ''} left!`;
        }
      },
      timeUp: 'Time\'s up!',
      correct: 'Great job!',
      incorrect: 'Try again!',
      completed: 'Awesome! You completed all problems!'
    },
    'it-IT': {
      start: 'Iniziamo!',
      timeLeft: (minutes, seconds) => {
        if (minutes > 0 && seconds === 0) {
          return `${minutes} minut${minutes > 1 ? 'i' : 'o'} rimast${minutes > 1 ? 'i' : 'o'}!`;
        } else if (minutes > 0) {
          return `${minutes} minut${minutes > 1 ? 'i' : 'o'} e ${seconds} secondi rimasti!`;
        } else {
          return `${seconds} second${seconds > 1 ? 'i' : 'o'} rimast${seconds > 1 ? 'i' : 'o'}!`;
        }
      },
      timeUp: 'Tempo scaduto!',
      correct: 'Fantastico!',
      incorrect: 'Riprova!',
      completed: 'Eccellente! Hai completato tutti i problemi!'
    }
  };

  // Voice synthesis function
  const speak = (text, immediate = false) => {
    if (!config.voiceEnabled || !('speechSynthesis' in window)) return;

    // Cancel previous speech if immediate
    if (immediate && speechSynthesis.speaking) {
      speechSynthesis.cancel();
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.volume = config.voiceVolume;
    utterance.rate = 0.9;

    // Try to find a voice for the selected language
    const voices = speechSynthesis.getVoices();
    const selectedVoice = voices.find(voice => voice.lang.startsWith(config.voiceLanguage.split('-')[0]));
    if (selectedVoice) {
      utterance.voice = selectedVoice;
      utterance.lang = config.voiceLanguage;
    }

    speechSynthesis.speak(utterance);
  };

  const generateProblem = () => {
    const isSubtraction = Math.random() * 100 < config.subtractionPercentage;

    if (isSubtraction) {
      // For subtraction: a - b = c, where b is single digit (<10) and a >= b
      const b = Math.floor(Math.random() * Math.min(10, config.maxB - config.minB + 1)) + config.minB;
      const minA = Math.max(config.minA, b); // Ensure a >= b for positive results
      const a = Math.floor(Math.random() * (config.maxA - minA + 1)) + minA;
      setCurrentProblem({ a, b, operation: '-' });
    } else {
      // For addition: a + b = c
      const a = Math.floor(Math.random() * (config.maxA - config.minA + 1)) + config.minA;
      const b = Math.floor(Math.random() * (config.maxB - config.minB + 1)) + config.minB;
      setCurrentProblem({ a, b, operation: '+' });
    }
  };

  const startGame = () => {
    setGameState('playing');
    setTimeLeft(config.duration);
    setDisplayTime(config.duration);
    setStats({ totalProblems: 0, correctAnswers: 0, problems: [] });
    generateProblem();

    // Voice announcement for game start
    if (config.voiceEnabled) {
      const messages = voiceMessages[config.voiceLanguage] || voiceMessages['fr-FR'];
      setTimeout(() => speak(messages.start), 500);
    }

    timerRef.current = setInterval(() => {
      setTimeLeft(prev => {
        const newTime = prev - 1;

        // Update display time only every 30 seconds
        if (newTime % 30 === 0 || newTime <= 30) {
          setDisplayTime(newTime);

          // Voice announcement every 30 seconds
          if (config.voiceEnabled && (newTime % 30 === 0 || (newTime <= 30 && newTime % 10 === 0))) {
            const minutes = Math.floor(newTime / 60);
            const seconds = newTime % 60;
            const messages = voiceMessages[config.voiceLanguage] || voiceMessages['fr-FR'];
            speak(messages.timeLeft(minutes, seconds));
          }
        }

        if (newTime <= 0) {
          endGame();
          return 0;
        }
        return newTime;
      });
    }, 1000);
  };

  const endGame = (completedAllProblems = false) => {
    clearInterval(timerRef.current);
    setGameState('finished');

    // Voice announcement for game end
    if (config.voiceEnabled) {
      const messages = voiceMessages[config.voiceLanguage] || voiceMessages['fr-FR'];
      const message = completedAllProblems ? messages.completed : messages.timeUp;
      setTimeout(() => speak(message, true), 500);
    }

    if (stats.correctAnswers > 0) {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 3000);
    }
  };

  const handleSubmitAnswer = () => {
    if (userAnswer === '') return;

    const correctAnswer = currentProblem.operation === '+'
      ? currentProblem.a + currentProblem.b
      : currentProblem.a - currentProblem.b;
    const isCorrect = parseInt(userAnswer) === correctAnswer;

    const newProblem = {
      a: currentProblem.a,
      b: currentProblem.b,
      operation: currentProblem.operation,
      userAnswer: parseInt(userAnswer),
      correctAnswer,
      isCorrect
    };

    const newStats = {
      totalProblems: stats.totalProblems + 1,
      correctAnswers: stats.correctAnswers + (isCorrect ? 1 : 0),
      problems: [...stats.problems, newProblem]
    };

    setStats(newStats);

    // Check if target number of problems reached
    if (newStats.totalProblems >= config.targetProblems) {
      endGame(true);
      return;
    }

    // Variety for correct answers
    const correctEmojis = ['🎉', '⭐', '👏', '🌟', '✨', '🎊', '💫'];
    // Less happy options for wrong answers
    const incorrectEmojis = ['😔', '😬', '🤔', '😕'];

    setReactionEmoji(isCorrect
      ? correctEmojis[Math.floor(Math.random() * correctEmojis.length)]
      : incorrectEmojis[Math.floor(Math.random() * incorrectEmojis.length)]
    );
    setShowReaction(true);
    setTimeout(() => setShowReaction(false), 1000);

    setUserAnswer('');
    generateProblem();

    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSubmitAnswer();
    }
  };

  const resetGame = () => {
    setGameState('config');
    setShowConfetti(false);
    clearInterval(timerRef.current);
    setUserAnswer('');
  };

  useEffect(() => {
    if (gameState === 'playing' && inputRef.current) {
      inputRef.current.focus();
    }
  }, [gameState, currentProblem]);

  useEffect(() => {
    // Load available voices for speech synthesis
    if ('speechSynthesis' in window) {
      const loadVoices = () => {
        speechSynthesis.getVoices();
      };

      if (speechSynthesis.onvoiceschanged !== undefined) {
        speechSynthesis.onvoiceschanged = loadVoices;
      }
      loadVoices();
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, []);

  const progressPercentage = (stats.totalProblems / config.targetProblems) * 100;
  const accuracy = stats.totalProblems > 0 ? Math.round((stats.correctAnswers / stats.totalProblems) * 100) : 0;

  if (gameState === 'config') {
    return (
      <div className="app">
        <div className="config-screen">
          <h1>Math Superstar ⭐</h1>
          <p>Configure your addition practice session</p>

          <div className="config-group">
            <h3>First Number Range</h3>
            <div className="range-inputs">
              <label>
                Min:
                <input
                  type="number"
                  value={config.minA}
                  onChange={(e) => setConfig(prev => ({ ...prev, minA: parseInt(e.target.value) || 0 }))}
                  min="0"
                  max="100"
                />
              </label>
              <label>
                Max:
                <input
                  type="number"
                  value={config.maxA}
                  onChange={(e) => setConfig(prev => ({ ...prev, maxA: parseInt(e.target.value) || 0 }))}
                  min="0"
                  max="100"
                />
              </label>
            </div>
          </div>

          <div className="config-group">
            <h3>Second Number Range</h3>
            <div className="range-inputs">
              <label>
                Min:
                <input
                  type="number"
                  value={config.minB}
                  onChange={(e) => setConfig(prev => ({ ...prev, minB: parseInt(e.target.value) || 0 }))}
                  min="0"
                  max="100"
                />
              </label>
              <label>
                Max:
                <input
                  type="number"
                  value={config.maxB}
                  onChange={(e) => setConfig(prev => ({ ...prev, maxB: parseInt(e.target.value) || 0 }))}
                  min="0"
                  max="100"
                />
              </label>
            </div>
          </div>

          <div className="config-group">
            <h3>Operation Settings</h3>
            <label>
              Subtraction Percentage:
              <input
                type="number"
                value={config.subtractionPercentage}
                onChange={(e) => setConfig(prev => ({ ...prev, subtractionPercentage: parseInt(e.target.value) || 25 }))}
                min="0"
                max="100"
              />
              <span className="percentage-label">%</span>
            </label>
          </div>

          <div className="config-group">
            <h3>Voice Settings</h3>
            <div className="voice-controls">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={config.voiceEnabled}
                  onChange={(e) => setConfig(prev => ({ ...prev, voiceEnabled: e.target.checked }))}
                />
                Enable voice announcements
              </label>

              {config.voiceEnabled && (
                <>
                  <label>
                    Language:
                    <select
                      value={config.voiceLanguage}
                      onChange={(e) => setConfig(prev => ({ ...prev, voiceLanguage: e.target.value }))}
                    >
                      <option value="fr-FR">Français</option>
                      <option value="en-US">English</option>
                      <option value="it-IT">Italiano</option>
                    </select>
                  </label>

                  <label>
                    Volume:
                    <input
                      type="range"
                      min="0"
                      max="1"
                      step="0.1"
                      value={config.voiceVolume}
                      onChange={(e) => setConfig(prev => ({ ...prev, voiceVolume: parseFloat(e.target.value) }))}
                      className="volume-slider"
                    />
                    <span className="volume-display">{Math.round(config.voiceVolume * 100)}%</span>
                  </label>
                </>
              )}
            </div>
          </div>

          <div className="config-group">
            <h3>Session Settings</h3>
            <div className="range-inputs">
              <label>
                Target Problems:
                <input
                  type="number"
                  value={config.targetProblems}
                  onChange={(e) => setConfig(prev => ({ ...prev, targetProblems: parseInt(e.target.value) || 40 }))}
                  min="5"
                  max="100"
                />
              </label>
              <label>
                Max Time (seconds):
                <input
                  type="number"
                  value={config.duration}
                  onChange={(e) => setConfig(prev => ({ ...prev, duration: parseInt(e.target.value) || 240 }))}
                  min="60"
                  max="600"
                />
              </label>
            </div>
          </div>

          <button className="start-button" onClick={startGame}>
            Start Game! 🚀
          </button>
        </div>
      </div>
    );
  }

  if (gameState === 'playing') {
    return (
      <div className="app">
        <ConfettiAnimation show={showConfetti} />
        <EmojiReaction emoji={reactionEmoji} show={showReaction} />

        <div className="game-screen">
          <div className="timer-section">
            <div className="time-display">
              Time: {Math.floor(displayTime / 60)}:{(displayTime % 60).toString().padStart(2, '0')}
            </div>
            <div className="progress-bar-label">
              Progress: {stats.totalProblems} / {config.targetProblems} problems
            </div>
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${progressPercentage}%` }}
              ></div>
            </div>
          </div>

          <div className="stats-display">
            <span>Problems: {stats.totalProblems}/{config.targetProblems}</span>
            <span>Correct: {stats.correctAnswers}</span>
            <span>Accuracy: {accuracy}%</span>
          </div>

          <div className="problem-section">
            <div className="equation">
              <span className="number">{currentProblem.a}</span>
              <span className="operator">{currentProblem.operation}</span>
              <span className="number">{currentProblem.b}</span>
              <span className="equals">=</span>
              <input
                ref={inputRef}
                type="number"
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                onKeyPress={handleKeyPress}
                className="answer-input"
                placeholder="?"
              />
            </div>

            <button
              className="submit-button"
              onClick={handleSubmitAnswer}
              disabled={userAnswer === ''}
            >
              Check Answer ✓
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (gameState === 'finished') {
    return (
      <div className="app">
        <ConfettiAnimation show={showConfetti} />

        <div className="results-screen">
          <h1>Great Job! 🎊</h1>

          <div className="final-stats">
            <div className="stat-card">
              <div className="stat-number">{stats.totalProblems}</div>
              <div className="stat-label">Problems Attempted</div>
            </div>

            <div className="stat-card">
              <div className="stat-number">{stats.correctAnswers}</div>
              <div className="stat-label">Correct Answers</div>
            </div>

            <div className="stat-card">
              <div className="stat-number">{accuracy}%</div>
              <div className="stat-label">Accuracy</div>
            </div>
          </div>

          <div className="performance-message">
            {accuracy >= 90 && "Outstanding! You're an addition superstar! ⭐"}
            {accuracy >= 70 && accuracy < 90 && "Great work! Keep practicing! 👍"}
            {accuracy >= 50 && accuracy < 70 && "Good effort! You're getting better! 💪"}
            {accuracy < 50 && "Nice try! Practice makes perfect! 🌟"}
          </div>

          {stats.problems.filter(p => !p.isCorrect).length > 0 && (
            <div className="wrong-problems-section">
              <h3>Problems to Practice Together:</h3>
              <div className="wrong-problems-list">
                {stats.problems
                  .filter(problem => !problem.isCorrect)
                  .map((problem, index) => (
                    <div key={index} className="wrong-problem">
                      {problem.a} {problem.operation} {problem.b} = ?
                      <span className="wrong-answer">(answered: {problem.userAnswer})</span>
                    </div>
                  ))
                }
              </div>
            </div>
          )}

          <button className="restart-button" onClick={resetGame}>
            Play Again 🔄
          </button>
        </div>
      </div>
    );
  }
}

export default App;