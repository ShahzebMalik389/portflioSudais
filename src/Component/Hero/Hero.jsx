import React from 'react'
import './Hero.css'
import HeroImg from '../../assets/hero-img.png'
const Hero = () => {

const handleWhatsApp = () => {
  window.open("https://wa.me/923025217599", "_blank");
};



  return (
    <div className='hero '>
      <div className="left-hero">
        <span>Hi There!</span>
        <h2>Creative Visual Designer </h2>
        <p>Visual Storyteller & Graphic Designer | Specialized in Modern Brand Identity,
 Print Media & Social Media Assets | 3+ Years Experience</p>
      <button className='btn' onClick={handleWhatsApp}>
        Contact Me
      </button>
      </div>
      <div className="right-hero">
          <img src={HeroImg} alt="Hero" />
      </div>
      <div className="contact-small">
        <div className="gmail">
          <span>Email</span>
          <p>Kg580242@gmail.com</p>
        </div>
          <div className="phone">
          <span>Phone</span>
          <p>+92 300 1234567</p>
        </div>
          <div className="Loction">
          <span>Loction</span>
          <p>Kpk,Pakistan</p>
        </div>
        
      </div>
    </div>
  )
}

export default Hero
