import React from 'react'
import { meta } from '../data/metaDetails'

const Skills = () => {
  return (
    <section id="skills" className="md:px-20 px-5 py-10 flex flex-col items-start border border-sky-600 rounded-2xl md:m-20 mx-5">
      <h2 className="text-3xl font-bold mb-8">Skills</h2>

      <div className="flex flex-wrap gap-4">
        {meta.skills.map(skill => (
          <span 
            key={skill} 
            className="bg-sky-300 text-sky-950 px-4 py-2 rounded-full text-sm font-medium shadow-sm hover:scale-110 hover:bg-sky-600/90 transition-transform"
          >
            {skill}
          </span>
        ))}
      </div>
    </section>

  )
}

export default Skills