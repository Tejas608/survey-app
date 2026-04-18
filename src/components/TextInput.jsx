import React from 'react';

const TextInput = ({ value = '', onChange, placeholder = 'Enter your answer...', disabled = false }) => {
  const handleChange = (e) => {
    if (!disabled) {
      onChange(e.target.value);
    }
  };

  return (
    <textarea
      className="text-input"
      value={value}
      onChange={handleChange}
      placeholder={placeholder}
      rows={4}
      disabled={disabled}
    />
  );
};

export default TextInput;