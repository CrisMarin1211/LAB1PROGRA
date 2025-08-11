import React from "react";
import "./NewsCard.css";

const NewsCard = ({ date, icon, image, title, description, link, size }) => {
  return (
    <article className={`news-card ${size}`}>
      <img src={image} alt={title} className="news-main-image" />

      <div className="news-content">

        <div className="news-meta">

          <img src={icon} alt="Icono" className="news-icon" />
          <span className="news-date">{date}</span>

        </div>

        <h3 className="news-title">{title}</h3>
        {description && <p className="news-description">{description}</p>}
        <a href={link} className="news-link">Leer más</a>

      </div>
    </article>
  );
};

export default NewsCard;
