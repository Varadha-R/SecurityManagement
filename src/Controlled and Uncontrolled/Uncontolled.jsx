import React, { useRef } from 'react'

const Uncontolled = () => {
    const userRef = useRef(null)
    const passRef = useRef(null)

    const handleSubmit = (e) => {
e.preventDefault()
    const userName = userRef.current.value
    const password = passRef.current.value

    console.log("Submitted",{userName,password})
    userRef.current.value = ''
    }

  return (
    <>
      <div>
        <h1>This is uncontrolled components</h1>
      </div>
      <div>
        <form onSubmit={handleSubmit}>
            <label htmlFor="">Username</label>
            <input type="text"
            ref={userRef}
            defaultValue={"john"}
             />
             <br />
             <label htmlFor="">Password</label>
             <input type="text"
             ref={passRef} />
             <br />
             <button type='submit'>Submit</button>
        </form>
      </div>
    </>
  )
}

export default Uncontolled
