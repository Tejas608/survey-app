import React, { useEffect } from 'react';

const ThankYouScreen = ({ onComplete }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 5000);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="thankyou-container">
      <h1>🎉 Thank You!</h1>
      <p>Your feedback is greatly appreciated and helps us improve.</p>
      <p>Returning to welcome screen in 5 seconds...</p>
    </div>
  );
};

export default ThankYouScreen;