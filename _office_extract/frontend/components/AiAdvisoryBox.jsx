import React from 'react';

function AiAdvisoryBox({ advisoryWarning, onProceed, onCancel }) {
  if (!advisoryWarning) return null; 

  const isWarning = advisoryWarning.isOutsideNormalRange;

  return (
    <div className="col-12 mt-3">
      <div className={`alert ${isWarning ? 'alert-warning border-warning' : 'alert-info border-info'} shadow-sm`}>
        
        <h5 className={`alert-heading fw-bold ${isWarning ? 'text-dark' : 'text-info'}`}>
          {isWarning ? '⚠️ AI Discount Warning' : 'AI Discount Analysis'}
        </h5>
        
        <p className="text-dark mb-2">{advisoryWarning.explanation}</p>
        <p className="text-dark mb-3">
          <small>Confidence Score: <strong>{advisoryWarning.confidenceScore}%</strong></small>
        </p>
        
        <hr className={isWarning ? 'border-warning' : 'border-info'} />
        <p className="mb-3 text-dark fw-semibold">
          {isWarning 
            ? "Do you want to proceed and override this warning?" 
            : "Do you want to confirm and submit this quotation?"}
        </p>
        
        <div className="d-flex gap-2">
          <button
            type="button"
            className={`btn fw-bold ${isWarning ? 'btn-warning text-dark' : 'btn-info text-white'}`}
            onClick={onProceed} 
          >
            {isWarning ? "Proceed Anyway" : "Confirm & Submit"}
          </button>
          <button
            type="button"
            className="btn btn-outline-dark"
            onClick={onCancel} 
          >
            Adjust Discount
          </button>
        </div>
      </div>
    </div>
  );
}

export default AiAdvisoryBox;