import React from 'react'
import { meta } from '../data/metaDetails'

const Contact = () => {
  return (
    <section id="contact" className="w-full md:px-20 px-5 py-16 bg-white flex flex-col items-start">
  <h2 className="text-3xl font-bold mb-8">Contact Me</h2>
  
  <p className="text-gray-700 mb-6">
    {meta.contactMe}
  </p>
  
  {/* Contact info */}
  <div className="flex flex-col md:flex-row gap-6 mb-6">
    <div>
      <h3 className="font-semibold">Email</h3>
      <p className="hover-link">
        <a href={`mailto:${meta.email}`}>{meta.email}</a>
        </p>
    </div>
    <div>
      <h3 className="font-semibold">Phone</h3>
      <p className="hover-link">
        <a href={`tel:${meta.phone}`}>{meta.phone}</a>
      </p>
    </div>
  </div>
  
  {/* Contact form */}
  <form className="w-full max-w-lg flex flex-col gap-4">
    <input 
      type="text" 
      placeholder="Your Name" 
      className="border border-gray-300 rounded-lg px-4 py-2 focus-field"
    />
    <input 
      type="email" 
      placeholder="Your Email" 
      className="border border-gray-300 rounded-lg px-4 py-2 focus-field"
    />
    <textarea 
      placeholder="Your Message" 
      rows={5} 
      className="border border-gray-300 rounded-lg px-4 py-2 focus-field"
    />
    <button 
      type="submit" 
      className="bg-sky-600/80 text-white px-6 py-2 rounded-lg hover:bg-sky-600 transition"
    >
      Send Message
    </button>
  </form>
</section>

  )
}

export default Contact