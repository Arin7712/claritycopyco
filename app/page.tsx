import About from '@/components/About'
import CompanyLogo from '@/components/CompanyLogo'
import Hero from '@/components/Hero'
import Navbar from '@/components/Navbar'
import React from 'react'

const page = () => {
  return (
    <div>
      <Navbar/>
      <Hero/>
      <CompanyLogo/>
      <About/>
    </div>
  )
}

export default page
