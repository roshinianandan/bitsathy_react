import React from 'react'

function Login() {
    // const isLoggedIn = true;
    const hasMessage = true;

  return (
    <div>
      {/* {isLoggedIn ? "Welcome User!!!" :"Please login"} */}
      {hasMessage && <p>You have a new message</p>}
    </div>
  )
}

export default Login
