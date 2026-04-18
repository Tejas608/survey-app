export const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

export const isAnswered = (value) => {
  if (Array.isArray(value)) {
    return value.length > 0;
  }

  if (typeof value === 'string') {
    return value.trim().length > 0;
  }

  return value !== null && value !== undefined;
};
