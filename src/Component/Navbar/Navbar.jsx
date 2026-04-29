import React,{useEffect,useState} from 'react'
import './Navbar.css'
import { Link } from 'react-scroll'

const Navbar = () => {

    // Handle CV download
     const handleDownload = () => {
    const link = document.createElement("a");
    link.href = "/cv.pdf";
    link.download = "cv.pdf";
    link.click();
  };



     const [Sticky,setSticky]=useState(false)
 useEffect(()=>{
  window.addEventListener('scroll',()=>{
    window.scrollY > 50 ? setSticky(true) :setSticky(false)
  })
  
 },[])
  return (
    <nav className={`navbar ${Sticky? 'dark-nav' : '' }`}>
        <div className="logo">
            <h1>Sudais GFX</h1>
        </div>
        <div className="achor">
            <ul>
                <li><Link to="hero" smooth={true} offset={0} duration={500}>Home</Link></li>
                <li><Link to="about" smooth={true} offset={-40} duration={500}>Experience</Link></li>
                <li><Link to="offer" smooth={true} offset={-40} duration={500}>Portfolio</Link></li>
                <li><Link to="tumb" smooth={true} offset={-80} duration={500}>Project</Link></li>
                <li><Link to="work" smooth={true} offset={-20} duration={500}>Services</Link></li>
            </ul>
            <button className='btn' onClick={handleDownload}>
                Download CV
            </button>
        </div>
      
    </nav>
  )
}

export default Navbar
