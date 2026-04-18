import React, { useState } from 'react';
import QuestionCard from '../components/QuestionCard';
import NavigationButtons from '../components/NavigationButtons';
import ProgressBar from '../components/ProgressBar';
import SubmitDialog from './SubmitDialog';
import { useSurvey } from '../context/SurveyContext';

const SurveyScreen = () => {
  const {
    currentQuestionIndex,
    totalQuestions,
    getCurrentQuestion,
    getCurrentAnswer,
    setAnswer,
    nextQuestion,
    prevQuestion,
    skipQuestion,
    completeSurvey
  } = useSurvey();

  const [showSubmitDialog, setShowSubmitDialog] = useState(false);
  
  const currentQuestion = getCurrentQuestion();
  const currentAnswer = getCurrentAnswer();
  const isLastQuestion = currentQuestionIndex === totalQuestions - 1;

  const handleAnswerChange = (answer) => {
    if (currentQuestion) {
      setAnswer(currentQuestion.id, answer);
    }
  };

  const handleNext = () => {
    if (isLastQuestion) {
      setShowSubmitDialog(true);
    } else {
      nextQuestion();
    }
  };

  const handleConfirmSubmit = () => {
    setShowSubmitDialog(false);
    completeSurvey();
  };

  const handleCancelSubmit = () => {
    setShowSubmitDialog(false);
  };

  if (!currentQuestion) {
    return null;
  }

  return (
    <>
      <div className="survey-container">
        <ProgressBar current={currentQuestionIndex + 1} total={totalQuestions} />
        
        <QuestionCard
          question={currentQuestion}
          answer={currentAnswer}
          onAnswerChange={handleAnswerChange}
        />
        
        <NavigationButtons
          currentIndex={currentQuestionIndex}
          totalQuestions={totalQuestions}
          onPrevious={prevQuestion}
          onNext={handleNext}
          onSkip={skipQuestion}
          isLastQuestion={isLastQuestion}
        />
      </div>
      
      {showSubmitDialog && (
        <SubmitDialog
          onConfirm={handleConfirmSubmit}
          onCancel={handleCancelSubmit}
        />
      )}
    </>
  );
};

export default SurveyScreen;