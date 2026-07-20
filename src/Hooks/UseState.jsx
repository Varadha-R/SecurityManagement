import React, { useState } from 'react'

const UseState = () => {
const [color,setColor] = useState('Red')
  return (
    <div>
      
      <h1>Hello this is {color} color</h1>
      <button onClick={() => setColor("Blue")}>Change Color</button>
    </div>
  )
}

export default UseState
