import React from 'react'
import { useState } from 'react';
function Task() {
    const[show, setShow] = useState(false);
    
  return (
    <div>
      <button onClick={() => setShow(!show)}>{show ? "Logout" : "Login"}</button>
      {show ? <h2>Welcome User🤩</h2>:<h2>Please Login 🔐</h2>}
      

    </div>
  )
}

export default Task
