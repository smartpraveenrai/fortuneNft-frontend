import React from 'react'
import SpinnerLoader from '../Spinner'
import LogoLoader from './LogoLoader'
export default function Loader() {
    return (
        <div className='w-full flex items-center justify-center py-24'>
            <div className='flex flex-col items-center gap-4 text-white'>
                <LogoLoader />
                <span className='dark:text-white text-jacarta-700 font-medium text-lg'>Please wait...</span>
            </div>
        </div>
    )
}
