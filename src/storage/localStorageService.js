// Storage keys
const STORAGE_KEYS = {
  SESSIONS: 'survey_sessions',
  CURRENT_SESSION: 'current_session_id'
};

// Generate unique session ID
export const generateSessionId = () => {
  return `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

// Get all sessions
const getSessions = () => {
  const sessions = localStorage.getItem(STORAGE_KEYS.SESSIONS);
  return sessions ? JSON.parse(sessions) : {};
};

// Save sessions
const saveSessions = (sessions) => {
  localStorage.setItem(STORAGE_KEYS.SESSIONS, JSON.stringify(sessions));
};

// Create new session
export const createSession = (sessionId) => {
  const sessions = getSessions();
  sessions[sessionId] = {
    sessionId,
    answers: {},
    completed: false,
    startedAt: new Date().toISOString(),
    completedAt: null
  };
  saveSessions(sessions);
  localStorage.setItem(STORAGE_KEYS.CURRENT_SESSION, sessionId);
  return sessions[sessionId];
};

// Get session data
export const getSession = (sessionId) => {
  const sessions = getSessions();
  return sessions[sessionId] || null;
};

// Save answer for a question
export const saveAnswer = (sessionId, questionId, answer) => {
  const sessions = getSessions();
  if (sessions[sessionId]) {
    sessions[sessionId].answers[questionId] = answer;
    saveSessions(sessions);
    return true;
  }
  return false;
};

// Get answer for a question
export const getAnswer = (sessionId, questionId) => {
  const session = getSession(sessionId);
  return session ? session.answers[questionId] : null;
};

// Mark session as completed
export const markSessionCompleted = (sessionId) => {
  const sessions = getSessions();
  if (sessions[sessionId]) {
    sessions[sessionId].completed = true;
    sessions[sessionId].completedAt = new Date().toISOString();
    saveSessions(sessions);
    return true;
  }
  return false;
};

// Clear current session
export const clearCurrentSession = () => {
  localStorage.removeItem(STORAGE_KEYS.CURRENT_SESSION);
};

// Get current session ID
export const getCurrentSessionId = () => {
  return localStorage.getItem(STORAGE_KEYS.CURRENT_SESSION);
};

// Delete a session (for cleanup)
export const deleteSession = (sessionId) => {
  const sessions = getSessions();
  delete sessions[sessionId];
  saveSessions(sessions);
  if (getCurrentSessionId() === sessionId) {
    clearCurrentSession();
  }
};

// Get all answers for a session
export const getAllAnswers = (sessionId) => {
  const session = getSession(sessionId);
  return session ? session.answers : {};
};