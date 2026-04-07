import React from 'react'
import {BsLinkedin} from 'react-icons/bs'
// import {FaGithub} from 'react-icons/fa'
import {AiOutlineTwitter} from 'react-icons/ai'
// import {SiHashnode} from 'react-icons/si'
import { FaGithub } from 'react-icons/fa'

const HeaderSocials = () => {
  return (
    <div className='header__socials'>
        <a href="www.linkedin.com/in/srinikethan-edelli-6610782b7" target='_blanl'><BsLinkedin /></a>
{/*         <a href="https://github.com/Achyutha-reddy" target='_blanl'><FaGithub /></a> */}
        <a href="https://x.com/Rohith2413"><AiOutlineTwitter /></a>
        {/* <a href=""><SiHashnode /></a> */}
        <a href="https://github.com/" target="_blank" rel="noreferrer">
  <FaGithub />
</a>
    </div>
  )
}

export default HeaderSocials 
