import { motion } from 'motion/react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { heroContent } from '../data';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-white">
      {/* Decorative background elements */}
      <div className="absolute top-1/4 -left-20 w-64 h-64 bg-primary-orange/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-nav-green/5 rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block px-4 py-1.5 mb-6 text-sm font-bold tracking-widest text-primary-orange uppercase bg-orange-50 rounded-full border border-orange-100">
              Welcome to my world
            </span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-display font-bold text-gray-900 leading-none mb-6"
          >
            I'm <span className="text-primary-orange tracking-tight">{heroContent.name}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto mb-10 font-sans font-medium"
          >
            {heroContent.title}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-lg text-gray-500 max-w-2xl mx-auto mb-12 leading-relaxed"
          >
            {heroContent.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a 
              href={heroContent.ctaHref}
              className="group relative px-8 py-4 bg-primary-orange hover:bg-primary-orange-hover text-white rounded-full font-bold text-lg transition-all shadow-xl shadow-orange-600/20 overflow-hidden flex items-center gap-2"
            >
              <span>{heroContent.cta}</span>
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </a>
            <a 
              href={heroContent.bookingLink}
              target="_blank"
              className="px-8 py-4 bg-nav-green hover:bg-emerald-900 text-white rounded-full font-bold text-lg transition-all shadow-lg flex items-center gap-2"
            >
              Book a Call
            </a>
            <a 
              href="#contact"
              className="px-8 py-4 bg-white text-gray-900 border-2 border-gray-100 hover:border-primary-orange hover:text-primary-orange rounded-full font-bold text-lg transition-all"
            >
              Contact Me
            </a>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden md:block"
      >
        <a href="#about" className="flex flex-col items-center gap-2 text-gray-400 hover:text-primary-orange transition-colors">
          <span className="text-xs uppercase tracking-widest font-bold">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ChevronDown size={24} />
          </motion.div>
        </a>
      </motion.div>
    </section>
  );
}
