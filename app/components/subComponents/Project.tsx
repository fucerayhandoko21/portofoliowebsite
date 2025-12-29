import { title } from 'process';
import React from 'react';
import { SiFirefoxbrowser, SiGithub, SiLabview, SiMedium, SiTorbrowser } from 'react-icons/si';
import Image from 'next/image';
import appcrypto from "@/public/appcrypto.png";
import appcuaca from "@/public/appcuaca.png";
import portoweb from "@/public/portoweb.png";
import videobelajar from "@/public/videobelajar.png";

interface myproject {
  id:number
  title:string
  github:string
  href:string
  alt:string
};

const myproject = [
{id:1, title:"Portofolio Web", github:"https://github.com/fucerayhandoko21/portofoliowebsite",href:"/", image:portoweb, alt:"portoweb" },
{id:2, title:"App CryptoCurrency", github:"https://github.com/fucerayhandoko21/appCryptoCurrency",href:"https://app-crypto-currency-git-main-fucerayhandoko21s-projects.vercel.app/", image:appcrypto, alt:"appcrypto" },
{id:3, title:"App Cuaca", github:"https://github.com/fucerayhandoko21/Tugas2PemrogramanBebasisPerangkatBergerak-FuceRayHandoko",href:"https://tugas2-pemrograman-bebasis-perangka.vercel.app/", image:appcuaca, alt:"appcuaca" },
{id:4, title:"Video Belajar", github:"https://github.com/fucerayhandoko21/FuceRayHandoko-17034-MissionAdv2A", href:"https://fucerayhandoko-17034-missionadv1a-q.vercel.app/#", image:videobelajar, alt:"videobelajar"}
];

function Project() {
  return (
    <section id='project' className='grid px-5 md:px-15'>
      <h1 data-aos="fade-up" className='text-lg md:text-4xl grid justify-center text-blue-800 dark:text-blue-500 font-semibold my-5 md:my-15'>My Project</h1>
      <div data-aos="fade-down" className='grid grid-cols-1 md:grid-cols-3 gap-10 justify-center '>
          {myproject.map((project) => (
            <div className=' bg-black md:w-100 grid justify-center rounded-xl' key={project.id}>
              <Image
              className='w-screen rounded-t-lg'
              src={project.image}
              alt={project.alt}
              width={120}
              height={70}
              />
              <div className='px-2'>
              <h2 className='text-lg font-semibold text-blue-500'>{project.title}</h2>
              <div className='flex gap-3 py-4 justify-end'>
                <a href={project.github}><SiGithub className='md:w-7 md:h-7 w-5 h-5'/></a>
                <a href={project.href}><SiTorbrowser className='md:w-7 md:h-7 w-5 h-5'/></a>
              </div>
              </div>
            </div>
          ))}
      </div>
    </section>
  )
}

export default Project