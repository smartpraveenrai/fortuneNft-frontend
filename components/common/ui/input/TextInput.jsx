'use client';
import React, { useState } from 'react';
import { usePathname } from 'next/navigation';
import ColumnDiv from '../../ColumnDiv';
import ErrorLabel from '../../ErrorLabel';

const TextInput = (props) => {
  const {
    type = 'text',
    name = '',
    placeholder,
    label,
    register,
    validationSchema,
    error,
    value,
    onChange,
    authinput,
    readOnly,
  } = props;

  const [inputValue, setInputValue] = useState(value);
  const hasError = error && error.message;
  const pathname = usePathname();
  const isUserLogin = ['/login', '/forget', '/register'].some((path) =>
    pathname.includes(path)
  );

  const handleChange = (e) => {
    setInputValue(e.target.value);
    onChange?.(e);
  };

  if (register) {
    return (
      <ColumnDiv className="relative mb-6">
        {authinput ? (
          <label
            htmlFor={name}
            className={`mb-2 block font-display text-jacarta-700 dark:text-white  authlabel
              `}
          >
            {label}
          </label>
        ) : (
          <label
            htmlFor={name}
            className={`${authinput ? "absolute -top-[5px] left-3 authlabel" : ""
              } peer-focus:opacity-0 focus:text-slate-800 transition-opacity duration-200 pt-2 text-[11px] pointer-events-none text-slate-200 text-jacarta-700 dark:text-white $`}
          >
            {label}
          </label>
        )}

        <input
          id={name}
          type={type}
          value={inputValue}
          {...register(name, {
            ...validationSchema,
            onChange: (e) => handleChange(e),
          })}
          readOnly={readOnly}
          className={`w-full rounded-lg border-jacarta-100 py-3 hover:ring-2 hover:ring-accent/10 focus:ring-accent dark:border-jacarta-600 dark:bg-jacarta-700 dark:text-white dark:placeholder:text-jacarta-300
            ${isUserLogin ? "text-black" : ""} ${hasError ? "border-red-500" : "border-[#37373e]"
            }`}
        />

        <ErrorLabel fieldError={error} />
      </ColumnDiv>
    );
  } else {
    return (
      <ColumnDiv>
        <div className="relative">
          {authinput ? (
            <label
              htmlFor={name}
              className={`absolute left-3 text-[11px] text-white pointer-events-none ${inputValue ? 'opacity-0' : 'opacity-100 top-[3px]'
                }`}
            >
              {label}
            </label>
          ) : (
            <label
              htmlFor={name}
              className="py-1 text-white text-[11px] absolute -top-[0px] left-3 pointer-events-none"
            >
              {label}
            </label>
          )}

          <input
            id={name}
            type={type}
            value={inputValue}
            placeholder={placeholder}
            className="h-12 border-[#37373e] focus:outline-none focus:shadow-[0_0px_0px_0.25rem_rgba(13,110,253,0.25)] rounded-md w-full border-1 p-4 pl-2 text-white"
            onChange={(e) => {
              setInputValue(e.target.value);
              onChange?.(e);
            }}
          />
        </div>

        <ErrorLabel fieldError={error} />
      </ColumnDiv>
    );
  }
};

export default TextInput;
