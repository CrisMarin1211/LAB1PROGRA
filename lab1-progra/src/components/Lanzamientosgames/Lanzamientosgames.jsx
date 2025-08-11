import React from "react";
import GameCards from "../GameCards/GameCards.jsx";
import "./Lanzamientosgames.css";

const LanzamientosGames = ({ games }) => {
  return (
    <section className="games-lanzamiento">
      <div className="games-lanzaamiento-header">
        <h2 className="games-lanzamiento-title">Nuevos lanzamientos de Nintendo Switch</h2>
        <div className="divider"></div>
        <a href="#" className="games-lanzamiento-link">Ver la lista completa</a>
      </div>

      <div className="lanzamiento-grid">
        {games.map((game) => (
          <GameCards key={game.id} game={game} />
        ))}
      </div>
    </section>
  );
};


export default LanzamientosGames;
