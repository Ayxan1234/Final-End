import React from 'react'
import "./sevensection.css"
import { CiShoppingTag } from "react-icons/ci";
import { PiGift } from "react-icons/pi";
import { VscPercentage } from "react-icons/vsc";

const Sevensection = () => {
  return (
    <>
       <hr />
    <div className="shoppingcard">
        <div className="cardname">
            <CiShoppingTag />
          <div className='limited'>
              <h4>40% off — code: letsparty</h4>
            <span>LIMITED TIME ONLY.</span>
          </div>
        </div>

                <div className="cardname">
            <PiGift />
          <div className='limited'>
              <h4>Free 48hr standart delivery</h4>
            <span>LIMITED TIME ONLY. SHOP NOW!</span>
          </div>
        </div>

                <div className="cardname">
            <VscPercentage />
          <div className='limited'>
              <h4>10% student discount</h4>
            <span>EXCLUDES SALE. SHOP NOW!</span>
          </div>
        </div>
    </div>
    </>
  )
}

export default Sevensection