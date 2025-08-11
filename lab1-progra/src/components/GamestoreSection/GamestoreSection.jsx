import React from 'react';
import './GamestoreSection.css';
import ButtonD from '../ButtonD/ButtonD';
import DescriptionP from '../DescriptionP/DescriptionP.jsx';
import TitleH from '../TitleH/TitleH.jsx';

const GamestoreSection = ({ data }) => {
  const { title, bannerImage, description, buttonText } = data;

  return (
    <section className="game-store-section">
      <TitleH data={{ title }} />

      <div className="game-store-banner-wrapper">
        <img src={bannerImage} alt={title} className="game-store-banner" />
      </div>

      <div className="game-store-info">
        <DescriptionP data={{ description }} />
        <ButtonD data={{ buttonText }} />
      </div>
    </section>
  );
};

export default GamestoreSection;
