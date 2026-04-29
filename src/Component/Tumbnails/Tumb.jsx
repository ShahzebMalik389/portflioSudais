import React from 'react'
import './Tumb.css'
import Tumb2 from '../../assets/small-img2.jpg'
import Tumb1 from '../../assets/small-img1.jpg'
import Tumb3 from '../../assets/small-img3.jpg'
const Tumb = () => {
  return (
    <div className='tumb'>
      <div className="text">
        <h2>High-CTR Youtube</h2>
        <h2>Thumbnails</h2>
      </div>
      <div className="thumb-img">
        <img src={Tumb1} alt="" />
        <img src={Tumb2} alt="" />
        <img src={Tumb3} alt="" />
        

      </div>
    </div>
  )
}

export default Tumb
