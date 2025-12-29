'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Light from '@/public/light.png';
import Dark from '@/public/dark.png';
import Link from 'next/link';


function Navbar() {
  const [open, setOpen] = useState(false)
  const [dark, setDark] = useState(false);

  const toggleTheme = () => {
    setDark(!dark);
    if (!dark) {
      document.documentElement.classList.add('dark')
    }
    else {
      document.documentElement.classList.remove('dark')
    };
  };

  return (
    <nav  className='flex dark:bg-gray-400 bg-gray-900 items-center px-5 gap-6 py-5 md:px-8 justify-between w-screen overflow-hidden dark:text-blue-800 text-blue-500 '>
        <div className=''>
            <span className='text-xl md:text-3xl font-semibold px-3 lg:px-10'>
              FUCE
            </span>
        </div>
        <div className='flex'>
        <button className='px-5' onClick={toggleTheme}>
          {dark ? <Image className='text-white' src={Dark} alt='Dark width' width={30} height={30}/>:<Image className='text-white' src={Light} alt='Light' width={30} height={30}/>}
        </button>
        <ul className='hidden md:flex  text-lg space-x-15 px-5 lg:pl-15 lg:pr-60'>
          <Link href={"#home"}>Home</Link>
          <Link href={"#about"}>About</Link>
          <Link href={"#tech"}>Tech Stack</Link>
          <Link href={"#project"}>My Project</Link>
          <Link href={"#contact"}>Contact</Link>
        </ul>
        <button className='space-y-1 group md:hidden px-3'>
          <div className='w-6 h-1 dark:bg-blue-800 bg-blue-500'></div>
          <div className='w-6 h-1 dark:bg-blue-800 bg-blue-500'></div>
          <div className='w-6 h-1 dark:bg-blue-800 bg-blue-500'></div>
          <ul className='w-screen bg-black pb-10 absolute -top-full right-0 duration-200 flex flex-col space-y-3 justify-end group-focus:top-0 z-40'>
            <button className='px-13 py-8 relative ml-auto'>
              <div className='w-6 h-1 absolute dark:bg-blue-800 bg-blue-500 rotate-45 '></div>
              <div className='w-6 h-1 absolute dark:bg-blue-800 bg-blue-500 -rotate-45'></div>
            </button>
            <Link className='flex justify-center w-full py-4 bg-black' href={"#home"}>Home</Link>
            <Link className='flex justify-center w-full py-4 bg-black' href={"#about"}>About</Link>
            <Link className='flex justify-center w-full py-4 bg-black' href={"#tech"}>Tech Stack</Link>
            <Link className='flex justify-center w-full py-4 bg-black' href={"#project"}>My Project</Link>
            <Link className='flex justify-center w-full py-4 bg-black' href={"#contact"}>Contact</Link>
          </ul>
        </button>
        </div>
    </nav>
  )
}

export default Navbar