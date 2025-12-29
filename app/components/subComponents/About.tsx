import React from 'react'
import Image from 'next/image'
import fuce from '@/public/fuce profile.jpg'

function About() {
  return (
    <section id='about' className='grid px-5 md:px-15 md:mr-15'>
      <h1 data-aos="fade-up" className='text-lg md:text-4xl grid justify-center text-blue-800 dark:text-blue-500 py-5 md:py-10 font-semibold'>About me</h1>
      
      <div data-aos="fade-right" className='flex'>
        <div className='p-4 md:p-7 rounded-l-2xl md:rounded-l-2xl rounded-t-2xl mr-2 md:mr-15 bg-green-800 md:bg-blue-900 dark:text-white'>
        <h1 className='text-sm md:text-4xl font-mono'>Hello, I'm Fuce</h1>
        <p className='text-xs md:text-2xl font-mono'>I am a web developer with a strong passion for creating interactive and efficient web applications. I enjoy working with modern web technologies, exploring new tools, and continuously improving my skills. I believe that good design and clean code go hand in hand to create great user experiences.</p>
      </div>
      <div data-aos="fade-up-left">
        <Image 
        className='rounded-lg w-70 md:w-200 md:h-70'
        src={fuce}
        alt='fuce'
        />
      </div>
      </div>
    </section>
  )
}

export default About