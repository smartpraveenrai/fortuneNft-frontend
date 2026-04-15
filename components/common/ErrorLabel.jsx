import React from 'react';

const ErrorLabel = ({ fieldError }) => (
  <label className="label text-start">
    {fieldError && (
      <span className="label-text-alt text-error text-red">{fieldError.message}</span>
    )}
  </label>
);

export default ErrorLabel;
