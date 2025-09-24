// import './App.css' 
// import { useState } from 'react'

// // This component demonstrates two-way binding using React's useState hook.
// // Two-way binding means that the state and the UI are in sync.
// // The 'number' state is bound to the input field's value, so any changes to the state
// // are immediately reflected in the input field. Conversely, any changes made by the user
// // in the input field are captured by the onChange handler and update the state.
// // This ensures that the UI and the state always reflect the same data.

// const App = () => {
// const[number, setNumber] = useState("");
//  const submitHandler = (e) => {
//   e.preventDefault();
//   // The 'submitHandler' function is triggered when the form is submitted.
//   // The 'e.preventDefault()' method prevents the default behavior of the form submission,
//   // which is to reload the page. This is important in React applications to handle form
//   // submissions dynamically without refreshing the page.
//   // The 'console.log(number)' statement logs the current value of the 'number' state to the console.
//   // Finally, 'setNumber("")' resets the 'number' state to an empty string, clearing the input field.
//   console.log(number); 
//   setNumber("");
//  } 

//   return (
//     <div>
//       <form onSubmit={(e)=>{submitHandler(e)}} className='flex justify-center items-center flex-col mt-20'>
//         <input value={number}  onChange={(e) => { setNumber(e.target.value)}} type="text" className='px-4 rounded py-3 text-xl m-5' placeholder="Enter something..." />
//         <button type="submit" className='px-4 py-2 bg-blue-500 text-white rounded'>Submit</button>
//       </form>
//       {/* 
//         The input field's value is dynamically updated based on the 'number' state.
//         The onChange handler listens for user input and updates the 'number' state
//         with the new value entered by the user. This creates a seamless connection
//         between the state and the UI, which is the essence of two-way binding.
//       */}
//     </div>
//   )
// }

// export default App

// The 'value' attribute in the input field is used to set the current value of the input element.
// In this case, it is bound to the 'number' state, meaning the input field will always display
// the current value of 'number'. This makes the input a controlled component, as its value
// is controlled by React state.
// By using the 'value' attribute, we ensure that the input field reflects the state at all times.
// Any updates to the 'number' state will immediately update the input field's displayed value.
// This is a key aspect of two-way binding in React.
// The 'onSubmit' event listener is attached to the form, which calls the 'submitHandler' function
// when the form is submitted. This ensures that the form submission is handled programmatically.
// Each step in the code ensures that the form behaves as expected in a React environment.


// import React from 'react'
// import Card from './components/Card'




// const App = () => {
//   const user =[
    
//   {
//     "name": "Muhammad Awais",
//     "city": "Lahore",
//     "age": 22,
//     "profession": "Web Developer",
//     "profile_photo": "https://randomuser.me/api/portraits/men/11.jpg"
//   },
//   {
//     "name": "Sarah Khan",
//     "city": "Karachi",
//     "age": 25,
//     "profession": "Graphic Designer",
//     "profile_photo": "https://randomuser.me/api/portraits/women/21.jpg"
//   },
//   {
//     "name": "Ali Raza",
//     "city": "Islamabad",
//     "age": 28,
//     "profession": "Data Scientist",
//     "profile_photo": "https://randomuser.me/api/portraits/men/31.jpg"
//   },
//   {
//     "name": "Ayesha Malik",
//     "city": "Faisalabad",
//     "age": 24,
//     "profession": "Content Writer",
//     "profile_photo": "https://randomuser.me/api/portraits/women/41.jpg"
//   },
//   {
//     "name": "Bilal Ahmed",
//     "city": "Rawalpindi",
//     "age": 30,
//     "profession": "Software Engineer",
//     "profile_photo": "https://randomuser.me/api/portraits/men/51.jpg"
//   }
// ]

  

//   return (
//     <div>
//       <div className="p-10 flex flex-row gap-10 flex-wrap">
//         {user.map((user, index) => (
//           <Card
//             key={index}
//             name={user.name}
//             city={user.city}
//             age={user.age}
//             profession={user.profession}
//             photo={user.profile_photo}
//           />
//         ))}
//       </div>
//     </div>    
//   )
// }

// export default App


///////////////////////////////////////////////////////////////////////////////////////////////////////
/////////////////////////////////////////////////////////////////////////////////////////////////
////////////////////////////////////////////////////////////////////////////////////////////////
// using axios to fetch data from an API and display it in a grid layout using React and Tailwind CSS.
// The code uses the useState and useEffect hooks to manage state and side effects in the component.
// When the component mounts, it fetches data from the API and stores it in the 'data' state.
// The data is then mapped over to create a grid of images with authors' names displayed below each image.

// import axios from 'axios'
// import { useState } from 'react'
// import { useEffect } from 'react'


// const App =   () => {

//   const [data, setData] = useState([]);

//   const handleClick = async () => {
//      const response = await axios.get('https://picsum.photos/v2/list?page=2&limit=10');
//     setData(response.data);
//   }
//   useEffect(() => {
//     handleClick();
//   }, [])

//   return (
//     <div className='p-10 bg-gray-100 w-full min-h-screen'>
//       <div className='grid grid-cols-3 gap-4'>
//         {data.map((item ,index)=>{
//           return(<div key={index} className='bg-white p-4 rounded-lg'> 
//             <img  src={item.download_url} className='h-40 '/>
//            <h2 className='mt-2 text-center text-gray-700'>{item.author }</h2>
//           </div>)
//         })}
//         </div>
  
//     </div>
//   )
// }
  



// /
import React, { useContext } from 'react'
import { dataContext } from './context/AdminContext.jsx'
import Header from './components/Header.jsx'
import About from './pages/about.jsx'
import Contact from './pages/contact'

const App = () => {
  const data = useContext(dataContext)

  return (
    <div>
      <Header />
      <About />
      <Contact />
      <h1>My App {data}</h1>
    
    </div>
  )
}

export default App
