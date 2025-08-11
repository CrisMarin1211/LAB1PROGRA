import React from 'react';
import './Button2.css';


const Button2 = ({ data }) => {

  return (
    <button className="button-2" type="button">
      {data.buttonText2}
    </button>
  );
};
export default Button2;