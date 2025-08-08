import React from 'react'
import { Button } from './ui/button'
import Image from 'next/image'

const Hero = () => {
  return (
    <div className='py-4 px-6 lg:px-[3rem] flex flex-col gap-6 items-center justify-center lg:pt-[10rem] md:pt-[6rem] pt-10'>
      <div className='md:max-w-3xl text-center'>
        <h1 className='font-medium md:text-5xl text-3xl'>Transform Your Words into Powerful Connections</h1>
      </div>
      <div className='max-w-2xl text-center'>
        <p className='text-sm'>At out copywriting agency, we craft compelling  narratives that resonate with your audience. Let us help you elevate your brand with words that inspire action and drive results.</p>
      </div>
      <div className='flex items-center gap-4'>
        <Button>Get Started</Button>
        <Button variant={'outline'}>Learn More</Button>
      </div>
      <Image src='/i1.jpg' alt='hero' width={1000} height={1000} className='rounded-lg mt-6'/>
    </div>
  )
}

export default Hero
