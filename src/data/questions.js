export const questions = [
  {
    id: 'q1',
    type: 'rating',
    text: 'How satisfied are you with our products?',
    minRating: 1,
    maxRating: 5,
    required: false,
  },
  {
    id: 'q2',
    type: 'rating',
    text: 'How fair are the prices compared to similar retailers?',
    minRating: 1,
    maxRating: 5,
    required: false,
  },
  {
    id: 'q3',
    type: 'rating',
    text: 'How satisfied are you with the value for money of your purchase?',
    minRating: 1,
    maxRating: 5,
    required: false,
  },
  {
    id: 'q4',
    type: 'rating',
    text: 'On a scale of 1-10 how would you recommend us to your friends and family?',
    minRating: 1,
    maxRating: 10,
    required: false,
  },
  {
    id: 'q5',
    type: 'text',
    text: 'What could we do to improve our service?',
    placeholder: 'Please share your suggestions...',
    required: false,
  },
];

export const getTotalQuestions = () => questions.length;