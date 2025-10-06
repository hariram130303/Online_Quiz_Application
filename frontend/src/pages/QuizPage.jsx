//QuizPage.jsx
import React, {useEffect, useState} from 'react'
import axios from 'axios'
import Timer from '../components/Timer'

export default function QuizPage({answers, setAnswers, onSubmit}){
  const [questions, setQuestions] = useState([])
  const [index, setIndex] = useState(0)
  const [loading, setLoading] = useState(true)
  const [timeUp, setTimeUp] = useState(false)

  useEffect(() => {
    axios.get('http://localhost:5000/questions').then(r => {
      setQuestions(r.data)
      setLoading(false)
    }).catch(err => {
      console.error(err)
      setLoading(false)
    })
  }, [])

  useEffect(() => {
    if(timeUp && questions.length){
      handleSubmit()
    }
  }, [timeUp])

  if(loading) return <div>Loading...</div>
  if(!questions.length) return <div>No questions found.</div>

  const q = questions[index]

  const handleOption = (optIndex) => {
    setAnswers({...answers, [q.id]: optIndex + 1})
  }

  const handleSubmit = () => {
    axios.post('http://localhost:5000/submit', {answers})
      .then(res => onSubmit(res.data))
      .catch(err => { console.error(err); alert('Submission failed') })
  }

  return (
    <div className="w-full max-w-xl bg-white p-6 rounded shadow">
      <div className="flex justify-between items-center mb-4">
        <h2 className="font-semibold">Question {index+1} / {questions.length}</h2>
        <Timer minutes={5} onTimeUp={() => setTimeUp(true)} />
      </div>

      <div className="mb-4">
        <p className="mb-3 font-medium">{q.text}</p>
        <div>
          {q.options.map((opt, i) => (
            <button
              key={i}
              onClick={() => handleOption(i)}
              className={`block w-full text-left p-3 mb-2 border rounded ${answers[q.id] === i+1 ? 'bg-blue-100' : ''}`}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>

      <div className="flex justify-between">
        <button disabled={index===0} onClick={() => setIndex(index-1)} className="px-3 py-2 bg-gray-200 rounded disabled:opacity-50">Previous</button>
        {index === questions.length - 1 ? (
          <button onClick={handleSubmit} className="px-3 py-2 bg-green-600 text-white rounded">Submit</button>
        ) : (
          <button onClick={() => setIndex(index+1)} className="px-3 py-2 bg-blue-600 text-white rounded">Next</button>
        )}
      </div>
    </div>
  )
}
