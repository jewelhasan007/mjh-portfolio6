import { motion } from 'motion/react';
import { Mail, MapPin, Send, Github, Linkedin, Twitter } from 'lucide-react';
import { contactInfo } from '../data';

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-gray-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-primary-orange font-bold uppercase tracking-widest text-sm">Get In Touch</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mt-2">Let's Connect</h2>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Contact Information</h3>
            <p className="text-gray-600 mb-10 text-lg">
              Have a project in mind or just want to chat? Feel free to reach out. 
              I'm always open to discussing new opportunities and creative ideas.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 bg-white shadow-md rounded-2xl flex items-center justify-center text-primary-orange group-hover:bg-primary-orange group-hover:text-white transition-all duration-300">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Email</p>
                  <a href={`mailto:${contactInfo.email}`} className="text-xl font-bold text-gray-900 hover:text-primary-orange transition-colors">
                    {contactInfo.email}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 bg-white shadow-md rounded-2xl flex items-center justify-center text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-all duration-300">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Location</p>
                  <p className="text-xl font-bold text-gray-900">{contactInfo.location}</p>
                </div>
              </div>
            </div>

            <div className="mt-12">
              <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-6">Social Profiles</p>
              <div className="flex gap-4">
                {contactInfo.socials.map((social) => (
                  <a
                    key={social.platform}
                    href={social.url}
                    target="_blank"
                    className="w-12 h-12 bg-white shadow-sm border border-gray-100 rounded-xl flex items-center justify-center text-gray-600 hover:text-white hover:bg-primary-orange hover:shadow-orange-200 transition-all transform hover:-translate-y-1"
                  >
                    {social.platform === 'GitHub' && <Github size={20} />}
                    {social.platform === 'LinkedIn' && <Linkedin size={20} />}
                    {social.platform === 'Twitter' && <Twitter size={20} />}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white p-8 md:p-10 rounded-[2.5rem] shadow-xl shadow-gray-200/50 border border-gray-100"
          >
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2 ml-1">Name</label>
                  <input 
                    type="text" 
                    placeholder="Your Name"
                    className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary-orange/20 focus:border-primary-orange transition-all font-medium"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2 ml-1">Email</label>
                  <input 
                    type="email" 
                    placeholder="your@email.com"
                    className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary-orange/20 focus:border-primary-orange transition-all font-medium"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2 ml-1">Subject</label>
                <input 
                  type="text" 
                  placeholder="Inquiry"
                  className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary-orange/20 focus:border-primary-orange transition-all font-medium"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2 ml-1">Message</label>
                <textarea 
                  rows={5}
                  placeholder="How can I help you?"
                  className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary-orange/20 focus:border-primary-orange transition-all font-medium resize-none"
                />
              </div>
              <button 
                type="submit"
                className="w-full py-5 bg-nav-green hover:bg-emerald-900 text-white rounded-2xl font-bold text-lg transition-all shadow-lg shadow-emerald-900/10 flex items-center justify-center gap-3 group"
              >
                Send Message
                <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
