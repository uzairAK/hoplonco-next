import React from 'react';

const InfoCard = ({ icon, children, style = {} }) => {
  return (
    <div style={{
      position: 'relative',
      background: 'white',
      borderRadius: '20px',
      padding: '2rem',
      boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
      maxWidth: '420px',
      margin: '2rem auto',
      ...style
    }}>
      {/* Icon in top-left corner */}
      <div style={{
        position: 'absolute',
        top: '1rem',
        left: '1rem',
        width: '40px',
        height: '40px',
      }}>
        {icon}
      </div>

      {/* Text content */}
      <div style={{ paddingLeft: '3rem', paddingTop: '2rem' }}>
        {children}
      </div>
    </div>
  );
};

export default InfoCard;
