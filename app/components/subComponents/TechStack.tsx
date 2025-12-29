import LogoLoop from '@/app/LogoLoop';
import { SiReact, SiNextdotjs, SiTypescript, SiTailwindcss, SiJavascript, SiExpress, SiBootstrap, SiVite, SiPostgresql, SiMysql } from 'react-icons/si';

const techLogos = [
  { node: <SiReact />, title: "React", href: "https://react.dev" },
  { node: <SiNextdotjs />, title: "Next.js", href: "https://nextjs.org" },
  { node: <SiTypescript />, title: "TypeScript", href: "https://www.typescriptlang.org" },
  { node: <SiTailwindcss />, title: "Tailwind CSS", href: "https://tailwindcss.com" },
  {node: <SiJavascript />, title: "Javascript", href: "https://javascript.com"},
  {node: <SiExpress />, title: "Express.js", href: "https://expressjs.com"}, 
  {node: <SiBootstrap />, title: "Bootstrap", href: "https://getbootstrap.com"},
  {node: <SiVite />, title: "Vite", href: "https://vite.dev"},
  {node: <SiPostgresql />, title: "PostGreSQL", href: "https://postgresql.org"},
  {node:<SiMysql/>, title: "MySQL", href:"https://mysql.com"}
];

function TechStack() {
  return (
    <div data-aos="zoom-in" id='tech' className='px-5 md:px-15 py-5 md:py-20'>
      <h1 className='text-lg md:text-4xl text-blue-800 dark:text-blue-500 grid justify-center py-5 md:py-10 font-semibold'>Tech Stack</h1>
      <div className='h-20 relative overflow-hidden md:pr-10' >
        <LogoLoop
          logos={techLogos}
          speed={80}
          logoHeight={70}
          direction="left"
          gap={50}
          hoverSpeed={0}
          scaleOnHover
          fadeOut
          fadeOutColor="transparan"
          ariaLabel="Technology partners"
        />
      </div>
    </div>
  )
}

export default TechStack