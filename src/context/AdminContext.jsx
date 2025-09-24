import React from 'react'
import { createContext } from 'react'
export const dataContext = createContext()
const user = "Awais"
const AdminContext = ({children}) => {
  return (
    <dataContext.Provider value={user}>
      <h1>Admin Context</h1>
      {children}
    </dataContext.Provider>
  )
}

export default AdminContext
