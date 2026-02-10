import React from 'react';

const Owl = ({ image, description }) => {
  return (
    <div className="owl-card">
      <img src={image} alt="Un hibou" style={{ width: '200px', borderRadius: '10px' }} />
      <p>{description}</p>
    </div>
  );
};

export default Owl;