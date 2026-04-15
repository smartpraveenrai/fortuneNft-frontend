'use client';
import React, { useState } from 'react';
import ColumnDiv from '../../ColumnDiv';
import ErrorLabel from '../../ErrorLabel';

const SearchInput = ({
  type = 'search',
  name = '',
  placeholder = '',
  label,
  register,
  validationSchema,
  error,
  value = '',
  className = '',
  onChange,
}) => {
  const [inputValue, setInputValue] = useState(value);
  const hasError = !!error?.message;

  const handleChange = (e) => {
    setInputValue(e.target.value);
    onChange?.(e);
  };

  if (register) {
    return (
      <ColumnDiv className="relative mb-4">
        <label
          className="py-2 text-[11px] absolute -top-[7px] left-4.25 pointer-events-none text-slate-200"
          htmlFor={name}
        >
          {label}
        </label>
        <input
          id={name}
          type={type}
          value={inputValue}
          {...register(name, { ...validationSchema })}
          className={`h-16 w-full rounded-[10px] text-white border-[1px] p-4 focus:outline-0 focus:border-[#29292f] active:border-[#8D8D94] ${
            hasError ? 'border-red-500' : 'border-[#29292f]'
          } ${className}`}
        />
        <ErrorLabel fieldError={error} />
      </ColumnDiv>
    );
  }

  return (
    <ColumnDiv>
      <label className="py-1 text-slate-200 text-sm" htmlFor={name}>
        {label}
      </label>
      <div className="relative">
        <input
          id={name}
          type={type}
          value={inputValue}
          placeholder={placeholder}
          onChange={handleChange}
          className={`h-10 border-slate-500 rounded-md w-full border-1 p-4 pl-2 mb-3 text-slate-200 focus:outline-none focus:border-[#29292f] ${className}`}
        />
      </div>
      <ErrorLabel fieldError={error} />
    </ColumnDiv>
  );
};

export default SearchInput;
