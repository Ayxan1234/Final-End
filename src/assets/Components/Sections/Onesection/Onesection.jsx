import React from 'react'
import"./onesection.css"
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

const Onesection = () => {
  return (
    <>
      <div id="carouselExample" className="carousel slide">
        <div className="carousel-inner">
          <div className="carousel-item active">
            <div className="carouselitem">
              <h1>FAN FAVE LIPPIES IN NEW,SUPER RICH COLORS</h1>
              <button>DISCOVER NOW</button>
            </div>
            <img
              src="https://ld-wp73.template-help.com/woocommerce/prod_16812/v4/wp-content/uploads/2020/02/smart-slide01.jpg"
              className=""
              alt="Slide 1"
            />
          </div>
          <div className="carouselitem">
            <div className="carousel-item">
              <div className="carouselitem1">
                <h1>BEST MAKEUP SECRETS & LOOKS FOR A DATE NIGHT</h1>
                <button>DISCOVER NOW</button>
                <img
                  src="https://ld-wp73.template-help.com/woocommerce/prod_16812/v4/wp-content/uploads/2020/02/smart-slide02.jpg"
                  className=""
                  alt="Slide 2"
                />
              </div>
            </div>
          </div>
          <div className="carouselitem">
            <div className="carousel-item">
              <div className="carouselitem2">
                <h1>BEST TIPS TO ACHIEVE PERFECT WINTER FACE</h1>
                <button>DISCOVER NOW</button>
                <img
                  src="https://ld-wp73.template-help.com/woocommerce/prod_16812/v4/wp-content/uploads/2020/02/slide02_upd-1-2.png"
                  className=""
                  alt="Slide 3"
                />
              </div>
            </div>
          </div>
        </div>

        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#carouselExample"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Previous</span>
        </button>

        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#carouselExample"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>

    </>
  )
}

export default Onesection