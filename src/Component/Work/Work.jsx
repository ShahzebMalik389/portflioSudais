import React from 'react'
import './Work.css'
import Work1 from '../../assets/n 2.jpg'
import Work2 from '../../assets/1.jpg'
import Work3 from '../../assets/logo png-01.png'
import Work4 from '../../assets/burger 1.jpg'
import Work5 from '../../assets/small-img2.jpg'
import Work6 from '../../assets/small-img1.jpg'

const Work = () => {
  return (
    <div className='work'>
        <div className="f-work">
            <h2>Featured Work</h2>
       </div>
       <div className="f-img">
         <img src={Work1} alt="Featured Work" id='p-1' />
         <img src={Work2} alt="Featured Work" />
         <img src={Work4} alt="Featured Work" />
         <img src={Work3} alt="Featured Work"  id='p-2'/>
         
         <img src={Work5} alt="Featured Work" id='t-1' />
         <img src={Work6} alt="Featured Work"  id='t-2' />
       </div>

    </div>
  )
}

export default Work
