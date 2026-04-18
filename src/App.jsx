import React from 'react';
import { SurveyProvider, useSurvey } from './context/SurveyContext';
import WelcomeScreen from './screens/WelcomeScreen';
import SurveyScreen from './screens/SurveyScreen';
import ThankYouScreen from './screens/ThankYouScreen';

const AppContent = () => {
  const { 
    sessionId, 
    isCompleted, 
    startNewSurvey, 
    resetSurvey 
  } = useSurvey();

  // Determine which screen to show
  const renderScreen = () => {
    // No active session - show welcome
    if (!sessionId && !isCompleted) {
      return <WelcomeScreen onStart={startNewSurvey} />;
    }
    
    // Survey completed - show thank you
    if (isCompleted) {
      return <ThankYouScreen onComplete={resetSurvey} />;
    }
    
    // Active survey - show survey questions
    if (sessionId && !isCompleted) {
      return <SurveyScreen />;
    }
    
    // Fallback to welcome
    return <WelcomeScreen onStart={startNewSurvey} />;
  };

  return (
    <div className="app">
      {renderScreen()}
    </div>
  );
};

function App() {
  return (
    <SurveyProvider>
      <main className="app-shell">
        <AppContent />
      </main>
    </SurveyProvider>
  );
}

export default App;