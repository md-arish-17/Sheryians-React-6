import React, { useState } from 'react'
import "./UseState.css"

const UseState = () => {

  const [score, setScore] = useState(false)
//   function handler()
//   {
//     setScore(200)
//   }
  return (
    <div className='wrapper'>
        {score.toString()}
       <div>
       <button onClick={()=>{setScore(!score)}}>Click</button>
        </div> 
    </div>
  )
}

export default UseState