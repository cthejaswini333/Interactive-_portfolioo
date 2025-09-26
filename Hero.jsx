import React from 'react'
import './Hero.css'
import folio from '../../assets/folio.jpg'
const Hero = () => {
    return(
        <div  className='hero'>
          <img src={folio} alt=""/>
          <h1> <span>I'm Chalapati Thejaswini,</span> Software developer</h1>
          <p>I am Chalapati Thejaswini, a 3rd-year B.E. Computer Science and Engineering student at Sathyabama University.</p>
          <div className="hero-action">
            <div className="hero-connect">Connect with me</div>
            <div className="hero-resume">My Resume</div>
          </div>

        </div>
    )
}
export default Hero