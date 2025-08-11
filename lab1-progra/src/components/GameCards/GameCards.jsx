import React, { useState } from "react";
import "./GameCards.css";

const GameCards = ({ game }) => {
  const [liked, setLiked] = useState(false);
  const [categoryActive, setCategoryActive] = useState(false);

  const handleLikeClick = () => {
    setLiked(!liked);
  };

  const handleCategoryClick = (e) => {
    e.preventDefault();
    setCategoryActive(!categoryActive);
  };

  return (
    <div className="game-card">
      <div className="game-card-image">
        {game.imagetopBadge && <span className="badge-top">{game.topBadge}</span>}
        <img src={game.image} alt={game.title} />
      </div>

      <div className="game-card-info">
        <h3>{game.title}</h3>
        <p className="release-date">{game.releaseDate}</p>

        {game.offer && <span className="badge-offer">{game.offer}</span>}

        {game.demo && <span className="badge-demo">Demo gratuito</span>}

        <div className="game-card-price">
          <span className="current-price">${game.price}</span>
          {game.oldPrice && <span className="old-price">${game.oldPrice}</span>}
          {game.discount && <span className="discount">-{game.discount}%</span>}
        </div>


        <div className="game-card-meta">
          <a
            href={game.categoryUrl || "#"}
            target="_blank"
            rel="noopener noreferrer"
            className={`category-btn ${categoryActive ? "active" : ""}`}
            onClick={handleCategoryClick}
          >
            <img
              src="https://pbs.twimg.com/media/GyB1TQoWcAAFnUz?format=png&name=240x240"
              alt="Ver categoría"
            />
            <span>{game.category || "Juegos"}</span>
          </a>

          <button className="cora-btn" onClick={handleLikeClick}>
            <img
              src={
                liked
                  ? "https://pbs.twimg.com/media/GyB0xvYWEAIailt?format=png&name=small"
                  : "https://pbs.twimg.com/media/GyBzPg0XYAIF7k5?format=png&name=small"
              }
              alt="Me gusta"
            />
          </button>
        </div>
      </div>
    </div>
  );
};

export default GameCards;
