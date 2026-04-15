import React from "react";

const SpinnerLoader = () => {
  return (
    <div className="flex items-center justify-center h-full w-full">
      <div className="w-6 h-6 border-2 border-t-transparent border-white rounded-full animate-spin"></div>
    </div>
    // <div className="flex items-center justify-center h-full w-full">
    //   <div className="animate-floating">
    //     <img
    //       src="/images/nftdark.png"
    //       alt="loading"
    //       width={100}
    //       height={100}
    //       className="opacity-90 hidden dark:block"
    //     />
    //     <img
    //       src="/images/nftlight.png"
    //       alt="loading"
    //       width={100}
    //       height={100}
    //       className="opacity-90 dark:hidden"
    //     />
    //   </div>
    // </div>
  );
};

export default SpinnerLoader;
