import React, { useEffect, useState } from 'react'

const UseEffect = () => {

    const [time,setTime] = useState(new Date().toLocaleTimeString())
    useEffect(() => {
        const timer = setInterval(() => {
            setTime(new Date().toLocaleTimeString())
        },1000)
        return () => {
            clearInterval(timer)
            
        }
    },[])
  return (
    <div>
      <h1>This is useEffect example</h1>

      <h2>{time}</h2>
    </div>
  )
}

export default UseEffect
