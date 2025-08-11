import React from 'react';
import './HeroBanner.css';

const HeroBanner = ({ data }) => {
  return (
    <section className="hero">
      <div className="hero-inner">
        <div className="hero-image">
          <img src={data.image} alt="Portada del juego" />
        </div>

        <div className="hero-content">
            <h1 className="hero-title">
               {data.titlePart1} <br />
               {data.titlePart2}
            </h1>

          <div className="hero-cta-row">
            <button className="btn-red" type="button">
              {data.btndis}
            </button>

            <div className="esrb">
              <img src={data.esrb.img} alt="ESRB" className="esrb-img" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroBanner;