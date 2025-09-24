import React, { useContext } from 'react'
import { dataContext } from '../context/AdminContext'

const Home= () => {
  const data = useContext(dataContext)
  return (
    <div>
      <h1>Home Page {data}</h1>
 
    </div>
  )
}

export default Home
