'use client'
import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Main from './components/Main';
import Footer from "./components/Footer";
import AOS from "aos";
import "aos/dist/aos.css";


function page() {
  useEffect(()=> {
    AOS.init({
      once:false,
      duration:800
    })
  })
  return (
    <>
    <Navbar/>
    <Main/>
    <Footer/>
    </>

  )
}

export default page