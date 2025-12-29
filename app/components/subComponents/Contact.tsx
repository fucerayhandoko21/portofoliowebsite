import React from 'react'
import { SiFacebook, SiInstagram, SiLinkedin } from 'react-icons/si';

function Contact() {

  async function handleSubmit(formData:any) {
    
    const name = formData.get('name');
    const email = formData.get('email');
    const message = formData.get('message');

    console.log({ name, email, message });
  };

  return (
    <section id='contact' className='px-5 md:px-15 py-10 grid justify-center'>
      <div data-aos="zoom-in" className='my-10 flex justify-center'>
        <h1 className='text-xl md:text-4xl text-blue-800 font-semibold'>
          Contact Me
        </h1>
      </div>
      <div data-aos="zoom-in-up" className='bg-blue-800 text-white md:w-350 md:px-15 rounded-lg'>
        <div className='py-5 px-5 grid justify-center'>
          <h2 className='grid font-semibold justify-center text-lg md:text-4xl'>
            If you would like to know more, you can contact me via:
          </h2>
          <div className='flex justify-center py-5 '>
            <a href="https://www.linkedin.com/in/fuce-ray-handoko-286316296?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" className='w-10 h-10'><SiLinkedin/></a>
            <a href="https://www.facebook.com/ray.khecilzt" className='w-10 h-10'><SiFacebook/></a>
            <a href="https://www.instagram.com/fuce_ray_handoko21?igsh=MWFlcnVqdWdlbmVvbw==" className='w-10 h-10'><SiInstagram/></a>
          </div>
          <h3 className='grid font-semibold justify-center text-lg md:text-4xl'>
            Or Send Message:
          </h3>
          <div className='flex justify-center my-10'>
          <form action="https://formsubmit.co/fuceray21@gmail.com" method='POST' className='bg-blue-700 grid justify-center md:w-150 p-7 font-semibold text:lg md:text-xl rounded-xl'>
            <div className='grid my-2'> 
              <label >Name</label>
              <input
              className='border p-2 rounded-md'
              name='name'
              type="name" 
              required/>
            </div>
            <div className='grid my-2'>
              <label htmlFor="">Email</label>
              <input 
              className='border p-2 rounded-md'
              type="email"
              name='email'
              required/>
            </div>
            <div className='grid my-2'>
              <label htmlFor="">Message</label>
              <textarea 
              className='border p-2 rounded-lg'
              name='message'
              required/>
            </div>
            <div className='flex justify-center my-2 '>
              <button type='submit' onClick={handleSubmit} className='px-10 py-1 rounded-lg bg-green-500 hover:bg-green-800'>Submit</button>
            </div>
          </form>
          </div>
        </div>
        
      </div>
    </section>
  )
}

export default Contact


     