import React from "react";
import "./Destacados.css";
import { pageData } from "../../data/pagedata.js";

const Destacados = ({ data }) => {
  return (
    <section className="container-destacados">
      <h2>Destacados</h2>
      <div className="destacados-list">
        {pageData.featuredGames.map((data, index) => (
          <div className="destacados-card" key={index}>
            <img src={data.image} alt={data.title} />
            <h3>{data.title}</h3>
            <div className="info-b">
              <button className={`btn ${data.statusClass}`}>
                {data.status}
              </button>
              <span className="platform">{data.platform}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Destacados;