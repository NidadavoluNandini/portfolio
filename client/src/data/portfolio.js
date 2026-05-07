import signcryptImage from '../assets/projects/signcrypt.svg'
import eventzImage from '../assets/projects/eventz.svg'
import campusImage from '../assets/projects/campus-mess.svg'

export const stats = [
  { label: 'Major Projects', value: '3+' },
  { label: 'App Downloads', value: '100+' },
  { label: 'Hackathon', value: '2nd Place' },
  { label: 'Ambassador', value: 'Google Student' },
]

export const aboutCards = [
  {
    title: 'Education',
    text: 'B.Tech CSE student at RGUKT IIIT Ongole with a 9.2 CGPA and a product-first mindset.',
  },
  {
    title: 'Leadership',
    text: 'Student Secretary, E-Cell lead, and organizer who enjoys turning ambiguity into execution.',
  },
  {
    title: 'Goals',
    text: 'Build AI-powered, high-utility products with excellent UX and scalable engineering foundations.',
  },
  {
    title: 'Interests',
    text: 'Android apps, full-stack systems, AI tools, and startup ecosystems.',
  },
]

export const skillGroups = [
  {
    title: 'Programming',
    items: ['Java', 'Python', 'C', 'Dart', 'PHP'],
  },
  {
    title: 'Frontend',
    items: ['React.js', 'HTML5', 'CSS3', 'JavaScript', 'Tailwind CSS'],
  },
  {
    title: 'Backend',
    items: ['Node.js', 'NestJS', 'FastAPI', 'Flask'],
  },
  {
    title: 'Databases',
    items: ['MongoDB', 'Firebase Realtime Database'],
  },
  {
    title: 'Tools',
    items: ['Git', 'GitHub', 'Android Studio', 'VS Code', 'Firebase'],
  },
  {
    title: 'Concepts',
    items: ['OOP', 'REST APIs', 'SDLC', 'Agile Methodology', 'Data Structures'],
  },
]

export const projects = [
  {
    name: 'Signcrypt',
    role: 'AI-Based Assistive Communication System',
    tech: ['TensorFlow', 'FastAPI', 'TFLite', 'MediaPipe', 'React'],
    description:
      'Sign language recognition, Morse gesture communication, text-to-speech, secure messaging, and SOS alerts.',
    accent: 'from-cyan-500/20 to-blue-500/10',
    image: signcryptImage,
    live: 'https://signcrypt.netlify.app/',
    github: 'https://github.com/NidadavoluNandini'
  },
  {
    name: 'Eventz',
    role: 'Full-Stack Event Management Platform',
    tech: ['React', 'TypeScript', 'NestJS', 'MongoDB', 'JWT', 'Razorpay'],
    description:
      'Authentication, role-based access, payments, event management, and REST APIs.',
    accent: 'from-violet-500/20 to-fuchsia-500/10',
    image: eventzImage,
    live: 'https://eventz-zeta.vercel.app/',
    github: 'https://github.com/NidadavoluNandini/Eventz'
  },
  {
    name: 'Campus Mess Monitoring',
    role: 'Real-Time Complaint Tracking System',
    tech: ['React', 'Node.js', 'MongoDB', 'Vercel', 'Firebase'],
    description:
      'Role-based complaint tracking with real-time updates, notifications, and dashboards.',
    accent: 'from-emerald-500/20 to-teal-500/10',
    image: campusImage,
    live: 'https://mess-monetering.vercel.app/',
    github: 'https://github.com/NidadavoluNandini/MessMonetering'
  },
]

export const resumeUrl = '/resume.pdf'

export const experiences = [
  'Student Secretary – E-Cell',
  'Startup Expo Organizer',
  'Google Student Ambassador',
  'Hackathon Participant',
]

export const achievements = [
  '2nd Place at RGUKT Hackathon',
  'Published Android App on Google Play',
  '100+ Downloads',
  'NPTEL Elite + Gold',
  'Top 1% in Cloud Computing',
]

export const certifications = [
  'IBM Generative AI',
  'IBM Cybersecurity Basics',
  'HackerRank Java',
  'NPTEL AI Search Methods',
  'NPTEL Cloud Computing',
  'Deloitte Certifications',
]

export const terminalCommands = {
  help: 'Available commands: about, skills, projects, contact, resume, socials',
  about: 'B.Tech CSE student at RGUKT IIIT Ongole, 9.2 CGPA, builder of AI and startup-grade products.',
  skills: 'Java, Python, React, Node.js, FastAPI, MongoDB, Firebase, Android, Tailwind',
  projects: 'Signcrypt, Eventz, E-Commerce Android App, Campus Mess Monitor',
  contact: 'Email via the contact form or reach out through GitHub and LinkedIn.',
  resume: 'Resume download can be wired to a static PDF in /public.',
  socials: 'GitHub, LinkedIn, Email, and Phone are available in the contact section.',
}