import Image from 'next/image'
import React from 'react'

const About = () => {
  return (
    <div className='px-6 lg:px-[16rem] flex md:flex-row flex-col gap-6 items-center justify-between pt-[6rem]'>
      <div className='flex flex-col gap-6 md:w-[50%]'>
        <h1 className='text-4xl font-medium'>Empowering brands with compelling copy that drives results and builds connections.</h1>
        <p>At our agency we believe in the power of words to transform ideas into action. Our mission is to craft persuasive narratives that resonate with your audience, reflecting our core values of creativity, integrity and collaboration.</p>
      </div>
      <div className='md:w-[50%] flex justify-end'>
        <Image src='/i2.webp' alt='about' width={500} height={800}/>
      </div>
    </div>
  )
}

export default About
