import { motion } from 'motion/react';
import { ExternalLink, Github, ArrowRight } from 'lucide-react';
import { projects } from '../data';

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-primary-orange font-bold uppercase tracking-widest text-sm">Portfolio</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mt-2">Latest Projects</h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <a 
              href="https://github.com/yourusername" 
              target="_blank"
              className="flex items-center gap-2 text-gray-500 hover:text-primary-orange font-bold transition-colors uppercase tracking-widest text-sm"
            >
              See all projects <ArrowRight size={18} />
            </a>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-100"
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-nav-green/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center gap-4">
                  {project.links.github && (
                    <a 
                      href={project.links.github} 
                      className="p-3 bg-white text-nav-green rounded-full hover:bg-primary-orange hover:text-white transition-all transform translate-y-4 group-hover:translate-y-0 duration-500"
                      title="GitHub Repository"
                    >
                      <Github size={20} />
                    </a>
                  )}
                  {project.links.live && (
                    <a 
                      href={project.links.live} 
                      className="p-3 bg-white text-nav-green rounded-full hover:bg-primary-orange hover:text-white transition-all transform translate-y-4 group-hover:translate-y-0 duration-500 delay-75"
                      title="Live Preview"
                    >
                      <ExternalLink size={20} />
                    </a>
                  )}
                </div>
              </div>

              <div className="p-8">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map(tag => (
                    <span 
                      key={tag} 
                      className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 bg-gray-50 text-gray-500 rounded-md border border-gray-100"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-primary-orange transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-6">
                  {project.description}
                </p>
                <div className="flex items-center gap-2 text-primary-orange font-bold text-xs uppercase tracking-widest cursor-pointer group/link">
                  View Case Study 
                  <ArrowRight size={14} className="group-hover/link:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
