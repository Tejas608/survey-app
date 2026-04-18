import React from 'react';

const NavigationButtons = ({
  currentIndex,
  totalQuestions,
  onPrevious,
  onNext,
  onSkip,
  isLastQuestion
}) => {
  return (
    <div className="navigation-buttons">
      <button
        className="nav-btn secondary"
        onClick={onPrevious}
        disabled={currentIndex === 0}
      >
        ← Previous
      </button>
      
      <button
        className="nav-btn danger"
        onClick={onSkip}
        disabled={isLastQuestion && currentIndex === totalQuestions - 1}
      >
        Skip
      </button>
      
      <button
        className="nav-btn primary"
        onClick={onNext}
      >
        {isLastQuestion ? 'Submit' : 'Next →'}
      </button>
    </div>
  );
};

export default NavigationButtons;