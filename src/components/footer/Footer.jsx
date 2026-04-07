import React from 'react'
import './footer.css'
//Downlode icons from react icons site
import {AiFillLinkedin} from 'react-icons/ai'
// import {AiFillGithub} from 'react-icons/ai'
import {AiOutlineTwitter} from 'react-icons/ai'
import {AiOutlineMail} from 'react-icons/ai'
import { FaGithub } from 'react-icons/fa'


const Footer = () => {
  return (
    <footer>
      <a href="#srinikethan" className='footer__logo'>SRINIKETHAN EDELLI</a>
      <ul className="permalinks">
        <li><a href="#home">HOME</a></li>
        <li><a href="#about">ABOUT</a></li>
        <li><a href="#experience">EXPERIENCE</a></li>
        {/* <li><a href="#portfolio">PORTFOLIO</a></li> */}
        <li><a href="#qualification">QUALIFICATION</a></li>
        <li><a href="#contact">CONATCT</a></li>
      </ul>
      <div className="footer__socials">
{/*         <a href="https://github.com/Achyutha-reddy"><AiFillGithub /></a> */}
        <a href="https://x.com/Rohith2413"><AiOutlineTwitter /></a>
        <a href="www.linkedin.com/in/srinikethan-edelli-6610782b7"><AiFillLinkedin /></a>
        <a href="mailto:srinikethan2413@gmail.com"><AiOutlineMail /></a>
        {/* <a href=""><SiHashnode /></a> */}
        <a href="https://github.com/"><FaGithub /></a>

      </div>
      <div className="footer__copyright">
        <small>&copy;Srinikethan. All Rights Reserved.</small>
      </div>
    </footer>
  )
}

export default Footer
