import './daily-content.js'
import './rich-briefings.js'
import './cluster-courses.js'
import { useEffect, useState } from 'react'
import {
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock3,
  CreditCard,
  RotateCcw,
  RotateCw,
  Target,
  Timer,
  Trophy,
  WalletCards,
} from 'lucide-react'

type Flashcard = { term: string; category: string; definition: string; example: string }
type Question = { prompt: string; options: string[]; answer: number; explanation: string }

const storageClusterKey = 'deca-finance-lab-cluster-key'

function loadCompletedDays(clusterKey: string, studyDayCount: number): number[] {
  try {
    const saved = localStorage.getItem(`deca-cluster-${clusterKey}-completed-days`)
    const parsed: unknown = saved ? JSON.parse(saved) : []
    return Array.isArray(parsed) ? parsed.filter((day): day is number => Number.isInteger(day) && day >= 0 && day < studyDayCount) : []
  } catch {
    return []
  }
}

function loadDayNotes(clusterKey: string): Record<number, string> {
  try {
    const saved = localStorage.getItem(`deca-cluster-${clusterKey}-notes`)
    const parsed: unknown = saved ? JSON.parse(saved) : {}
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed as Record<number, string> : {}
  } catch {
    return {}
  }
}

function formatTime(seconds: number) {
  const minutes = Math.floor(seconds / 60).toString().padStart(2, '0')
  const remainingSeconds = (seconds % 60).toString().padStart(2, '0')
  return `${minutes}:${remainingSeconds}`
}

function formatLessonValue(value: number, unit: string) {
  if (unit === 'k') return `$${value}k`
  if (unit === '$') return `$${value}`
  if (unit === '%') return `${value}%`
  return `${value} ${unit}`
}

function getDailyQuizOptions(studyDaysForCluster: typeof window.decaDailyContent, dayIndex: number, questionIndex: number) {
  const question = studyDaysForCluster[dayIndex].quiz[questionIndex]
  const sourceOptions = [question.answer, ...question.distractors]
  const correctIndex = (dayIndex + questionIndex) % sourceOptions.length
  const options = sourceOptions.map((_, optionIndex) => sourceOptions[(optionIndex - correctIndex + sourceOptions.length) % sourceOptions.length])
  return { question, options, correctIndex }
}

const flashcards: Flashcard[] = [
  { term: 'Compound interest', category: 'INVESTING', definition: 'Interest earned on both the original principal and the interest already accumulated.', example: 'A savings balance grows faster over time when each period’s interest stays invested.' },
  { term: 'Liquidity', category: 'BANKING', definition: 'How quickly an asset can be turned into cash without losing much of its value.', example: 'A checking account is highly liquid; a building is not.' },
  { term: 'Credit utilization', category: 'CREDIT', definition: 'The share of available revolving credit currently in use.', example: 'Using $300 of a $1,000 limit means 30% utilization.' },
  { term: 'Diversification', category: 'INVESTING', definition: 'Spreading investments across assets to reduce exposure to any one risk.', example: 'Owning a mix of industries can soften the impact of a single company falling.' },
  { term: 'Cash flow', category: 'ACCOUNTING', definition: 'The movement of money into and out of a person or business over time.', example: 'A profitable business can still struggle if customers pay late.' },
]

const questions: Question[] = [
  { prompt: 'A customer pays $80 toward a $400 credit card balance. What is the new balance, before interest or fees?', options: ['$320', '$400', '$480', '$80'], answer: 0, explanation: 'Subtract the payment from the balance: $400 − $80 = $320.' },
  { prompt: 'Which statement shows a company’s revenues and expenses over a period of time?', options: ['Balance sheet', 'Income statement', 'Bank reconciliation', 'Credit report'], answer: 1, explanation: 'The income statement summarizes revenues and expenses over a period.' },
  { prompt: 'Which action is most likely to lower credit utilization?', options: ['Close every credit account', 'Increase the balance owed', 'Pay down revolving balances', 'Apply for several loans at once'], answer: 2, explanation: 'Paying down balances reduces the share of available credit being used.' },
]

function App() {
  const [selectedClusterKey, setSelectedClusterKey] = useState<string>(() => {
    const saved = localStorage.getItem(storageClusterKey)
    return saved && window.decaClusterCourses[saved] ? saved : 'finance'
  })
  const selectedCluster = window.decaClusterCourses[selectedClusterKey]
  const studyDays = selectedCluster.days
  const [completedDays, setCompletedDays] = useState<number[]>(() => loadCompletedDays(selectedClusterKey, studyDays.length))
  const [dayNotes, setDayNotes] = useState<Record<number, string>>(() => loadDayNotes(selectedClusterKey))
  const [dailyQuizSessions, setDailyQuizSessions] = useState<Record<number, { current: number; answers: (number | null)[] }>>({})
  const [openDay, setOpenDay] = useState<number | null>(null)
  const [activeCard, setActiveCard] = useState(0)
  const [isCardFlipped, setIsCardFlipped] = useState(false)
  const [quizPhase, setQuizPhase] = useState<'intro' | 'active' | 'complete'>('intro')
  const [questionIndex, setQuestionIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [timeLeft, setTimeLeft] = useState(8 * 60)
  const [authorDialogOpen, setAuthorDialogOpen] = useState(false)

  const completedCount = completedDays.length
  const progress = Math.round((completedCount / studyDays.length) * 100)
  const currentQuestion = questions[questionIndex]
  const currentCard = flashcards[activeCard]

  useEffect(() => {
    localStorage.setItem(`deca-cluster-${selectedClusterKey}-completed-days`, JSON.stringify(completedDays))
  }, [completedDays, selectedClusterKey])

  useEffect(() => {
    localStorage.setItem(`deca-cluster-${selectedClusterKey}-notes`, JSON.stringify(dayNotes))
  }, [dayNotes, selectedClusterKey])

  useEffect(() => {
    if (quizPhase !== 'active') return
    const timerId = window.setInterval(() => {
      setTimeLeft((seconds) => Math.max(0, seconds - 1))
    }, 1000)
    return () => window.clearInterval(timerId)
  }, [quizPhase])

  useEffect(() => {
    if (quizPhase === 'active' && timeLeft === 0) setQuizPhase('complete')
  }, [quizPhase, timeLeft])

  useEffect(() => {
    if (!authorDialogOpen) return
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') setAuthorDialogOpen(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [authorDialogOpen])

  function toggleDay(dayIndex: number) {
    setCompletedDays((days) => days.includes(dayIndex) ? days.filter((day) => day !== dayIndex) : [...days, dayIndex])
  }

  function startDailyQuiz(dayIndex: number) {
    setDailyQuizSessions((sessions) => ({ ...sessions, [dayIndex]: { current: 0, answers: Array(15).fill(null) } }))
  }

  function answerDailyQuiz(dayIndex: number, answerIndex: number) {
    setDailyQuizSessions((sessions) => {
      const session = sessions[dayIndex]
      if (!session || session.answers[session.current] !== null) return sessions
      const answers = [...session.answers]
      answers[session.current] = answerIndex
      return { ...sessions, [dayIndex]: { ...session, answers } }
    })
  }

  function advanceDailyQuiz(dayIndex: number) {
    setDailyQuizSessions((sessions) => {
      const session = sessions[dayIndex]
      if (!session) return sessions
      return { ...sessions, [dayIndex]: { ...session, current: session.current + 1 } }
    })
  }

  function moveCard(direction: -1 | 1) {
    setActiveCard((index) => (index + direction + flashcards.length) % flashcards.length)
    setIsCardFlipped(false)
  }

  function startQuiz() {
    setQuestionIndex(0)
    setSelectedAnswer(null)
    setScore(0)
    setTimeLeft(8 * 60)
    setQuizPhase('active')
  }

  function chooseAnswer(optionIndex: number) {
    if (selectedAnswer !== null) return
    setSelectedAnswer(optionIndex)
    if (optionIndex === currentQuestion.answer) setScore((currentScore) => currentScore + 1)
  }

  function advanceQuiz() {
    if (questionIndex === questions.length - 1) {
      setQuizPhase('complete')
      return
    }
    setQuestionIndex((index) => index + 1)
    setSelectedAnswer(null)
  }

  function selectCluster(clusterKey: string) {
    if (!window.decaClusterCourses[clusterKey]) return
    setSelectedClusterKey(clusterKey)
    localStorage.setItem(storageClusterKey, clusterKey)
    const nextCluster = window.decaClusterCourses[clusterKey]
    setCompletedDays(loadCompletedDays(clusterKey, nextCluster.days.length))
    setDayNotes(loadDayNotes(clusterKey))
    setOpenDay(null)
    setDailyQuizSessions({})
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#home" aria-label="DECA Finance Lab home">
          <span className="brand-mark"><BookOpen size={19} strokeWidth={2.2} /></span>
          <span className="brand-name">DECA <b>FINANCE LAB</b></span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#plan">Study plan</a>
          <a href="#terms">Key terms</a>
          <a href="#quiz">Practice quiz</a>
        </nav>
        <div className="creator-credit">Created by <button className="creator-link" type="button" onClick={() => setAuthorDialogOpen(true)}>Aditya Gujjar</button></div>
      </header>

      <main id="home">
        <section className="hero content-width" aria-labelledby="hero-title">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-dot" /> YOUR {selectedCluster.name.toUpperCase()} EVENT, IN FOCUS</div>
            <h1 id="hero-title">Know the numbers.<br /><span>Own the room.</span></h1>
            <p className="hero-description">A smarter way to prep for {selectedCluster.name} DECA events. Build your knowledge a little every day, then bring it all together.</p>
            <a className="primary-button" href="#plan">Start studying <ArrowDownRight size={17} /></a>
            <div className="hero-meta"><span><Target size={15} /> 14-day guided plan</span><i /> <span><Clock3 size={15} /> At your own pace</span></div>
          </div>
          <div className="hero-visual">
            <img src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=85" alt="An organized desk ready for focused study" />
            <div className="visual-caption"><span className="caption-icon"><Check size={14} /></span><span><b>Your next move starts here</b><small>One focused session at a time</small></span><span className="caption-arrow"><ArrowUpRight size={17} /></span></div>
            <span className="visual-index">01 / THE STUDY DESK</span>
          </div>
        </section>

        <section className="overview content-width" aria-label="Study progress overview">
          <div className="overview-label"><span className="section-kicker">YOUR DASHBOARD</span><span className="today-label">{selectedCluster.name.toUpperCase()} <span>•</span> EXAM PREP</span></div>
          <div className="overview-stats">
            <div className="stat-item"><span className="stat-icon coral"><Target size={18} /></span><div><span className="stat-value">{completedCount}<small> / 14</small></span><span className="stat-label">study days done</span></div></div>
            <div className="stat-item"><span className="stat-icon gold"><WalletCards size={18} /></span><div><span className="stat-value">{flashcards.length}<small> cards</small></span><span className="stat-label">in your term deck</span></div></div>
            <div className="stat-item"><span className="stat-icon green"><Trophy size={18} /></span><div><span className="stat-value">{studyDays.reduce((total, day) => total + day.quiz.length, 0)}<small> questions</small></span><span className="stat-label">across daily quizzes</span></div></div>
            <a href="#plan" className="overview-link">Keep your momentum <ArrowRight size={16} /></a>
          </div>
        </section>

        <section className="study-section content-width" id="plan">
          <div className="section-heading">
            <div><span className="section-kicker">01 / YOUR ROADMAP</span><h2>Fourteen days. A little sharper every day.</h2><p>Small, focused sessions add up. Check off each day as you go.</p></div>
            <div className="progress-wrap"><div className="progress-copy"><span>YOUR PROGRESS</span><b>{completedCount}<small> / 14 DAYS</small></b></div><div className="progress-track" role="progressbar" aria-label="Study plan progress" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}><span style={{ width: `${progress}%` }} /></div><span className="progress-percent">{progress}% complete</span></div>
          </div>
          <div className="plan-list">
            {studyDays.map((day, index) => {
              const isComplete = completedDays.includes(index)
              const isOpen = openDay === index
              const lesson = day
              const maxGraphValue = Math.max(...lesson.graph.map((item) => item.value))
              const session = dailyQuizSessions[index]
              const quizComplete = session?.current === lesson.quiz.length
              const quizQuestion = session && !quizComplete ? getDailyQuizOptions(studyDays, index, session.current) : null
              const selectedAnswer = session && !quizComplete ? session.answers[session.current] : null
              const dailyScore = session?.answers.reduce((scoreTotal, answer, questionIndex) => scoreTotal + (answer === getDailyQuizOptions(studyDays, index, questionIndex).correctIndex ? 1 : 0), 0) ?? 0
              return <article className={`plan-entry${isComplete ? ' is-complete' : ''}${isOpen ? ' is-open' : ''}`} key={day.title}>
                <div className="plan-row">
                  <span className="day-number">{String(index + 1).padStart(2, '0')}</span>
                  <button className="day-check" onClick={() => toggleDay(index)} aria-label={`Mark ${day.title} ${isComplete ? 'incomplete' : 'complete'}`} aria-pressed={isComplete}>{isComplete && <Check size={14} strokeWidth={2.5} />}</button>
                  <button className="day-open" onClick={() => setOpenDay(isOpen ? null : index)} aria-expanded={isOpen} aria-controls={`lesson-${index}`}>
                    <span className="day-copy"><b>{day.title}</b><small>{day.detail}</small></span>
                    <span className="day-tag">{index < 7 ? 'WEEK 01' : 'WEEK 02'}</span>
                    {isOpen ? <ChevronDown className="row-arrow" size={17} /> : <ArrowUpRight className="row-arrow" size={17} />}
                  </button>
                </div>
                <div className="lesson-panel" id={`lesson-${index}`} hidden={!isOpen}>
                  <section className="lesson-roadmap"><span className="section-kicker">TODAY’S TOPIC ROADMAP</span><ol>{lesson.roadmap.map((step, stepIndex) => <li key={step}><span>{String(stepIndex + 1).padStart(2, '0')}</span>{step}</li>)}</ol></section>
                  <section className="lesson-briefing"><span className="section-kicker">EXTENSIVE DAY BRIEFING</span>{lesson.briefing.map((paragraph: string, paragraphIndex: number) => {
                    const labels = ['CORE IDEA', 'BUILD THE MODEL', 'WORKED REASONING', 'COMMON MISCONCEPTION', 'PRACTICE TO MASTERY', 'DEEPER APPLICATION', 'TRANSFER TEST', 'FINAL INTEGRATION']
                    const aidIndex = paragraphIndex === 3 ? 0 : paragraphIndex === 5 ? 1 : paragraphIndex === 7 ? 2 : -1
                    const aid = lesson.visualAids?.[aidIndex]
                    return <div className="briefing-section" key={paragraph.slice(0, 36)}><span className="briefing-label">{labels[paragraphIndex] || 'EXPANDED LEARNING'}</span><p>{paragraph}</p>{aid && <aside className="briefing-visual"><span>{aid.title}</span><div className="briefing-visual-items">{aid.items.map((item: string) => <b key={item}>{item}</b>)}</div></aside>}</div>
                  })}</section>
                  <section className="lesson-block lesson-chart"><span className="section-kicker">{lesson.chartTitle}</span><div className="lesson-bars">{lesson.graph.map((item) => <div className="lesson-bar-row" key={item.label}><span>{item.label}</span><div className="lesson-bar-track"><i style={{ width: `${Math.max(4, item.value / maxGraphValue * 100)}%` }} /></div><b>{formatLessonValue(item.value, lesson.unit)}</b></div>)}</div><small>{lesson.chartNote}</small></section>
                  <section className="lesson-block lesson-quiz" aria-labelledby={`daily-quiz-title-${index}`}>
                    <div className="daily-quiz-heading"><div><span className="section-kicker">DAILY CHECK / 15 QUESTIONS</span><h4 id={`daily-quiz-title-${index}`}>{lesson.title}: knowledge check</h4></div>{session && !quizComplete && <span className="daily-quiz-count">{session.current + 1} / {lesson.quiz.length}</span>}</div>
                    {!session && <div className="daily-quiz-intro"><p>Check your understanding of today’s topic with 15 questions. Each answer includes a short explanation.</p><button className="primary-button quiz-start" onClick={() => startDailyQuiz(index)}>Start day {index + 1} quiz <ArrowRight size={15} /></button></div>}
                    {session && quizQuestion && <div className="daily-quiz-active"><div className="quiz-bar"><span style={{ width: `${((session.current + 1) / lesson.quiz.length) * 100}%` }} /></div><h5>{quizQuestion.question.prompt}</h5><div className="answer-list">{quizQuestion.options.map((option, optionIndex) => {const isCorrect = optionIndex === quizQuestion.correctIndex; const answerClass = selectedAnswer === null ? '' : isCorrect ? ' answer-correct' : selectedAnswer === optionIndex ? ' answer-incorrect' : ' answer-muted'; return <button className={`answer-option${answerClass}`} key={option} onClick={() => answerDailyQuiz(index, optionIndex)} disabled={selectedAnswer !== null}><span className="answer-letter">{String.fromCharCode(65 + optionIndex)}</span><span>{option}</span>{selectedAnswer !== null && isCorrect && <Check size={15} />}</button>})}</div>{selectedAnswer !== null && <div className={`answer-explanation${selectedAnswer === quizQuestion.correctIndex ? ' is-right' : ''}`}><b>{selectedAnswer === quizQuestion.correctIndex ? 'That’s right.' : 'Not quite.'}</b> {quizQuestion.question.explanation}</div>}{selectedAnswer !== null && <button className="next-question" onClick={() => advanceDailyQuiz(index)}>{session.current === lesson.quiz.length - 1 ? 'See your score' : 'Next question'} <ArrowRight size={15} /></button>}</div>}
                    {quizComplete && <div className="quiz-result daily-quiz-result"><div className="result-medal"><Trophy size={22} /></div><span className="section-kicker">DAY {index + 1} QUIZ COMPLETE</span><strong>{dailyScore}<small> / 15</small></strong><p>{dailyScore >= 13 ? 'Excellent command of this topic.' : dailyScore >= 9 ? 'Good progress. Review the explanations for missed questions.' : 'Review the briefing and try again to strengthen recall.'}</p><div className="result-score-line"><span>ACCURACY</span><b>{Math.round(dailyScore / 15 * 100)}%</b></div><button className="primary-button quiz-start" onClick={() => startDailyQuiz(index)}><RotateCcw size={14} /> Retake this quiz</button></div>}
                  </section>
                  <label className="lesson-notes lesson-notes-full"><span className="section-kicker">MY NOTES</span><textarea rows={3} value={dayNotes[index] ?? ''} onChange={(event) => setDayNotes((notes) => ({ ...notes, [index]: event.target.value }))} placeholder="Write a formula, question, or reminder…" /><small>Saved on this device</small></label>
                  <aside className="lesson-conclusion"><span className="section-kicker">DAY CONCLUSION</span><p>{lesson.conclusion}</p></aside>
                </div>
              </article>
            })}
          </div>
          <p className="plan-note"><CheckCircle2 size={15} /> Your progress is saved on this device.</p>
        </section>

        <section className="tools-section" aria-label="Study tools">
          <div className="content-width">
            <div className="tools-intro"><span className="section-kicker">02 / BUILD YOUR RECALL</span><h2>Make the ideas stick.</h2><p>Get quick with the language, then put your knowledge to work.</p></div>
            <div className="tools-grid">
              <section className="terms-tool" id="terms" aria-labelledby="terms-heading">
                <div className="tool-topline"><span className="tool-icon"><CreditCard size={19} /></span><span className="tool-label">QUICK REVIEW</span><span className="tool-count">{String(activeCard + 1).padStart(2, '0')} <i>/</i> {String(flashcards.length).padStart(2, '0')}</span></div>
                <div className="tool-title"><div><span className="section-kicker">FLASHCARD DECK</span><h3 id="terms-heading">Finance, front to back.</h3></div><span className="deck-badge"><WalletCards size={13} /> {flashcards.length} TERMS</span></div>
                <button className={`flashcard${isCardFlipped ? ' flipped' : ''}`} onClick={() => setIsCardFlipped((flipped) => !flipped)} aria-label={isCardFlipped ? 'Show term' : 'Reveal definition'}>
                  {!isCardFlipped ? <><span className="card-category">{currentCard.category}</span><span className="card-main-term">{currentCard.term}</span><span className="flip-prompt"><RotateCw size={14} /> TAP TO REVEAL</span></> : <><span className="card-category">THE DEFINITION</span><span className="card-definition">{currentCard.definition}</span><span className="card-example"><b>IN PRACTICE</b>{currentCard.example}</span></>}
                </button>
                <div className="deck-controls"><button className="icon-button" onClick={() => moveCard(-1)} aria-label="Previous flashcard"><ArrowLeft size={17} /></button><div className="deck-dots" aria-hidden="true">{flashcards.map((card, index) => <span className={index === activeCard ? 'active' : ''} key={card.term} />)}</div><button className="icon-button" onClick={() => moveCard(1)} aria-label="Next flashcard"><ArrowRight size={17} /></button></div>
              </section>

              <section className="quiz-tool" id="quiz" aria-labelledby="quiz-heading">
                <div className="tool-topline"><span className="tool-icon coral-icon"><Timer size={19} /></span><span className="tool-label">PUT IT TO THE TEST</span><span className="tool-count">{String(questions.length).padStart(2, '0')} QUESTIONS</span></div>
                <div className="tool-title"><div><span className="section-kicker">TIMED PRACTICE</span><h3 id="quiz-heading">Ready when you are.</h3></div></div>
                {quizPhase === 'intro' && <div className="quiz-intro"><div className="quiz-illustration"><span className="quiz-coin"><span>$</span></span><span className="quiz-line line-one" /><span className="quiz-line line-two" /><span className="quiz-spark">✳</span></div><p>Eight minutes. Eight questions. Instant feedback after every answer.</p><div className="quiz-facts"><span><Clock3 size={15} /> 08:00 TIMER</span><span><Target size={15} /> FINANCE BASICS</span></div><button className="primary-button quiz-start" onClick={startQuiz}>Start the quiz <ArrowRight size={16} /></button></div>}
                {quizPhase === 'active' && <div className="quiz-active"><div className="quiz-progress-line"><span>QUESTION {questionIndex + 1} <i>/ {questions.length}</i></span><span className={`timer-display${timeLeft < 60 ? ' timer-low' : ''}`}><Clock3 size={14} /> {formatTime(timeLeft)}</span></div><div className="quiz-bar"><span style={{ width: `${((questionIndex + 1) / questions.length) * 100}%` }} /></div><h4>{currentQuestion.prompt}</h4><div className="answer-list">{currentQuestion.options.map((option, index) => {const isSelected = selectedAnswer === index; const isCorrect = index === currentQuestion.answer; const answerClass = selectedAnswer === null ? '' : isCorrect ? ' answer-correct' : isSelected ? ' answer-incorrect' : ' answer-muted'; return <button className={`answer-option${answerClass}`} key={option} onClick={() => chooseAnswer(index)} disabled={selectedAnswer !== null}><span className="answer-letter">{String.fromCharCode(65 + index)}</span><span>{option}</span>{selectedAnswer !== null && isCorrect && <Check size={15} />}</button>})}</div>{selectedAnswer !== null && <div className={`answer-explanation${selectedAnswer === currentQuestion.answer ? ' is-right' : ''}`}><b>{selectedAnswer === currentQuestion.answer ? 'That’s right.' : 'Not quite.'}</b> {currentQuestion.explanation}</div>}{selectedAnswer !== null && <button className="next-question" onClick={advanceQuiz}>{questionIndex === questions.length - 1 ? 'See your score' : 'Next question'} <ArrowRight size={15} /></button>}</div>}
                {quizPhase === 'complete' && <div className="quiz-result"><div className="result-medal"><Trophy size={25} /></div><span className="section-kicker">PRACTICE COMPLETE</span><strong>{score}<small> / {questions.length}</small></strong><p>{score === questions.length ? 'Excellent work. You’re dialed in.' : score >= 5 ? 'Solid progress. Keep sharpening the details.' : 'Good first pass. Review the explanations and try again.'}</p><div className="result-score-line"><span>ACCURACY</span><b>{Math.round(score / questions.length * 100)}%</b></div><button className="primary-button quiz-start" onClick={startQuiz}><RotateCcw size={15} /> Try again</button></div>}
                <div className="quiz-footnote"><span><CheckCircle2 size={14} /> Answers explained as you go</span><span>NO PRESSURE, JUST PRACTICE</span></div>
              </section>
            </div>
          </div>
        </section>

        <section className="cluster-picker content-width" aria-labelledby="cluster-picker-title">
          <div className="cluster-picker-heading"><div><span className="section-kicker">CHOOSE YOUR EXAM</span><h2 id="cluster-picker-title">{selectedCluster.name} · 14-Day Plan</h2></div><span className="cluster-picker-note">One 14-day roadmap for each track</span></div>
          <div className="cluster-options" role="radiogroup" aria-label="DECA cluster exam">{Object.entries(window.decaClusterCourses).map(([key, course]) => {
            const shortNames: Record<string, string> = { finance: 'FIN', core: 'CORE', bma: 'MGT', entrepreneurship: 'ENT', hospitality: 'H&T', marketing: 'MKT' }
            return <button className={`cluster-option${key === selectedClusterKey ? ' is-active' : ''}`} type="button" role="radio" aria-checked={key === selectedClusterKey} onClick={() => selectCluster(key)} key={key}><span className="cluster-option-mark">{shortNames[key]}</span><span><b>{course.name}</b><small>{course.detail}</small></span></button>
          })}</div>
        </section>

        <footer className="footer content-width"><a className="brand footer-brand" href="#home"><span className="brand-mark"><BookOpen size={17} /></span><span className="brand-name">DECA <b>FINANCE LAB</b></span></a><span className="creator-credit">Created by <button className="creator-link" type="button" onClick={() => setAuthorDialogOpen(true)}>Aditya Gujjar</button></span><a href="#home" className="back-top">BACK TO TOP <ChevronDown size={14} /></a></footer>
        {authorDialogOpen && <div className="author-dialog-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setAuthorDialogOpen(false) }}><section className="author-dialog" role="dialog" aria-modal="true" aria-labelledby="author-title"><button className="dialog-close" type="button" onClick={() => setAuthorDialogOpen(false)} aria-label="Close biography">×</button><div className="author-dialog-grid"><figure className="author-portrait"><img src="mog adi.jpg" alt="Aditya Gujjar" onError={(event) => { event.currentTarget.style.display = 'none'; event.currentTarget.parentElement?.classList.add('portrait-fallback') }} /><figcaption><span>ADITYA GUJGAR</span><small>LIBERTY HIGH SCHOOL · DECA</small></figcaption></figure><article className="author-biography"><span className="section-kicker">MEET THE CREATOR</span><h2 id="author-title">Built from experience.<br />Designed for competitors.</h2><p>Aditya Gujjar is a dedicated student-athlete and active member of the DECA chapter at Liberty High School in Renton, Washington. Balancing the discipline of varsity cross-country and track with his passion for business and leadership, Aditya brings strong teamwork, analytical thinking, and competitive drive to his DECA events. Through his involvement in the program, he continues to develop practical skills in marketing, finance, and entrepreneurship while representing the Liberty community.</p><div className="author-tags"><span>STUDENT-ATHLETE</span><span>DECA MEMBER</span><span>FUTURE LEADER</span></div></article></div></section></div>}
      </main>
    </div>
  )
}

export default App
