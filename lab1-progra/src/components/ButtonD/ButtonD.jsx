import React from 'react';
import './ButtonD.css';


const ButtonD = ({ data }) => {

  return (
    <button className="button-d" type="button">
      {data.buttonText}
    </button>
  );
};
export default ButtonD;