import { motion } from 'motion/react';
import { aboutContent } from '../data';
import { User, Code, Palette } from 'lucide-react';

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section id="about" className="py-24 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] bg-gray-200 rounded-3xl overflow-hidden shadow-2xl relative group">
              <img 
                src="https://picsum.photos/seed/portrait/800/1000" 
                alt="Profile" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-primary-orange/20 mix-blend-multiply opacity-30 group-hover:opacity-0 transition-opacity" />
            </div>
            
            {/* Experience batch */}
            <div className="absolute -bottom-6 -right-6 md:right-10 bg-nav-green text-white p-8 rounded-2xl shadow-xl border-4 border-white">
              <span className="block text-4xl font-bold font-display">5+</span>
              <span className="text-sm font-medium tracking-wide uppercase opacity-80">Years Experience</span>
            </div>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div variants={itemVariants} className="mb-4">
              <span className="text-primary-orange font-bold uppercase tracking-widest text-sm">Introduction</span>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mt-2 mb-8">
                {aboutContent.title}
              </h2>
            </motion.div>

            <div className="space-y-6 mb-10">
              {aboutContent.paragraphs.map((p, idx) => (
                <motion.p 
                  key={idx} 
                  variants={itemVariants}
                  className="text-lg text-gray-600 leading-relaxed"
                >
                  {p}
                </motion.p>
              ))}
            </div>

            <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-sm border border-gray-100">
                <div className="p-3 bg-orange-50 text-primary-orange rounded-lg">
                  <Code size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Developer</h4>
                  <p className="text-sm text-gray-500">Writing clean, modular code</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-sm border border-gray-100">
                <div className="p-3 bg-emerald-50 text-nav-green rounded-lg">
                  <Palette size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Designer</h4>
                  <p className="text-sm text-gray-500">User-centric UI/UX philosophy</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
