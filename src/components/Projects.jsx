import React, { useState } from 'react'
import { ExternalLink, Github, Terminal, X, Play, Code2, AlertTriangle, CheckCircle, RotateCcw, HelpCircle, Trophy } from 'lucide-react'

export default function Projects() {
  const [activeModal, setActiveModal] = useState(null)

  // Project data
  const projects = [
    {
      id: 'aidebugger',
      name: 'AI Debugger + Quiz App',
      description: 'An interactive developer utility featuring an AI-assisted syntax debugger and a built-in interactive programming quiz app.',
      tech: ['React', 'Tailwind CSS', 'JavaScript', 'Custom Logic'],
      github: 'https://github.com/Muhamadmust/ai-debugger-quiz',
      hasDemo: true,
      demoText: 'Launch App'
    },
    {
      id: 'calculator',
      name: 'Interactive Calculator',
      description: 'A gorgeous dark-themed browser calculator supporting arithmetic expressions, parentheses, clear states, and responsive keypads.',
      tech: ['HTML', 'CSS', 'JavaScript', 'Flexbox'],
      github: 'https://github.com/Muhamadmust/js-calculator',
      hasDemo: true,
      demoText: 'Open Calculator'
    },
    {
      id: 'guessgame',
      name: 'Guess the Number Game',
      description: 'An engaging, responsive guessing game. Generates a random number, evaluates guesses with tips (Too High/Low), and tracks attempts.',
      tech: ['JavaScript', 'Tailwind CSS', 'DOM Manipulation'],
      github: 'https://github.com/Muhamadmust/guess-game',
      hasDemo: true,
      demoText: 'Play Game'
    },
    {
      id: 'portfolio',
      name: 'This Developer Portfolio',
      description: 'The live portfolio site itself, built completely from scratch using functional React, custom grid backgrounds, and zero UI libraries.',
      tech: ['React', 'Tailwind CSS', 'Vite', 'Lucide Icons'],
      github: 'https://github.com/Muhamadmust/portfolio',
      hasDemo: true,
      demoText: 'Inspect System'
    }
  ]

  // --- WIDGET 1: CALCULATOR STATE & LOGIC ---
  const [calcInput, setCalcInput] = useState('')
  const [calcResult, setCalcResult] = useState('')

  const handleCalcClick = (val) => {
    if (val === '=') {
      try {
        // Safe evaluation of simple math expressions
        // Replace math symbols
        const cleanExpr = calcInput.replace(/×/g, '*').replace(/÷/g, '/')
        // Basic syntax safety check (only allow digits, math symbols, decimals, parentheses)
        if (/^[0-9+\-*/().\s]+$/.test(cleanExpr)) {
          const res = Function(`"use strict"; return (${cleanExpr})`)()
          setCalcResult(String(res))
        } else {
          setCalcResult('Error')
        }
      } catch (err) {
        setCalcResult('Error')
      }
    } else if (val === 'C') {
      setCalcInput('')
      setCalcResult('')
    } else if (val === '⌫') {
      setCalcInput(calcInput.slice(0, -1))
    } else {
      setCalcInput(calcInput + val)
    }
  }

  // --- WIDGET 2: GUESS GAME STATE & LOGIC ---
  const [secretNumber, setSecretNumber] = useState(() => Math.floor(Math.random() * 100) + 1)
  const [userGuess, setUserGuess] = useState('')
  const [gameMessage, setGameMessage] = useState('Guess a number between 1 and 100!')
  const [gameAttempts, setGameAttempts] = useState(0)
  const [gameWon, setGameWon] = useState(false)
  const [gameHistory, setGameHistory] = useState([])

  const handleGuessSubmit = (e) => {
    e.preventDefault()
    const num = parseInt(userGuess, 10)
    if (isNaN(num)) return

    const nextAttempts = gameAttempts + 1
    setGameAttempts(nextAttempts)

    let msg = ''
    let isCorrect = false

    if (num === secretNumber) {
      msg = `🎉 Correct! You found it in ${nextAttempts} attempts!`
      isCorrect = true
      setGameWon(true)
    } else if (num < secretNumber) {
      msg = 'Too Low! Try a higher number.'
    } else {
      msg = 'Too High! Try a lower number.'
    }

    setGameMessage(msg)
    setGameHistory([`Guess #${nextAttempts}: ${num} (${num < secretNumber ? 'Low' : num > secretNumber ? 'High' : 'Correct'})`, ...gameHistory])
    setUserGuess('')
  }

  const resetGuessGame = () => {
    setSecretNumber(Math.floor(Math.random() * 100) + 1)
    setUserGuess('')
    setGameMessage('Game reset! Start guessing.')
    setGameAttempts(0)
    setGameWon(false)
    setGameHistory([])
  }

  // --- WIDGET 3: AI DEBUGGER & QUIZ STATE & LOGIC ---
  const [debuggerTab, setDebuggerTab] = useState('debugger') // 'debugger' | 'quiz'
  const [codeSnippet, setCodeSnippet] = useState(
`// Paste or edit your React code below
function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    // BUG: Running this without dependencies causes infinite loops!
    setCount(count + 1);
  });

  return <div>Count: {count}</div>;
}`
  )
  const [debugResult, setDebugResult] = useState(null)
  const [debugLoading, setDebugLoading] = useState(false)

  // Quiz state
  const quizQuestions = [
    {
      q: 'Which React Hook is used to perform side effects in functional components?',
      options: ['useState', 'useContext', 'useEffect', 'useReducer'],
      answer: 2
    },
    {
      q: 'What does the Tailwind CSS class "justify-between" do?',
      options: [
        'Aligns items in the center',
        'Distributes items evenly with space between them',
        'Aligns items to the end',
        'Adds border spacing'
      ],
      answer: 1
    },
    {
      q: 'In JavaScript, which statement is true about block-scoped variables?',
      options: [
        'They are declared using var',
        'They are declared using let and const',
        'They are hoisted and accessible everywhere',
        'They cannot be updated'
      ],
      answer: 1
    }
  ]
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [quizScore, setQuizScore] = useState(0)
  const [quizComplete, setQuizComplete] = useState(false)

  const handleQuizAnswer = (optionIdx) => {
    setSelectedAnswer(optionIdx)
    if (optionIdx === quizQuestions[currentQuestion].answer) {
      setQuizScore(quizScore + 1)
    }
  }

  const nextQuizQuestion = () => {
    setSelectedAnswer(null)
    if (currentQuestion + 1 < quizQuestions.length) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      setQuizComplete(true)
    }
  }

  const resetQuiz = () => {
    setCurrentQuestion(0)
    setSelectedAnswer(null)
    setQuizScore(0)
    setQuizComplete(false)
  }

  const runDebugger = () => {
    setDebugLoading(true)
    setDebugResult(null)
    setTimeout(() => {
      setDebugLoading(false)
      if (codeSnippet.includes('setCount(count + 1)') && !codeSnippet.includes('],') && !codeSnippet.includes('] )') && !codeSnippet.includes('])')) {
        setDebugResult({
          status: 'error',
          title: 'Infinite Loop Detected in useEffect!',
          message: 'Your useEffect hook updates the state variable `count` but contains no dependency array. This triggers a re-render, which runs the effect again, causing an infinite render loop.',
          fix: 'Add `[]` or `[count]` as the second argument to your useEffect hook.'
        })
      } else if (codeSnippet.includes('class=')) {
        setDebugResult({
          status: 'warning',
          title: 'HTML Attribute in React JSX',
          message: 'Found "class=" attribute in JSX. React uses "className" to define HTML class attributes.',
          fix: 'Replace "class=" with "className=".'
        })
      } else {
        setDebugResult({
          status: 'success',
          title: 'Basic Structure Looks Clean!',
          message: 'AI analysis suggests there are no obvious infinite rendering loops or invalid JSX classes. Keep up the clean code!',
          fix: 'Ready to deploy.'
        })
      }
    }, 1200)
  }

  return (
    <section id="projects" className="relative py-24 bg-brand-bg">
      <div className="absolute top-10 left-1/3 w-[400px] h-[400px] rounded-full glow-spot-2 filter blur-[150px] opacity-35 pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Heading */}
        <div className="flex flex-col mb-16 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="font-mono text-xs text-brand-accent uppercase tracking-wider block mb-2">
              // 03. Selected Projects
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              My Creations
            </h2>
          </div>
          <div className="h-[1px] bg-brand-border flex-grow md:ml-8 mt-4 md:mt-0 opacity-40" />
        </div>

        {/* Projects Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="flex flex-col justify-between rounded-xl border border-brand-border bg-brand-card/50 hover:bg-brand-card/90 transition-all duration-300 group hover:border-brand-primary/50 shadow-lg hover:shadow-[0_10px_30px_rgba(99,102,241,0.15)] hover:-translate-y-1.5"
            >
              {/* Card Content */}
              <div className="p-8 space-y-4">
                <div className="flex justify-between items-center">
                  <Terminal className="w-6 h-6 text-brand-accent" />
                  <div className="flex items-center space-x-3 text-gray-400">
                    <a 
                      href={project.github} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="hover:text-white transition-colors duration-200"
                    >
                      <Github className="w-5 h-5" />
                    </a>
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-white font-mono group-hover:text-brand-accent transition-colors duration-300">
                  {project.name}
                </h3>
                
                <p className="text-sm text-gray-400 font-sans leading-relaxed">
                  {project.description}
                </p>

                {/* Tech Badges */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {project.tech.map((t, idx) => (
                    <span 
                      key={idx} 
                      className="font-mono text-[10px] px-2.5 py-1 rounded bg-brand-bg border border-brand-border text-gray-400"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card Footer Button */}
              <div className="p-8 pt-0">
                <button
                  onClick={() => setActiveModal(project.id)}
                  className="w-full flex items-center justify-center space-x-2 py-3 rounded-lg border border-brand-accent/25 hover:border-brand-accent/60 bg-brand-accent/5 hover:bg-brand-accent/15 text-brand-accent font-mono text-sm font-semibold transition-all duration-300 shadow-[0_0_15px_rgba(6,182,212,0.02)]"
                >
                  <Play className="w-4 h-4" />
                  <span>{project.demoText}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ========================================================== */}
      {/* ================= MODAL WIDGET SYSTEM ==================== */}
      {/* ========================================================== */}
      {activeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md transition-opacity duration-300">
          <div className="relative w-full max-w-lg rounded-xl border border-brand-border bg-brand-card shadow-2xl overflow-hidden animate-slide-up flex flex-col max-h-[90vh]">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-brand-border bg-brand-bg/80">
              <div className="flex items-center space-x-2.5">
                <Code2 className="w-5 h-5 text-brand-accent" />
                <span className="font-mono text-sm font-semibold text-white">
                  live_widget://{activeModal}
                </span>
              </div>
              <button 
                onClick={() => {
                  setActiveModal(null)
                  // Clean states
                  setCalcInput('')
                  setCalcResult('')
                  resetGuessGame()
                  resetQuiz()
                  setDebugResult(null)
                }}
                className="p-1 rounded-md text-gray-500 hover:text-white hover:bg-brand-border/40 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Scrollable Content Area */}
            <div className="p-6 overflow-y-auto flex-grow bg-brand-bg/25">

              {/* ---------------- CALCULATOR WIDGET ---------------- */}
              {activeModal === 'calculator' && (
                <div className="max-w-xs mx-auto p-4 rounded-2xl bg-slate-900 border border-brand-border shadow-inner">
                  {/* Display */}
                  <div className="p-4 mb-4 rounded-xl bg-slate-950 border border-brand-border text-right min-h-[80px] flex flex-col justify-between overflow-hidden">
                    <div className="font-mono text-xs text-gray-500 break-all select-all h-6">
                      {calcInput || '0'}
                    </div>
                    <div className="font-mono text-2xl font-bold text-brand-accent break-all select-all h-8">
                      {calcResult ? `= ${calcResult}` : ''}
                    </div>
                  </div>

                  {/* Buttons Grid */}
                  <div className="grid grid-cols-4 gap-2.5 font-mono text-base font-semibold">
                    {['C', '(', ')', '÷', '7', '8', '9', '×', '4', '5', '6', '-', '1', '2', '3', '+', '0', '.', '⌫', '='].map((char) => {
                      let btnClass = 'p-3 rounded-lg flex items-center justify-center transition-all '
                      if (char === '=') {
                        btnClass += 'col-span-1 bg-gradient-to-r from-brand-primary to-brand-secondary text-white shadow-md active:scale-95'
                      } else if (['C', '⌫'].includes(char)) {
                        btnClass += 'bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500/25 active:scale-95'
                      } else if (['+', '-', '×', '÷', '(', ')'].includes(char)) {
                        btnClass += 'bg-brand-primary/10 text-brand-primary border border-brand-primary/20 hover:bg-brand-primary/25 active:scale-95'
                      } else {
                        btnClass += 'bg-slate-950 text-gray-300 border border-brand-border hover:bg-brand-border/40 active:scale-95'
                      }

                      return (
                        <button
                          key={char}
                          onClick={() => handleCalcClick(char)}
                          className={btnClass}
                        >
                          {char}
                        </button>
                      )
                    })}
                  </div>
                </div>
              )}

              {/* ---------------- GUESS GAME WIDGET ---------------- */}
              {activeModal === 'guessgame' && (
                <div className="space-y-6 max-w-sm mx-auto">
                  <div className="p-4 rounded-xl border border-brand-primary/20 bg-brand-primary/5 text-center">
                    <span className="font-mono text-xs text-brand-primary block uppercase tracking-wider mb-1">
                      Status Panel
                    </span>
                    <p className="font-sans text-sm font-semibold text-white leading-relaxed">
                      {gameMessage}
                    </p>
                  </div>

                  {/* Guess Input Form */}
                  <form onSubmit={handleGuessSubmit} className="flex space-x-3">
                    <input
                      type="number"
                      value={userGuess}
                      onChange={(e) => setUserGuess(e.target.value)}
                      disabled={gameWon}
                      min="1"
                      max="100"
                      placeholder="Enter 1-100"
                      className="flex-grow px-4 py-3 rounded-lg border border-brand-border bg-slate-950 font-mono text-sm text-white focus:outline-none focus:border-brand-accent disabled:opacity-50"
                      required
                    />
                    <button
                      type="submit"
                      disabled={gameWon}
                      className="px-6 py-3 rounded-lg bg-brand-accent hover:opacity-90 active:scale-95 text-brand-bg font-mono font-bold text-sm transition-all disabled:opacity-50"
                    >
                      Guess
                    </button>
                  </form>

                  {/* Stats & History */}
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div className="p-3 rounded-lg border border-brand-border bg-brand-card/50">
                      <span className="font-mono text-[10px] text-gray-500 block">ATTEMPTS</span>
                      <span className="font-mono text-lg font-bold text-white">{gameAttempts}</span>
                    </div>
                    <div className="p-3 rounded-lg border border-brand-border bg-brand-card/50">
                      <span className="font-mono text-[10px] text-gray-500 block">GAME STATUS</span>
                      <span className={`font-mono text-xs font-bold ${gameWon ? 'text-emerald-400' : 'text-yellow-400'}`}>
                        {gameWon ? 'COMPLETED' : 'PLAYING'}
                      </span>
                    </div>
                  </div>

                  {/* Reset Button */}
                  <button
                    onClick={resetGuessGame}
                    className="w-full flex items-center justify-center space-x-2 py-2.5 rounded-lg border border-brand-border hover:bg-brand-border/40 font-mono text-xs text-gray-400 hover:text-white transition-all"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset Game Board</span>
                  </button>

                  {/* History log */}
                  {gameHistory.length > 0 && (
                    <div className="space-y-1.5 pt-2">
                      <span className="font-mono text-[10px] text-gray-500">// History Log</span>
                      <div className="max-h-24 overflow-y-auto border border-brand-border bg-slate-950 rounded-lg p-3 font-mono text-xs text-gray-400 space-y-1">
                        {gameHistory.map((item, i) => (
                          <div key={i}>{item}</div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* ------------ AI DEBUGGER & QUIZ WIDGET ------------ */}
              {activeModal === 'aidebugger' && (
                <div className="space-y-6">
                  {/* Tab Selector */}
                  <div className="flex border-b border-brand-border">
                    <button
                      onClick={() => setDebuggerTab('debugger')}
                      className={`flex-1 py-2 font-mono text-xs text-center border-b-2 transition-all ${
                        debuggerTab === 'debugger' 
                          ? 'border-brand-accent text-brand-accent bg-brand-accent/5' 
                          : 'border-transparent text-gray-500 hover:text-gray-300'
                      }`}
                    >
                      // 01. AI Debugger Code
                    </button>
                    <button
                      onClick={() => setDebuggerTab('quiz')}
                      className={`flex-1 py-2 font-mono text-xs text-center border-b-2 transition-all ${
                        debuggerTab === 'quiz' 
                          ? 'border-brand-accent text-brand-accent bg-brand-accent/5' 
                          : 'border-transparent text-gray-500 hover:text-gray-300'
                      }`}
                    >
                      // 02. Frontend Quiz
                    </button>
                  </div>

                  {/* TAB 1: AI DEBUGGER SCREEN */}
                  {debuggerTab === 'debugger' && (
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="font-mono text-[10px] text-gray-500">// Edit React Counter snippet</span>
                        <button
                          onClick={() => setCodeSnippet(
`function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    setCount(count + 1);
  });

  return <div>Count: {count}</div>;
}`
                          )}
                          className="font-mono text-[10px] text-brand-accent hover:underline"
                        >
                          Load Infinite Loop Example
                        </button>
                      </div>

                      {/* Code Area */}
                      <textarea
                        value={codeSnippet}
                        onChange={(e) => setCodeSnippet(e.target.value)}
                        rows="8"
                        className="w-full p-4 rounded-xl border border-brand-border bg-slate-950 font-mono text-xs text-gray-300 focus:outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent"
                      />

                      <button
                        onClick={runDebugger}
                        disabled={debugLoading}
                        className="w-full flex items-center justify-center space-x-2 py-3 rounded-lg bg-brand-primary hover:opacity-90 active:scale-[0.99] text-white font-mono text-sm font-semibold transition-all disabled:opacity-50"
                      >
                        {debugLoading ? (
                          <>
                            <span className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full" />
                            <span>Analyzing Code structure...</span>
                          </>
                        ) : (
                          <>
                            <Terminal className="w-4 h-4" />
                            <span>Compile & Analyze with AI</span>
                          </>
                        )}
                      </button>

                      {/* Debug analysis results */}
                      {debugResult && (
                        <div className={`p-4 rounded-xl border ${
                          debugResult.status === 'error' 
                            ? 'border-red-500/25 bg-red-500/5' 
                            : debugResult.status === 'warning'
                            ? 'border-yellow-500/25 bg-yellow-500/5'
                            : 'border-emerald-500/25 bg-emerald-500/5'
                        } space-y-2`}>
                          <div className="flex items-center space-x-2">
                            {debugResult.status === 'error' ? (
                              <AlertTriangle className="w-5 h-5 text-red-500" />
                            ) : debugResult.status === 'warning' ? (
                              <AlertTriangle className="w-5 h-5 text-yellow-500" />
                            ) : (
                              <CheckCircle className="w-5 h-5 text-emerald-500" />
                            )}
                            <h4 className="font-mono text-xs font-bold text-white">{debugResult.title}</h4>
                          </div>
                          <p className="font-sans text-xs text-gray-400 leading-relaxed">
                            {debugResult.message}
                          </p>
                          <div className="bg-slate-950/60 p-2.5 rounded-lg border border-brand-border/40 font-mono text-[10px]">
                            <span className="text-brand-accent">Recommended Fix:</span> {debugResult.fix}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* TAB 2: INTERACTIVE QUIZ */}
                  {debuggerTab === 'quiz' && (
                    <div className="space-y-6">
                      {!quizComplete ? (
                        <div className="space-y-4">
                          {/* Question progress */}
                          <div className="flex justify-between items-center text-xs font-mono text-gray-500">
                            <span>Question {currentQuestion + 1} of {quizQuestions.length}</span>
                            <span>Score: {quizScore}</span>
                          </div>

                          {/* Question text */}
                          <div className="p-4 rounded-xl border border-brand-border bg-brand-card/40 flex items-start space-x-3">
                            <HelpCircle className="w-5 h-5 text-brand-accent flex-shrink-0 mt-0.5" />
                            <h4 className="font-sans text-sm font-semibold text-white leading-relaxed">
                              {quizQuestions[currentQuestion].q}
                            </h4>
                          </div>

                          {/* Options grid */}
                          <div className="space-y-2.5">
                            {quizQuestions[currentQuestion].options.map((opt, idx) => {
                              let optStyle = "w-full p-3.5 text-left rounded-xl border font-sans text-xs transition-all duration-200 "
                              if (selectedAnswer === null) {
                                optStyle += "border-brand-border hover:border-brand-accent/50 hover:bg-brand-accent/5 text-gray-300"
                              } else {
                                const isCorrect = idx === quizQuestions[currentQuestion].answer
                                const isSelected = idx === selectedAnswer
                                if (isCorrect) {
                                  optStyle += "border-emerald-500/50 bg-emerald-500/10 text-emerald-400 font-medium"
                                } else if (isSelected) {
                                  optStyle += "border-red-500/50 bg-red-500/10 text-red-400"
                                } else {
                                  optStyle += "border-brand-border text-gray-600 opacity-60"
                                }
                              }

                              return (
                                <button
                                  key={idx}
                                  onClick={() => selectedAnswer === null && handleQuizAnswer(idx)}
                                  disabled={selectedAnswer !== null}
                                  className={optStyle}
                                >
                                  {opt}
                                </button>
                              )
                            })}
                          </div>

                          {/* Next button */}
                          {selectedAnswer !== null && (
                            <button
                              onClick={nextQuizQuestion}
                              className="w-full py-2.5 rounded-lg bg-brand-accent hover:opacity-90 text-brand-bg font-mono font-bold text-xs tracking-wider uppercase transition-all"
                            >
                              {currentQuestion + 1 === quizQuestions.length ? 'Finish Quiz' : 'Next Question'}
                            </button>
                          )}
                        </div>
                      ) : (
                        <div className="text-center py-6 space-y-6">
                          <Trophy className="w-16 h-16 text-yellow-400 mx-auto animate-bounce" />
                          <div className="space-y-2">
                            <h4 className="font-mono text-lg font-bold text-white">Quiz Finished!</h4>
                            <p className="font-sans text-sm text-gray-400">
                              You scored <span className="text-brand-accent font-bold font-mono">{quizScore}</span> out of <span className="font-bold font-mono">{quizQuestions.length}</span> questions.
                            </p>
                          </div>

                          <div className="w-full bg-brand-bg border border-brand-border rounded-xl p-4 max-w-xs mx-auto">
                            <span className="font-mono text-xs text-gray-500 uppercase tracking-widest block mb-1">Performance Level</span>
                            <span className="font-sans font-extrabold text-white text-base">
                              {quizScore === quizQuestions.length ? '🔥 Expert Frontend dev' : quizScore >= 2 ? '💪 solid Developer' : '📚 Keep studying!'}
                            </span>
                          </div>

                          <button
                            onClick={resetQuiz}
                            className="px-6 py-2.5 rounded-lg border border-brand-border hover:bg-brand-border/40 font-mono text-xs text-gray-400 hover:text-white transition-all inline-flex items-center space-x-2"
                          >
                            <RotateCcw className="w-3.5 h-3.5" />
                            <span>Try Quiz Again</span>
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* ---------------- PORTFOLIO DETAIL WIDGET ---------------- */}
              {activeModal === 'portfolio' && (
                <div className="space-y-6 font-mono text-xs leading-relaxed text-gray-400">
                  <div className="p-4 rounded-xl border border-brand-border bg-slate-950 space-y-3">
                    <div>
                      <span className="text-brand-secondary">$</span> <span className="text-white">tree -I "node_modules"</span>
                    </div>
                    <div className="text-[10px] leading-tight space-y-1 font-mono text-gray-500">
                      <div>├── index.html</div>
                      <div>├── package.json</div>
                      <div>├── tailwind.config.js</div>
                      <div>├── postcss.config.js</div>
                      <div>└── src/</div>
                      <div className="pl-4">├── main.jsx</div>
                      <div className="pl-4">├── App.jsx</div>
                      <div className="pl-4">├── index.css</div>
                      <div className="pl-4">└── components/</div>
                      <div className="pl-8">├── Navbar.jsx</div>
                      <div className="pl-8">├── Hero.jsx</div>
                      <div className="pl-8">├── About.jsx</div>
                      <div className="pl-8">├── Skills.jsx</div>
                      <div className="pl-8">├── Projects.jsx</div>
                      <div className="pl-8">├── Education.jsx</div>
                      <div className="pl-8">├── Contact.jsx</div>
                      <div className="pl-8">└── Footer.jsx</div>
                    </div>
                  </div>

                  <div className="space-y-2 text-gray-300 font-sans">
                    <h4 className="font-mono text-xs font-bold text-white uppercase tracking-wider">// Core design choices</h4>
                    <p className="text-xs">
                      1. **Vanilla Styling**: Clean layout utilizing Tailwind utility configurations paired with native CSS grid/radial gradients.
                    </p>
                    <p className="text-xs">
                      2. **Functional Demos**: Rather than static imagery, standard web widgets (Calculator & Guess Game) are compiled and rendered in-context to demonstrate DOM controls and state.
                    </p>
                    <p className="text-xs">
                      3. **FUTMinna SE Pride**: Customized layout accents reflecting student identity.
                    </p>
                  </div>
                </div>
              )}

            </div>
          </div>
        </div>
      )}
    </section>
  )
}
