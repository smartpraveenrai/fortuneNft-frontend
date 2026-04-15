'use client';

import React from 'react';
import ColumnDiv from '../../ColumnDiv';
import ErrorLabel from '../../ErrorLabel';
// import ErrorLabel from '../ErrorLabel';

const SelectInput = ({
  name = '',
  label = '',
  options = [],
  register,
  validationSchema,
  error,
  defaultValue = '',
  placeholder = '-- Select --',
  className = '',
  onChange,
}) => {
  const hasError = !!error?.message;

  if (register) {
    return (
      <ColumnDiv className={`relative mb-4 ${className}`}>
        <label className="pt-2 dark:text-white text-jacarta-700  text-[11px] font-light pointer-events-none">
          {label}
        </label>
        <select
          id={name}
          {...register(name, validationSchema)}
          defaultValue={defaultValue}
          className={`h-14 w-full dark:text-white text-jacarta-700  rounded-[8px] border-[1px] bg-transparent p-4 focus:outline-0 focus:border-[#29292f] border-jacarta-100 dark:border-jacarta-600 ${
            hasError ? 'border-red-500' : 'border-[#29292f]'
          }`}
        >
          <option value="">{placeholder}</option>
          {options.map((opt) => (
            <option
              className="bg-accent dark:text-white text-white "
              key={opt.value}
              value={opt.value}
            >
              {opt.label}
            </option>
          ))}
        </select>
        <ErrorLabel fieldError={error} />
      </ColumnDiv>
    );
  }

  return (
    <ColumnDiv className={`relative mb-4 ${className}`}>
      <label className="pt-2 dark:text-white text-jacarta-700  text-[11px] font-light pointer-events-none">
        {label}
      </label>
      <select
        id={name}
        defaultValue={defaultValue}
        onChange={(e) => onChange?.(e.target.value)}
        className={`h-14 w-full dark:text-white text-jacarta-700  rounded-[8px] border-[1px] bg-transparent p-4 focus:outline-0 focus:border-[#29292f] border-jacarta-100 dark:border-jacarta-600 ${
          hasError ? 'border-red-500' : 'border-[#3d44c1]'
        }`}
      >
        <option value="">{placeholder}</option>
        {options.map((opt) => (
          <option
            className="bg-[#29292f] dark:text-white text-jacarta-700 "
            key={opt.value}
            value={opt.value}
          >
            {opt.label}
          </option>
        ))}
      </select>
      <ErrorLabel fieldError={error} />
    </ColumnDiv>
  );
};

export default SelectInput;
