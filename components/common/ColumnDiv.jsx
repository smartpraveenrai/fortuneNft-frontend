import React from 'react';

const ColumnDiv = ({
  children,
  centered = false,
  evenlySpaced = false,
  className = '',
  ...props
}) => {
  return (
    <div
      className={`flex flex-col  ${className} ${
        evenlySpaced ? 'justify-around' : ''
      } ${centered ? 'justify-center' : ''}`}
      {...props}
    >
      {children}
    </div>
  );
};

export default ColumnDiv;
