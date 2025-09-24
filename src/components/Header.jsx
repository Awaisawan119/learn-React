// import React from 'react'
// import { Link } from 'react-router-dom'

// const Header = () => {
    
//   return (
//     <div className="header p-7 px-10 bg-gray-800 text-white flex justify-between items-center">
//       <h1>Website Title</h1>
//       <nav>
//         <ul className="flex gap-10 text-lg underline">
//           <li><Link to="/">Home</Link></li>
//           <li><Link to="/about">About</Link></li>
//           <li><Link to="/contact">Contact</Link></li>
//         </ul>
//       </nav>
//     </div>
//   )
// }

// export default Header
import React from 'react'
import { useContext } from 'react'
import { dataContext } from '../context/AdminContext.jsx'

const Header = () => {
  const data = useContext(dataContext)
  return (
    <div>
      <h1>header {data} </h1>
     
    </div>
  )
}

export default Header
