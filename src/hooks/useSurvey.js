import { useMemo, useState } from 'react';
import { questions } from '../data/questions';
import { localStorageService } from '../storage/localStorageService';

export function useSurvey() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState(() => localStorageService.load()?.answers ?? {});
  const [submitted, setSubmitted] = useState(false);

  const answeredCount = useMemo(
    () => Object.values(answers).filter((value) => value !== null && value !== undefined && value !== '').length,
    [answers]
  );

  const setAnswer = (questionId, answer) => {
    setAnswers((current) => ({ ...current, [questionId]: answer }));
  };

  const next = () => setCurrentIndex((current) => Math.min(current + 1, questions.length - 1));
  const back = () => setCurrentIndex((current) => Math.max(current - 1, 0));

  const submit = () => {
    localStorageService.save({ answers, submittedAt: new Date().toISOString() });
    setSubmitted(true);
  };

  const restart = () => {
    setAnswers({});
    setCurrentIndex(0);
    setSubmitted(false);
    localStorageService.clear();
  };

  return { questions, currentIndex, answers, answeredCount, submitted, setAnswer, next, back, submit, restart };
}
