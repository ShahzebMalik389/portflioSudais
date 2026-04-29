import React from 'react'
import './Offer.css'
import OfferImg from '../../assets/layout-02.jpg'
import OfferImg1 from '../../assets/pizza.jpg'
import OfferImg2 from '../../assets/mix.jpg'
import OfferImg3 from '../../assets/logo png-01-01.png'
import OfferImg4 from '../../assets/menu card.jpg'
import OfferImg5 from '../../assets/sign board.jpg'


const Offer = () => {
  return (
    <div className='offer'>
      <div className="service">
        <h2>Services I Offer</h2>
        <p>Brand Identity & Logos</p>
      </div>
      <div className="offer-img">
       <div className="left-img">
        <img src={OfferImg} alt="" />
       <img src={OfferImg3} alt="" className='pizza' />
       </div>

       <div className="right-img">
        <img src={OfferImg1} alt="" className='small1' />
        <img src={OfferImg2} alt="" className='small2' />
        <img src={OfferImg4} alt="" className='small3' />
        
    
       </div>
      </div>
    </div>
  )
}

export default Offer
