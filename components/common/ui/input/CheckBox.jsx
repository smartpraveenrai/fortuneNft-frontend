'use client';
import React, { useState } from 'react';
import ColumnDiv from '../../ColumnDiv';
import ErrorLabel from '../../ErrorLabel';

const Checkbox = (props) => {
  const {
    name = '',
    label,
    register,
    validationSchema,
    error,
    value,
    onChange,
  } = props;

  const [inputValue, setInputValue] = useState(value);
  const hasError = error && error.message;

  if (register) {
    return (
      <ColumnDiv className="relative mb-4">
        <div className="flex items-center gap-4">
          <input
            id={name}
            type="checkbox"
            value={inputValue}
            {...register(name, { ...validationSchema })}
          />
          <label htmlFor={name} className="text-sm text-white">
            {label}
          </label>
        </div>
        <ErrorLabel fieldError={error} />
      </ColumnDiv>
    );
  } else {
    return (
      <ColumnDiv>
        <ColumnDiv className="relative mb-4">
          <div className="flex items-center gap-4">
            <input
              id={name}
              type="checkbox"
              value={inputValue}
              onChange={(e) => {
                setInputValue(e.target.value);
                onChange?.(e);
              }}
            />
            <label htmlFor={name} className="text-sm text-white">
              {label}
            </label>
          </div>
          <ErrorLabel fieldError={error} />
        </ColumnDiv>
      </ColumnDiv>
    );
  }
};

export default Checkbox;
