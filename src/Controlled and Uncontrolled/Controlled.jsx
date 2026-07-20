import React, { useState } from 'react'
import { useEffect } from 'react'
import axios from 'axios'
// Controlled components we should store the data in the state value
const Controlled = () => {
    const [form ,setForm ] = useState({
        email:"",
        password:""
    })

    const handleChange =(e) => {
        const {name , value  } = e.target
        setForm((prev) => ({
            ...prev,
            [name]:value
        
        }))
    }

    const handleSubmit = (e) =>{
     e.preventDefault()
        console.log(form)
        setForm({
          email:"",
          password:""
        })

    } 
    const [count,setCount] = useState(0)
    const [weather,setWeather] = useState([])
    useEffect(() => {
      const fetchData = async () => {
        try{
        const response = await axios.get("https://localhost:7199/weatherforecast")
        setWeather(response.data)
        console.log(response.data)
        }
        catch(error){
          console.log(error)  
      }
      }
      fetchData()
    },[])

  return (
  <>
  <div>
    <h1>Simple Form input</h1>

  </div>
  <div>
    <form onSubmit={handleSubmit}>
        <h1>Email</h1>
    <input type="text"
    name='email'
    value={form.email}
    onChange={handleChange} 
    />
    <h1>Password</h1>
      <input type="text"
      name='password'
    value={form.password}
    onChange={handleChange} 
    />
    <br />
    <div>

    </div>
    <br />
    <button type='submit'>Form Submit</button>

    </form>
    
  </div>
  <div>


  </div>
  <div>
    <h1>Weather Forecast</h1>
  {   weather.map((item) => (
    <div key={item.date}>
      <h2>Date: {item.date}</h2>  
      <p>Temperature: {item.temperature}</p>
    </div>
  ))}

  </div>

  <div>
    <h1>Employee Information</h1>
    display the employee information here
  </div>
  </>
  )
}

export default Controlled
