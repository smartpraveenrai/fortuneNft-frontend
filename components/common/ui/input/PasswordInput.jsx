'use client';
import React, { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { FaEyeSlash, FaEye } from 'react-icons/fa';
import ColumnDiv from '../../ColumnDiv';
import ErrorLabel from '../../ErrorLabel';

const PasswordInput = ({
  name = '',
  label,
  placeholder = '',
  register,
  validationSchema,
  error,
  value = '',
  className = '',
  onChange,
}) => {
  const [inputValue, setInputValue] = useState(value);
  const [type, setType] = useState('password');
  const pathname = usePathname();

  const hasError = !!error?.message;
  const isUserLogin = ['/login', '/forget', '/register'].some(path =>
    pathname.includes(path)
  );

  useEffect(() => {
    setInputValue(value);
  }, [value]);

  const handleTypeToggle = () =>
    setType(prev => (prev === 'password' ? 'text' : 'password'));

  const handleChange = e => {
    setInputValue(e.target.value);
    onChange?.(e);
  };

  const baseInputClasses = `
    peer h-14 w-full w-full rounded-lg border-jacarta-100 py-3 hover:ring-2 hover:ring-accent/10 focus:ring-accent dark:border-jacarta-600 dark:bg-jacarta-700 dark:text-white dark:placeholder:text-jacarta-300
    ${isUserLogin ? 'text-white' : ''}
    ${hasError ? 'border-red-500' : 'border-[#37373e]'}
    ${className}
  `;

  return (
    <ColumnDiv className="relative mb-4">
      <label
        htmlFor={name}
        className={`
          py-2 text-sm text-jacarta-700 dark:text-white pointer-events-none transition-opacity duration-200 
          ${isUserLogin ? 'text-white' : ''}
          peer-focus:opacity-0 -top-[7px]
        `}
      >
        {label}
      </label>

      <div className="">
        {register ? (
          <input
            id={name}
            type={type}
            placeholder={placeholder}
            {...register(name, { ...validationSchema })}
            className={baseInputClasses}
          />
        ) : (
          <input
            id={name}
            type={type}
            value={inputValue}
            placeholder={placeholder}
            onChange={handleChange}
            className={baseInputClasses}
          />
        )}

        <span
          className="absolute right-0 top-2/3 -translate-x-1/2 -translate-y-1/2 cursor-pointer"
          onClick={handleTypeToggle}
          aria-label="Toggle password visibility"
        >
          {type === 'password' ? (
            <FaEye className='text-jacarta-700 dark:text-white'  size={20} />
          ) : (
            <FaEyeSlash className='text-jacarta-700 dark:text-white' size={20} />
          )}
        </span>
      </div>

      

      <ErrorLabel fieldError={error} />
    </ColumnDiv>
  );
};

export default PasswordInput;
