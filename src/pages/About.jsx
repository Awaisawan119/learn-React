import React from 'react'
import { useContext } from 'react'
import { dataContext } from '../context/AdminContext.jsx'

const About = () => {
  const data = useContext(dataContext)
  return (
    <div>
      <h1>About Page {data}</h1>
      
    </div>
  )
}

export default About