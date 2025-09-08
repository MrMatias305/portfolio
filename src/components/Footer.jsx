import React from 'react'
import { meta } from '../data/metaDetails'

const Footer = () => {
  return (
    <footer className="w-full bg-gray-900 text-gray-200 py-8 px-5 md:px-20">
  <div className="flex flex-col md:flex-row justify-between items-center">
    
    <div className="text-xl font-bold mb-4 md:mb-0">
      {meta.fullName}
    </div>
    
    {/* Navigation Links */}
    <div className="flex gap-6 mb-4 md:mb-0">
      <a href="#about" className="footer-link">About</a>
      <a href="#skills" className="footer-link">Skills</a>
      <a href="#projects" className="footer-link">Projects</a>
      <a href="#contact" className="footer-link">Contact</a>
    </div>
    
    {/* Social Icons */}
    <div className="flex gap-4">
      {meta.socialMedia.map((media) => (
        <a href={media.link} className='footer-link'>{media.title}</a>
      ))}
    </div>
  </div>

  <div className="mt-6 text-center text-gray-400 text-sm">
    &copy; {new Date().getFullYear()} {meta.fullName}. All rights reserved.
  </div>
</footer>

  )
}

export default Footer