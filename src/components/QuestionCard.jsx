import React from 'react';
import RatingInput from './RatingInput';
import TextInput from './TextInput';

const QuestionCard = ({ question, answer, onAnswerChange }) => {
  const renderInput = () => {
    switch (question.type) {
      case 'rating':
        return (
          <RatingInput
            maxRating={question.maxRating}
            value={answer || null}
            onChange={onAnswerChange}
          />
        );
      
      case 'text':
        return (
          <TextInput
            value={answer || ''}
            onChange={onAnswerChange}
            placeholder={question.placeholder}
          />
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="question-card">
      <h2 className="question-text">{question.text}</h2>
      {renderInput()}
    </div>
  );
};

export default QuestionCard;