import React, { useContext } from 'react'
import { textContent } from './Login'



const HomePage = () => {
    const {user} = useContext(textContent)
  return (
    <div>
      <h1>Hello {user.name}</h1>
    </div>
  )
}

export default HomePage
