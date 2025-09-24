import React from 'react'
import { useContext } from 'react'
import { dataContext } from '../context/AdminContext.jsx'

const Contact   = () => {
  const data = useContext(dataContext)
  return (
    <div>
      <h1>Contact Page {data}</h1>
    </div>
  )
}

export default Contact
