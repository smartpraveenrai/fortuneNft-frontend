// 'use client';
// import ColumnDiv from '../../ColumnDiv';
// import ErrorLabel from '../ErrorLabel';

// import { FieldError, UseFormRegister } from 'react-hook-form';

// type Props = {
//   name: string;
//   label: string;
//   placeholder?: string;
//   rows?: number;
//   className?:string;
//   labelstyle?:string;
//   // eslint-disable-next-line @typescript-eslint/no-explicit-any
//   register?: UseFormRegister<any>;
//   // eslint-disable-next-line @typescript-eslint/no-explicit-any
//   validationSchema?: any;
//   error?: FieldError;
//   defaultValue?: string
// };
// const TextAreaInput = (props: Props) => {
//   const {
//     name,
//     placeholder,
//     register,
//     validationSchema,
//     error,
//     label,
//     rows = 4,
//     defaultValue,
//     className,
//     labelstyle
//   } = props;
//   if (register) return (
//     <ColumnDiv>
//       <label className={`pt-2 text-jacarta-700 dark:text-white text-[11px] font-normal ${labelstyle ? labelstyle : null}`}>{label}</label>
//       <textarea
//         id={name}
//         placeholder={placeholder}
//         rows={rows}
//         {...register(name, { ...validationSchema })}
//         defaultValue={defaultValue}
//         className={`p-4 focus:outline-sky-300 text-white  focus:outline-0 focus:border-[#29292f]  border-[#29292f] rounded-[8px] ${className ? className : "  border-[1px]"} `}
//       />
//       <ErrorLabel fieldError={error} />
//     </ColumnDiv>
//   );
//   else {
//     <ColumnDiv>
//       <label className="pt-2 text-jacarta-700 dark:text-white text-[11px] font-normal">{label}</label>
//       <textarea
//         id={name}
//         placeholder={placeholder}
//         rows={rows}
//         defaultValue={defaultValue}
//         className=" p-4 focus:outline-sky-300 text-white border-[1px] p-4 focus:outline-0 focus:border-[#29292f]  border-[#3d44c1] rounded-[8px]"
//       />
//       <ErrorLabel fieldError={error} />
//     </ColumnDiv>
//   }
// };

// export default TextAreaInput;



'use client';

import ColumnDiv from '../../ColumnDiv';
import ErrorLabel from '../../ErrorLabel';

import React from 'react';

const TextAreaInput = (props) => {
  const {
    name,
    placeholder,
    register,
    validationSchema,
    error,
    label,
    rows = 4,
    defaultValue,
    className,
    labelstyle
  } = props;

  if (register) {
    return (
      <ColumnDiv>
        <label
          className={`pt-2 text-jacarta-700 dark:text-white text-[11px] font-normal ${
            labelstyle || ''
          }`}
        >
          {label}
        </label>

        <textarea
          id={name}
          placeholder={placeholder}
          rows={rows}
          {...register(name, { ...validationSchema })}
          defaultValue={defaultValue}
          className={`p-4 focus:outline-0 focus:border-blue-400 text-jacarta-700 dark:text-white dark:border-jacarta-600 border-jacarta-100  rounded-[8px] bg-transparent  ${
            className ? className : ''
          }`}
        />

        <ErrorLabel fieldError={error} />
      </ColumnDiv>
    );
  }

  return (
    <ColumnDiv>
      <label className="pt-2 text-jacarta-700 dark:text-white text-[11px] font-normal">
        {label}
      </label>

      <textarea
        id={name}
        placeholder={placeholder}
        rows={rows}
        defaultValue={defaultValue}
        className="p-4 focus:outline-0 focus:border-blue-400  border-jacarta-700  rounded-[8px] text-jacarta-700 dark:text-white"
      />

      <ErrorLabel fieldError={error} />
    </ColumnDiv>
  );
};

export default TextAreaInput;
