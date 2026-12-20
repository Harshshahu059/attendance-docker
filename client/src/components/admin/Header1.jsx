import React from 'react'
import "./style/header1.css"

function Header1({title, subtitle}) {
  const currentDate = new Date().toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
  return (
    <header className="header1">
        <div className="header1-top">
         <div  className='header1-das'>
           <h1>{title}</h1>
           <p>{subtitle}</p>
         </div>
          <span className="header1-date-badge">📅 {currentDate}</span>
        </div>
    </header>
  )
}

export default Header1