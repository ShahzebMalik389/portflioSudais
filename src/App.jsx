import { useState } from 'react'
import './App.css'
import Navbar from './Component/Navbar/Navbar.jsx'
import Hero from './Component/Hero/Hero.jsx'
import About from './Component/About/About.jsx'
import White from './Component/White/white.jsx'
import Offer from './Component/Offer/Offer.jsx'
import Tumb from './Component/Tumbnails/Tumb.jsx'
import Work from './Component/Work/Work.jsx'
function App() {
return(
  <>
  <Navbar />
 <Hero/>
<White/>
 <About/>
 <White/>
 <Offer/>
 <White/>
 <Tumb/>
 <White/>
 <Work/>
  </>
 
) 
}

export default App
