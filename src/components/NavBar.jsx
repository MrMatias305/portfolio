import React from 'react'
import {meta} from '../data/metaDetails'
import profile_logo from '../assets/profile-logo.png'

const NavBar = () => {

  return (
   <div className='bg-black/80 text-white flex justify-around items-center md:mx-20 mx-3 my-5 px-7 md:py-3 py-4 rounded-full'>
    <div>
       <ul className='flex md:text-xl'>
      {meta.sections.map((section) => (
        <li className='hover:bg-sky-600 py-2 md:rounded-full rounded-2xl flex-center md:w-30 w-18 md:mx-2 cursor-pointer'>
          <a href={section.link}>{section.title}</a>
        </li>
      ))}
      
    </ul>
    </div>

    <div className='bg-sky-600 rounded-full'>
        <img src={profile_logo} alt="profile-logo" className='md:w-20 w-10' />
      </div>
   
    
   </div>
    
  )
}

export default NavBar