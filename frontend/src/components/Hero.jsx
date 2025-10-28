import React from 'react'
import { Button } from './ui/button'
import smartphones from "../assets/smartphones.webp"

const Hero = () => {
  return (
    <section className='bg-linear-to-tl from-blue-600  to-purple-600 text-white py-12'>
      <div className='max-w-7xl mx-auto px-4'>
        <div className='grid md:grid-cols-2 gap-8 items-center'>
          <div>
            <h1 className='text-4xl md:text-6xl font-bold mb-4'>Latest Electronics At Best Prices</h1>
            <p className='text-xl text-blue-100 mb-6'>Discover cutting-edge technology with unbeareable deals on smartphones, laptops and more.</p>
            <div className='flex flex-col sm:flex-row gap-4'>
              <Button className="bg-white text-blue-600 cursor-pointer hover:bg-gray-300">Shop Now</Button>
              <Button variant='outline' className="text-white border-white cursor-pointer hover:bg-white hover:text-blue-600 bg-transparent">View Deals</Button>
            </div>
          </div>
          <div className='relative mt-24 ml-12'>
            <img src={smartphones} width={500} height={400} className='rounded-lg shadow-2xl' />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero