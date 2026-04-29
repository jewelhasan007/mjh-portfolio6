import { motion } from 'motion/react';
import { skills } from '../data';

export default function Skills() {
  const categories = Array.from(new Set(skills.map(s => s.category)));

  return (
    <section id="skills" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-primary-orange font-bold uppercase tracking-widest text-sm">Expertise</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mt-2">Technical Skills</h2>
            <div className="w-20 h-1.5 bg-primary-orange mx-auto mt-4 rounded-full" />
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 gap-y-12">
          {categories.map((category, catIdx) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: catIdx * 0.1 }}
              className="space-y-8"
            >
              <h3 className="text-xl font-bold text-gray-900 border-l-4 border-primary-orange pl-4 uppercase tracking-wider">
                {category}
              </h3>
              <div className="space-y-6">
                {skills
                  .filter(s => s.category === category)
                  .map((skill, idx) => (
                    <div key={skill.name}>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-gray-700 font-bold">{skill.name}</span>
                        <span className="text-primary-orange font-bold text-sm">{skill.level}%</span>
                      </div>
                      <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: idx * 0.1 }}
                          className="h-full bg-primary-orange rounded-full relative"
                        >
                          <div className="absolute inset-0 bg-white/20 animate-pulse" />
                        </motion.div>
                      </div>
                    </div>
                  ))}
              </div>
            </motion.div>
          ))}
        </div>
        
        {/* Abstract background text */}
        <div className="absolute -bottom-10 right-0 opacity-[0.03] select-none pointer-events-none hidden lg:block">
          <span className="text-[20rem] font-bold font-display leading-none">SKILLS</span>
        </div>
      </div>
    </section>
  );
}
