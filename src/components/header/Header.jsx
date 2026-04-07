import React from 'react'
import './header.css'
import CTA from './CTA'
import ME from '../../assets/R2R.png'
import HeaderSocial from './HeaderSocials'
const Header = () => {
  return (
    
    <header>
      <div className="container header__container">
        <h5>HELLO I'm</h5>
        <h1>SRINIKETHAN EDELLI</h1>
        <h5 class ='text-light' >DATASCIENCE ENTHUSIAST</h5>
        <CTA />
        <HeaderSocial />

        <div className="me">
          <img src={ME} alt="me" />
        </div>

        <a href="#contact" className='scroll__down'>SCROLL DOWN</a>
      </div>
    </header>
  )
}

export default Header