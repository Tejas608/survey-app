import React from 'react';

const SubmitDialog = ({ onConfirm, onCancel }) => {
  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h3>Submit Survey?</h3>
        <p>Are you sure you want to submit your responses? You cannot change them after submission.</p>
        <div className="modal-buttons">
          <button className="modal-btn cancel" onClick={onCancel}>
            Cancel
          </button>
          <button className="modal-btn confirm" onClick={onConfirm}>
            Confirm Submit
          </button>
        </div>
      </div>
    </div>
  );
};

export default SubmitDialog;