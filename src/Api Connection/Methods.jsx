import React, { useEffect, useState } from 'react'

const Methods = () => {

    const [user,setUser] = useState(null)
    useEffect(()=> {
      fetch("https://fakestoreapi.com/products/1")
      .then((response)=>{
        setUser(response.data)
        
      })
      console.log(data)
    },[])
  return (
    <>
    <div>
      <h1>Hello</h1>
    </div>
</>
  )
}

export default Methods
