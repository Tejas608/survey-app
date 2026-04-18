import React from 'react';

const RatingInput = ({ maxRating = 5, value, onChange, disabled = false }) => {
  const handleClick = (rating) => {
    if (!disabled) {
      onChange(rating);
    }
  };

  return (
    <div className="rating-container">
      {[...Array(maxRating)].map((_, index) => {
        const ratingValue = index + 1;
        return (
          <button
            key={ratingValue}
            className={`rating-btn ${value === ratingValue ? 'selected' : ''}`}
            onClick={() => handleClick(ratingValue)}
            disabled={disabled}
          >
            {ratingValue}
          </button>
        );
      })}
    </div>
  );
};

export default RatingInput;