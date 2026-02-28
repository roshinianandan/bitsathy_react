import React from 'react'
import { useState } from 'react';

function ThemeToggle() {
    const[isDarkMode, setisDarkMode] = useState(false);

    const toggleTheme = () => {
        setisDarkMode(!isDarkMode);
    }

    const themeStyle = {
        backgroundColor: isDarkMode ? '#333' : '#fff',
        color: isDarkMode ? '#fff' :'#333',
        minHeight: '100vh',
        padding: '20px'

    }

    const buttonStyle = {
        padding: '10px',
        background: isDarkMode ? '#666' : '#0000ff',
        color: 'white',
        border: 'none' ,
        borderRadius: '5px',
        cursor: 'pointer'

    }

  return (
    <div style ={themeStyle}>
      <h2>{isDarkMode ? 'Dark Mode' : 'Light Mode' }</h2>
      <button style={buttonStyle} onClick={toggleTheme} >Switch to {isDarkMode ? 'Light' : 'Dark'}</button>
    </div>
  )
}

export default ThemeToggle