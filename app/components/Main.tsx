import React from 'react';
import Home from './subComponents/Home';
import About from './subComponents/About';
import TechStack from './subComponents/TechStack';
import Project from './subComponents/Project';
import Contact from './subComponents/Contact';

function Main() {
  return (
    <main>
      <Home />
      <About />
      <TechStack />
      <Project />
      <Contact />
    </main>
  )
}

export default Main
