//App.jsx
import React, {useState} from 'react'
import StartPage from './pages/StartPage'
import QuizPage from './pages/QuizPage'
import ResultPage from './pages/ResultPage'

export default function App(){
  const [stage, setStage] = useState('start') // start, quiz, result
  const [answers, setAnswers] = useState({})
  const [results, setResults] = useState(null)

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      {stage === 'start' && <StartPage onStart={() => setStage('quiz')} />}
      {stage === 'quiz' && (
        <QuizPage
          answers={answers}
          setAnswers={setAnswers}
          onSubmit={(res) => { setResults(res); setStage('result') }}
        />
      )}
      {stage === 'result' && <ResultPage results={results} onRestart={() => { setAnswers({}); setResults(null); setStage('start') }} />}
    </div>
  )
}
