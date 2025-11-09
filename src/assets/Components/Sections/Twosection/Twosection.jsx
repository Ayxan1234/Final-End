import React from 'react'
import "./twosection.css"

const Twosection = () => {
  return (
    <>
      <div className="mainsection">
        <div className="coresection">
          <div className="facemakeup">
            <h1>FACE</h1>
            <h2>MAKEUP</h2>
            <div className="line">
          </div>
        </div>
        <div className="eyemakeup">
          <h1>EYE</h1>
          <h2>MAKEUP</h2>
          <div className="line"></div>
        </div>
      </div>


      <div className="coresectiontwo">
        <div className="lipmakeup">
          <h1>LIP</h1>
          <h2>MAKEUP</h2>
          <div className="line"></div>
        </div> <div className="kitsmakeup">
          <h1>GIFT SETS</h1>
          <h2>MAKEUP KITS</h2>
          <div className="line"></div>
        </div>
      </div>
    </div >

    </>
  )
}

export default Twosection