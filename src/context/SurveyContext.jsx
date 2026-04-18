import React, { createContext, useContext, useReducer, useCallback } from 'react';
import * as localStorageService from '../storage/localStorageService';
import { questions, getTotalQuestions } from '../data/questions';

// Action types
const ACTIONS = {
  INIT_SESSION: 'INIT_SESSION',
  SET_ANSWER: 'SET_ANSWER',
  NEXT_QUESTION: 'NEXT_QUESTION',
  PREV_QUESTION: 'PREV_QUESTION',
  SKIP_QUESTION: 'SKIP_QUESTION',
  SET_CURRENT_INDEX: 'SET_CURRENT_INDEX',
  COMPLETE_SURVEY: 'COMPLETE_SURVEY',
  RESET_SURVEY: 'RESET_SURVEY'
};

// Initial state
const initialState = {
  sessionId: null,
  answers: {},
  currentQuestionIndex: 0,
  totalQuestions: getTotalQuestions(),
  isCompleted: false,
  questions: questions
};

// Reducer
const surveyReducer = (state, action) => {
  switch (action.type) {
    case ACTIONS.INIT_SESSION:
      return {
        ...state,
        sessionId: action.payload.sessionId,
        answers: action.payload.answers || {},
        currentQuestionIndex: 0,
        isCompleted: false
      };
    
    case ACTIONS.SET_ANSWER:
      const newAnswers = {
        ...state.answers,
        [action.payload.questionId]: action.payload.answer
      };
      // Persist to localStorage
      if (state.sessionId) {
        localStorageService.saveAnswer(state.sessionId, action.payload.questionId, action.payload.answer);
      }
      return {
        ...state,
        answers: newAnswers
      };
    
    case ACTIONS.NEXT_QUESTION:
      if (state.currentQuestionIndex < state.totalQuestions - 1) {
        return {
          ...state,
          currentQuestionIndex: state.currentQuestionIndex + 1
        };
      }
      return state;
    
    case ACTIONS.PREV_QUESTION:
      if (state.currentQuestionIndex > 0) {
        return {
          ...state,
          currentQuestionIndex: state.currentQuestionIndex - 1
        };
      }
      return state;
    
    case ACTIONS.SKIP_QUESTION:
      if (state.currentQuestionIndex < state.totalQuestions - 1) {
        return {
          ...state,
          currentQuestionIndex: state.currentQuestionIndex + 1
        };
      }
      return state;
    
    case ACTIONS.SET_CURRENT_INDEX:
      if (action.payload.index >= 0 && action.payload.index < state.totalQuestions) {
        return {
          ...state,
          currentQuestionIndex: action.payload.index
        };
      }
      return state;
    
    case ACTIONS.COMPLETE_SURVEY:
      if (state.sessionId) {
        localStorageService.markSessionCompleted(state.sessionId);
      }
      return {
        ...state,
        isCompleted: true
      };
    
    case ACTIONS.RESET_SURVEY:
      return {
        ...initialState,
        totalQuestions: getTotalQuestions(),
        questions: questions
      };
    
    default:
      return state;
  }
};

// Context
const SurveyContext = createContext();

// Provider component
export const SurveyProvider = ({ children }) => {
  const [state, dispatch] = useReducer(surveyReducer, initialState);

  // Initialize new survey session
  const startNewSurvey = useCallback(() => {
    const sessionId = localStorageService.generateSessionId();
    localStorageService.createSession(sessionId);
    dispatch({
      type: ACTIONS.INIT_SESSION,
      payload: { sessionId, answers: {} }
    });
  }, []);

  // Set answer for current question
  const setAnswer = useCallback((questionId, answer) => {
    dispatch({
      type: ACTIONS.SET_ANSWER,
      payload: { questionId, answer }
    });
  }, []);

  // Navigate to next question
  const nextQuestion = useCallback(() => {
    dispatch({ type: ACTIONS.NEXT_QUESTION });
  }, []);

  // Navigate to previous question
  const prevQuestion = useCallback(() => {
    dispatch({ type: ACTIONS.PREV_QUESTION });
  }, []);

  // Skip current question
  const skipQuestion = useCallback(() => {
    dispatch({ type: ACTIONS.SKIP_QUESTION });
  }, []);

  // Complete survey
  const completeSurvey = useCallback(() => {
    dispatch({ type: ACTIONS.COMPLETE_SURVEY });
  }, []);

  // Reset survey
  const resetSurvey = useCallback(() => {
    dispatch({ type: ACTIONS.RESET_SURVEY });
    localStorageService.clearCurrentSession();
  }, []);

  // Get current question
  const getCurrentQuestion = useCallback(() => {
    return state.questions[state.currentQuestionIndex];
  }, [state.currentQuestionIndex, state.questions]);

  // Get current answer for the current question
  const getCurrentAnswer = useCallback(() => {
    const currentQuestion = getCurrentQuestion();
    return currentQuestion ? state.answers[currentQuestion.id] : null;
  }, [getCurrentQuestion, state.answers]);

  const value = {
    ...state,
    startNewSurvey,
    setAnswer,
    nextQuestion,
    prevQuestion,
    skipQuestion,
    completeSurvey,
    resetSurvey,
    getCurrentQuestion,
    getCurrentAnswer
  };

  return (
    <SurveyContext.Provider value={value}>
      {children}
    </SurveyContext.Provider>
  );
};

// Custom hook to use survey context
export const useSurvey = () => {
  const context = useContext(SurveyContext);
  if (!context) {
    throw new Error('useSurvey must be used within a SurveyProvider');
  }
  return context;
};