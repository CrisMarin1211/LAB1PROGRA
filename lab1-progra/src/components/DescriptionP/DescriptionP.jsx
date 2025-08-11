
import React from 'react';
import './DescriptionP.css';

const DescriptionP = ({ data }) => {

  return (
    <p className="descriptionP">{data.description}</p>
  );
};

export default DescriptionP;
