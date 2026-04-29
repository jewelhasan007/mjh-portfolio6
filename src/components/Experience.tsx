import { motion } from 'motion/react';
import { Briefcase, Calendar } from 'lucide-react';
import { experiences } from '../data';

export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <span className="text-primary-orange font-bold uppercase tracking-widest text-sm">Journey</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mt-2">Work History</h2>
          </motion.div>
        </div>

        <div className="relative border-l-2 border-gray-100 ml-3 md:ml-0 md:left-1/2 md:-translate-x-1/2">
          {experiences.map((exp, idx) => (
            <motion.div
              key={`${exp.company}-${idx}`}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className={`relative mb-16 md:w-1/2 ${idx % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12 md:ml-auto md:text-left'}`}
            >
              {/* Timeline dot */}
              <div className="absolute top-0 -left-[11px] md:left-auto md:right-auto w-5 h-5 bg-white border-4 border-primary-orange rounded-full z-10 md:left-1/2 md:-translate-x-1/2" />
              
              <div className="bg-gray-50 p-8 rounded-3xl border border-gray-100 hover:border-primary-orange/30 hover:shadow-xl transition-all duration-300">
                <div className={`flex items-center gap-3 mb-2 flex-wrap ${idx % 2 === 0 ? 'md:flex-row-reverse' : 'flex-row'}`}>
                  <div className="p-2 bg-orange-100 text-primary-orange rounded-lg">
                    <Briefcase size={18} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">{exp.role}</h3>
                </div>
                
                <div className={`flex items-center gap-2 mb-4 text-primary-orange/80 font-bold text-sm tracking-wide ${idx % 2 === 0 ? 'md:flex-row-reverse' : 'flex-row'}`}>
                  <span>{exp.company}</span>
                  <span className="w-1 h-1 bg-gray-300 rounded-full hidden md:block" />
                  <div className="flex items-center gap-1 text-gray-400 font-medium">
                    <Calendar size={14} />
                    {exp.period}
                  </div>
                </div>

                <ul className={`space-y-3 text-gray-600 text-sm leading-relaxed ${idx % 2 === 0 ? 'md:list-none' : 'list-none'}`}>
                  {exp.description.map((desc, i) => (
                    <li key={i} className="flex gap-3">
                      <span className={`text-primary-orange font-bold mt-1.5 shrink-0 ${idx % 2 === 0 ? 'md:hidden' : 'block'}`}>•</span>
                      {desc}
                      <span className={`text-primary-orange font-bold mt-1.5 shrink-0 hidden ${idx % 2 === 0 ? 'md:block' : 'hidden'}`}>•</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
