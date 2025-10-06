//StartPage.jsx
import React from 'react'

export default function StartPage({onStart}){
  return (
    <div className="w-full max-w-md bg-white p-6 rounded shadow text-center">
      <h1 className="text-2xl font-bold mb-4">Welcome to the Quiz</h1>
      <p className="mb-6">You will see one question at a time. Good luck!</p>
      <button onClick={onStart} className="px-4 py-2 bg-blue-600 text-white rounded">Start Quiz</button>
    </div>
  )
}
