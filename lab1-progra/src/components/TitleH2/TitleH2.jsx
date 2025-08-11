import React from "react";
import "./TitleH2.css";

const TitleH2 = ({ data }) => {
  if (!data || !data.title) return null;
  return <h2 className="explorar-title">{data.title}</h2>;
};


export default TitleH2;
