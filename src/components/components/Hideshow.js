import React, { useState } from 'react'
function Hideshow() {
    //Creating a state variable
    const[show, setShow] = useState(false);
  return (
    <div>
      <button onClick={() => setShow(!show)}>{show ? "Hide" : "Show"}</button>
      {show && <p>Hello MERN stack students</p>}
    </div>
  )
}

export default Hideshow
