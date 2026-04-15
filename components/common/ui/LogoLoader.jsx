import React from "react";

const LogoLoader = () => {
    return (

        <div className="flex items-center justify-center h-full w-full">
            <div className="animate-floating">
                <img
                    src="/images/nftdark.png"
                    alt="loading"
                    width={100}
                    height={100}
                    className="opacity-90 hidden dark:block"
                />
                <img
                    src="/images/nftlight.png"
                    alt="loading"
                    width={100}
                    height={100}
                    className="opacity-90 dark:hidden"
                />
            </div>
            {/* <span className='dark:text-white text-jacarta-700 font-medium text-lg'>Please wait...</span> */}
        </div>
    );
};

export default LogoLoader;
