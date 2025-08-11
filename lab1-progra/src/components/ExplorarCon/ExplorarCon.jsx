import React from "react";
import TitleH2 from "../TitleH/TitleH.jsx";
import Description2 from "../Description2/Description2.jsx";
import Button2 from "../Button2/Button2";
import "./ExplorarCon.css";

const ExplorarCon = ({ data }) => {
  if (!data) return null;

  const { bannerImage2, title2, description2, buttonText2 } = data;

  return (
<section className="explorar-con">

  <TitleH2 data={{ title: title2 }} />

  <div className="explorar-con-banner-wrapper">
    <img
      src={bannerImage2}
      alt={title2}
      className="explorar-con-banner"
    />
  </div>

  <div className="explorar-con-content">
    <Description2 data={{ description2 }} />
    <Button2 data={{ buttonText2 }} />
  </div>
</section>

  );
};

export default ExplorarCon;
