import { Project, Skill, Experience, NavLink } from './types';

export const navLinks: NavLink[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Booking', href: '#booking' },
  { label: 'Contact', href: '#contact' },
];

export const heroContent = {
  name: 'Jewel Hasan',
  title: 'Full Stack Web Developer & UX Enthusiast',
  description: 'I build high-performance web applications with a focus on clean code and exceptional user experiences. Currently crafting digital solutions with React, TypeScript, and Node.js.',
  cta: 'View My Work',
  ctaHref: '#projects',
  bookingLink: 'https://calendly.com/your-username', // Placeholder Calendly link
};

export const bookingContent = {
  title: 'Ready to start a project?',
  description: 'Schedule a free 15-minute consultation to discuss your ideas, technical requirements, or potential collaborations.',
  calendlyUrl: 'https://calendly.com/your-username'
};

export const aboutContent = {
  title: 'About Me',
  paragraphs: [
    "I am a passionate Full Stack Developer with over 5 years of experience in crafting robust and scalable web applications. My journey in tech started with a curiosity for how things work on the internet, which evolved into a career dedicated to solving complex problems through technology.",
    "I specialize in the JavaScript ecosystem, particularly React and Node.js, and I'm deeply committed to writing clean, maintainable code. My approach combines technical expertise with a keen eye for design, ensuring that every project I touch is both functional and visually compelling.",
    "Beyond coding, I enjoy contributing to open-source projects, mentoring aspiring developers, and exploring the latest trends in DevOps and cloud architecture."
  ],
};

export const skills: Skill[] = [
  { name: 'React', category: 'frontend', level: 95 },
  { name: 'TypeScript', category: 'frontend', level: 90 },
  { name: 'Next.js', category: 'frontend', level: 85 },
  { name: 'Tailwind CSS', category: 'frontend', level: 95 },
  { name: 'Node.js', category: 'backend', level: 88 },
  { name: 'Express', category: 'backend', level: 85 },
  { name: 'PostgreSQL', category: 'backend', level: 80 },
  { name: 'MongoDB', category: 'backend', level: 82 },
  { name: 'Docker', category: 'tools', level: 75 },
  { name: 'AWS', category: 'tools', level: 70 },
  { name: 'Git', category: 'tools', level: 90 },
  { name: 'Figma', category: 'tools', level: 78 },
];

export const projects: Project[] = [
  {
    id: '1',
    title: 'E-Commerce Platform',
    description: 'A full-featured e-commerce solution with real-time inventory management, secure payments, and a dynamic dashboard.',
    image: 'https://picsum.photos/seed/ecommerce/800/600',
    tags: ['React', 'Node.js', 'PostgreSQL', 'Stripe'],
    links: { github: '#', live: '#' },
  },
  {
    id: '2',
    title: 'Task Management System',
    description: 'Collaborative task tracking app with drag-and-drop boards, team workspaces, and automated notifications.',
    image: 'https://picsum.photos/seed/tasks/800/600',
    tags: ['TypeScript', 'Express', 'MongoDB', 'Socket.io'],
    links: { github: '#', live: '#' },
  },
  {
    id: '3',
    title: 'AI Content Generator',
    description: 'Leveraging Gemini API to generate marketing copy, blog posts, and image descriptions with customizable tones.',
    image: 'https://picsum.photos/seed/ai/800/600',
    tags: ['Next.js', 'Gemini AI', 'Tailwind', 'Zustand'],
    links: { github: '#', live: '#' },
  },
];

export const experiences: Experience[] = [
  {
    company: 'Tech Innovators Inc.',
    role: 'Senior Frontend Developer',
    period: '2022 - Present',
    description: [
      'Led the migration of a legacy codebase to a modern React + TypeScript architecture.',
      'Optimized application performance, resulting in a 40% reduction in initial load times.',
      'Mentored junior developers and conducted weekly code reviews to ensure best practices.'
    ],
  },
  {
    company: 'Creative Web Agency',
    role: 'Full Stack Developer',
    period: '2019 - 2022',
    description: [
      'Developed pixel-perfect responsive websites for international clients in various industries.',
      'Integrated multiple third-party APIs and services including Stripe, Twilio, and Firebase.',
      'Collaborated closely with designers to implement complex animations and interactive UI components.'
    ],
  },
  {
    company: 'Startup Lab',
    role: 'Junior Web Developer',
    period: '2017 - 2019',
    description: [
      'Assisted in the development of the company\'s core product using React and Express.',
      'Implemented unit and integration tests using Jest and React Testing Library.',
      'Maintained and updated documentation for internal tools and APIs.'
    ],
  },
];

export const contactInfo = {
  email: 'jewelhasan.eee@gmail.com',
  location: 'City, Country',
  socials: [
    { platform: 'LinkedIn', url: 'https://linkedin.com/in/yourprofile', icon: 'linkedin' },
    { platform: 'GitHub', url: 'https://github.com/yourusername', icon: 'github' },
    { platform: 'Twitter', url: 'https://twitter.com/yourhandle', icon: 'twitter' },
  ],
};
