import React from "react";
import "./TitleH.css";

const TitleH = ({ data }) => {
  if (!data || !data.title) return null;
  return <h2 className="title-h">{data.title}</h2>;
};


export default TitleH;
