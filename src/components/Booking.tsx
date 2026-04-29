import { motion } from 'motion/react';
import { InlineWidget } from 'react-calendly';
import { bookingContent } from '../data';

export default function Booking() {
  return (
    <section id="booking" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-primary-orange font-bold uppercase tracking-widest text-sm">Schedule</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mt-2">{bookingContent.title}</h2>
            <p className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
              {bookingContent.description}
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-gray-50 rounded-[2.5rem] overflow-hidden shadow-2xl border border-gray-100 min-h-[700px]"
        >
          <InlineWidget 
            url={bookingContent.calendlyUrl} 
            styles={{
              height: '700px',
              width: '100%'
            }}
          />
        </motion.div>
      </div>
    </section>
  );
}
