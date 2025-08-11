import React from 'react';
import './ButtonNews.css';

const ButtonNews = ({ text, icon }) => {
  return (
    <button className="button-news" type="button">
      {icon && <img src={icon} alt="" className="button-news-icon" />}
      {text}
    </button>
  );
};

export default ButtonNews;
