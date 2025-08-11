import React from "react";
import GameCards from "../GameCards/GameCards.jsx";
import "./GameSection.css";

const GameSection = ({ data }) => {
  return (
    <section className="games-section">
      <div className="games-section-header">
        <h2 className="games-section-title">Los más vendidos de Nintendo Switch</h2>
        <div className="divider"></div>
        <a href="#" className="games-section-link">Ver la lista completa</a>
      </div>

      <div className="games-grid">
        {data.map((game) => (
          <GameCards key={game.id} game={game} />
        ))}
      </div>
    </section>
  );
};

export default GameSection;
