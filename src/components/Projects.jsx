import React from 'react'
import { meta } from '../data/metaDetails'

const Projects = () => {
  return (
    <section id="projects" className="border-style md:px-20 px-5 py-16 bg-gray-50">
  <h2 className="text-3xl font-bold mb-8">Projects</h2>

  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

    {meta.projects.map((project, index) => (
      <div key={index} className="shadow-lg rounded-lg p-6 flex flex-col justify-between hover:scale-105 transition-transform">
        <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
        <p className="text-gray-700 mb-4">{project.description}</p>
        <a href={project.link} className="text-sky-600 font-medium hover:underline">
          View Project
        </a>
      </div>
    ))}
  </div>
</section>

  )
}

export default Projects