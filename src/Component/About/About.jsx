import React from 'react'
import './About.css'

const About = () => {
  return (
    <div className='about '>
      <div className="goal">
        <div className="im">
            <h2>Who I Am?</h2>
            <p> "Hi,I am Sudais Khan, a passionate Visual & Graphic Designer dedicated to helping
brands and creators stand out in the digital world. With over 3 years of professional
experience in the local market and on platforms like Fiverr, I specialize in high-impact
branding, premium packaging, and viral social media assets.</p>
        </div>
        <div className="my-goal">
            <h2>My Goal</h2>
            <p>My goal is simple: to combine creativity with strategy to deliver designs that don't just
look good, but actually perform. Whether it's a High-CTR YouTube Thumbnail that
drives views or a Brand Identity that tells a story, I bring technical precision (Adobe
Photoshop & Illustrator) and a keen eye for detail to every project.</p>
        </div>
      </div>
      
      <div className="info">
        <div className="left-info">
          <div className="name">
            <h2>Name</h2>
            <p>Sudais Khan</p>
          </div>
          <div className="age">
            <h2>Age</h2>
            <p>25</p>
          </div>
          <div className="from">
            <h2>From</h2>
            <p>Pakistan</p>
          </div>
        </div>
        <div className="right-info">
          <div className="key">
            <h2>Key Highlights</h2>
            <ul>
             <li>Experience: 3+ Years in Visual Design & Branding.</li>
             <li>Specialties: Logo Design, Product Packaging, & YouTube Thumbnails.</li>
             <li>Tools: Adobe Photoshop, Illustrator, InDesign, & Figma.</li>
             <li>Focus: High-qualityvisuals, Client satisfaction, & Fastturn around.</li>
            </ul>
          </div>
        </div>
      </div>

    </div>
  )
}

export default About
