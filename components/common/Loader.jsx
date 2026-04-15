import React from 'react'
import Image from 'next/image'

export default function Loader() {
  return (
    <div className='w-full min-h-screen flex items-center justify-center'>
      <div className='flex flex-col items-center gap-4 text-white'>
        <Image
          src="/img/nftdark.png"
          width={100}
          height={100}
          alt="Loading icon"
          className="loadinganimate"
          priority
        />
        <span className='text-[#ffc428]'>Please wait...</span>
      </div>
    </div>
  )
}
