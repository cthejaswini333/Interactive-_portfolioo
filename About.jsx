import React from 'react'
import './About.css'
import theme_pattern from '../../assets/theme_pattern.svg'

const About = () => {
    return (
        <div className='about'>
         <div className="about-title">
            <h1>About me </h1>
            <img src={theme_pattern} alt=""/>
            
         </div>
         <div className="about-sections">
            <div className="about-left">
                
            </div>
            <div className="about-right">
                <div className="about-para">
                    <p>Skilled in full-stack web development and problem solving, with hands-on experience in projects like expense tracker and chat applications.</p>
                    <p>Aspiring software developer with a focus on building efficient and scalable solutions."</p>
                </div>
                <div className="about-skills">
                    <div className="about-skill"> <p>HTML & CSS</p><hr style={{width:"50%"}} /></div>
                   <div className="about-skill"> <p>REACT JS</p><hr style={{width:"70%"}} /></div>
                   <div className="about-skill"> <p>JavaScript</p><hr style={{width:"60%"}} /></div>
                   <div className="about-skill"> <p>DSA</p><hr style={{width:"50%"}} /></div>
                    </div>
                </div>
            </div>
         
         <div className="about-achievements">
            <div className="about-achievement">
                <h1>No Experience</h1>
                
            </div>
            <hr/>
            <div className="about-achievement">
                <h1>5+</h1>
                <p> PROJECTS COMPLETED</p>
            </div>

         </div>
         </div>
        
    )

    
}
export default About