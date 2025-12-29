'use client'
import React from 'react';
import Image from 'next/image';
import background from '@/public/backgroundProgrammer.png';
import SplitText from '../SplitText';

const handleAnimationComplete = () => {
  console.log('All letters have animated!');
};

function Home() {
  return (
    <section id='home' className='flex items-center space-x-1'>
      <div className='pl-6 md:pl-15 py-10 md:py-40 grid text-blue-800 dark:text-blue-500'>
            <SplitText
              text="Hello World!!"
              className="text-lg md:text-7xl font-semibold"
              delay={100}
              duration={0.6}
              ease="power3.out"
              splitType="chars"
              from={{ opacity: 0, y: 40 }}
              to={{ opacity: 1, y: 0 }}
              threshold={0.1}
              rootMargin="-100px"
              textAlign="start"
              onLetterAnimationComplete={handleAnimationComplete}
            />
            <SplitText
              text="I'M FUCE RAY HANDOKO"
              className="text-md md:text-6xl font-semibold"
              delay={100}
              duration={0.6}
              ease="power3.out"
              splitType="chars"
              from={{ opacity: 0, y: 40 }}
              to={{ opacity: 1, y: 0 }}
              threshold={0.1}
              rootMargin="-100px"
              textAlign="start"
              onLetterAnimationComplete={handleAnimationComplete}
            />
            <SplitText
              text="FULLSTACK WEB DEVELOPER"
              className="text-sm md:text-3xl font-semibold"
              delay={100}
              duration={0.6}
              ease="power3.out"
              splitType="chars"
              from={{ opacity: 0, y: 40 }}
              to={{ opacity: 1, y: 0 }}
              threshold={0.1}
              rootMargin="-100px"
              textAlign="start"
              onLetterAnimationComplete={handleAnimationComplete}
            />
      </div>
      <div data-aos="fade-left" className='w-40 md:w-189 md:py-20'>
        <Image 
          className='md:pr-20'
          src={background}
          alt='background'
        />
      </div>
    </section>
  )
}

export default Home