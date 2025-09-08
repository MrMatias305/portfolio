import React from 'react'
import profile from '../assets/profile-pic.png'
import {meta} from '../data/metaDetails'
import { StarIcon } from "@heroicons/react/24/solid";


const Hero = () => {
  return (
    <div className='py-5'>
      <div className='mb-10'>
        <div className='border md:w-40 w-30 py-2 m-auto text-center rounded-full border-sky-900 bg-sky-50 hover:bg-sky-600 hover:text-white'>
          Hello
        </div>
        
        <div className='md:text-5xl text-4xl w-100 text-center m-auto md:pt-7 pt-5'>
          I'm <span className='text-sky-600'>{meta.name}</span>,
        </div>

        <div className='md:text-5xl text-4xl w-100 text-center m-auto md:py-7 py-3'>
          {meta.profession}
        </div>
      </div>

      <div className='flex md:h-150 h-100 bg-gray-900'>
        <div className='w-[33.3vw] md:px-5 px-2 flex items-center md:text-4xl text-xl text-white'>
          {meta.description}
        </div>

        <div className='w-[33.3vw] flex justify-center items-baseline-last'>
          <div className='position: absolute md:w-[30vw] w-[40vw] md:h-[30vw] h-[40vw] rounded-full m-25 overflow-hidden bg-amber-300'>
            <img src={profile} alt="" className='-my-7' />
          </div>
          <div className='w-50 border border-sky-600 p-1 m-5 text-white rounded-full z-10'>
            <div className='bg-sky-600 hover:bg-amber-300 hover:text-sky-600 px-5 py-2 rounded-full text-center transition'>
              Portfolio
            </div>
          </div>
        </div>

        <div className='w-[33.3vw] md:px-20 px-5 right-justify'>
          <div className='flex'>
            {[...Array(5)].map((_, i) => (
          <StarIcon key={i} className="md:w-7 w-5 text-yellow-400" />
          ))}
          </div>
          <div className='md:text-4xl text-3xl text-amber-300'>0 Years</div>
          <div className='text-white'>Experience</div>
        </div>

      </div>
    </div>
  )
}

export default Hero
