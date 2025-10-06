import React, {useEffect, useState} from 'react'

export default function Timer({minutes=5, onTimeUp}){
  const [secondsLeft, setSecondsLeft] = useState(minutes*60)

  useEffect(() => {
    const id = setInterval(() => {
      setSecondsLeft(s => {
        if(s <= 1){
          clearInterval(id)
          if(onTimeUp) onTimeUp()
          return 0
        }
        return s-1
      })
    }, 1000)
    return () => clearInterval(id)
  }, [])

  const mm = String(Math.floor(secondsLeft/60)).padStart(2,'0')
  const ss = String(secondsLeft%60).padStart(2,'0')

  return <div className="text-sm font-medium">Time Left: {mm}:{ss}</div>
}
