import React from 'react'
import './about.css'
import ME from '../../assets/Rohith.jpeg'
import {FaAward} from 'react-icons/fa'
import {VscFolderLibrary} from 'react-icons/vsc'

const About = () => {
  return (
    <section id='about'>
      <h5>GET TO KNOW</h5>
      <h2>ABOUT ME</h2>

      <div className="container about__container">
        <div className="about__me">
          <img src={ME} alt="About" />
        </div>
        <div className="about__content">
          <div className="about__cards">
            <article className='about__card'>
              <FaAward  className='about__icon'/>
              <h5>EXPERIENCE</h5>
              <small>FRESHER</small>
            </article>
            {/* <article className='about__card'>
              <FiUser  className='about__icon'/>
              <h5>Clients</h5>
              <small>30+</small>
            </article> */}
            <article className='about__card'>
              <VscFolderLibrary  className='about__icon'/>
              <h5>PROJECTS</h5>
              <small>2 PROJECTS</small>
            </article>
          </div>
          <p>I am a passionate Data Science enthusiast with a strong foundation in Python, Pandas, NumPy, and Machine Learning. I enjoy working with real-world data, performing data analysis, and building predictive models to solve practical problems.

I have developed projects like Train Route Analysis, where I predicted journey duration using Linear Regression and handled real-world challenges such as data cleaning and time-based inconsistencies.

In addition to Data Science, I have basic knowledge of Full Stack Development using HTML, CSS, JavaScript, React, and Django. I am also familiar with tools like Git and SQL for efficient development and data management.

I am highly motivated to continuously learn and apply my skills to build impactful and data-driven solutions.
            </p>
            <a href="#contact" className='btn btn-primary'>LET's CONNECT</a>
        </div>
      </div>

    </section>
  )
}

export default About