import { Github, Linkedin, Twitter, Heart } from 'lucide-react';
import { navLinks, contactInfo } from '../data';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-nav-green text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-primary-orange rounded-lg flex items-center justify-center text-white font-bold text-xl">
                J
              </div>
              <span className="font-display font-bold text-2xl tracking-tight">
                Jewel<span className="text-primary-orange">Hasan</span>
              </span>
            </div>
            <p className="text-gray-400 max-w-sm mb-8 leading-relaxed">
              Design-minded Full Stack Developer focused on building beautiful 
              interfaces & experiences. Let's create something meaningful together.
            </p>
            <div className="flex gap-4">
              {contactInfo.socials.map((social) => (
                <a
                  key={social.platform}
                  href={social.url}
                  target="_blank"
                  className="w-10 h-10 bg-white/5 hover:bg-primary-orange hover:text-white rounded-lg flex items-center justify-center text-gray-400 transition-all"
                  title={social.platform}
                >
                  {social.platform === 'GitHub' && <Github size={18} />}
                  {social.platform === 'LinkedIn' && <Linkedin size={18} />}
                  {social.platform === 'Twitter' && <Twitter size={18} />}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-white uppercase tracking-widest text-sm">Quick Links</h4>
            <ul className="space-y-4">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a 
                    href={link.href} 
                    className="text-gray-400 hover:text-primary-orange transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-white uppercase tracking-widest text-sm">Contact Info</h4>
            <ul className="space-y-4">
              <li className="text-gray-400">
                <p className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-1">Email</p>
                <a href={`mailto:${contactInfo.email}`} className="text-white hover:text-primary-orange transition-colors">
                  {contactInfo.email}
                </a>
              </li>
              <li className="text-gray-400">
                <p className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-1">Location</p>
                <p className="text-white">{contactInfo.location}</p>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-gray-500 font-medium">
          <p>© {currentYear} Jewel Hasan. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            Built with <Heart size={14} className="text-primary-orange fill-primary-orange" /> using React & Tailwind
          </p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
