import React from 'react';

const WelcomeScreen = ({ onStart }) => {
  return (
    <div className="welcome-container">
      <h1>👋 Welcome to Our Store!</h1>
      <p>We value your feedback. Please take a moment to complete our survey.</p>
      <button className="start-btn" onClick={onStart}>
        Start Survey →
      </button>
    </div>
  );
};

export default WelcomeScreen;