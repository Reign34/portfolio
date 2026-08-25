// Site content. Everything the visitor reads comes from this file.
// Don't put a phone number or anyone else's details in here, it goes public.

export const profile = {
  name: 'Theophilus Reign Koomson',
  title: 'Frontend Developer',
  intro:
    'Final-year Computer Science student at the University of Cape Coast. ' +
    'I work mostly on the frontend. My last internship ended with a receipt ' +
    'system that a municipal revenue office still runs on every day.',
  location: 'Accra, Ghana. Open to remote.',
  email: 'koomsontheophilus17@gmail.com',
  resumeUrl: '/resume.pdf',
}

export const socials = [
  { label: 'GitHub', url: 'https://github.com/Reign34', handle: '@Reign34' },
  {
    label: 'LinkedIn',
    url: 'https://linkedin.com/in/theophilus-reign-koomson',
    handle: 'in/theophilus-reign-koomson',
  },
]

export const skills = [
  { group: 'Languages', items: ['JavaScript', 'PHP', 'C++', 'HTML5', 'CSS3'] },
  { group: 'Frontend', items: ['React', 'Responsive UI', 'Tailwind CSS'] },
  { group: 'Data', items: ['MySQL', 'Database Design', 'XAMPP'] },
  { group: 'Practices', items: ['Git', 'SDLC', 'IT Support', 'Team Leadership'] },
]

export const about = [
  'I started out doing IT support at the MIS Office of the KEEA Municipal ' +
    'Assembly in Elmina. Fixing other people\u2019s machines all day teaches you ' +
    'quickly what breaks and why. The revenue collectors there were still ' +
    'writing receipts by hand, so I built them something better.',
  'That turned into the project I am most proud of so far. It also changed ' +
    'what I want to do next. I am in Level 400 now and finish in 2027. ' +
    'Outside coursework I am working through React properly, building small ' +
    'things and rebuilding them when they come out badly. I am looking for a ' +
    'frontend or full-stack role where I can keep doing that around people ' +
    'who know more than I do.',
]

export const projects = [
  {
    title: 'Receipt-Tracking System',
    tagline: 'Revenue tracking for a municipal assembly office.',
    description:
      'Collectors at the KEEA Municipal Assembly recorded receipts on paper, ' +
      'which made reconciliation slow and easy to get wrong. I gathered the ' +
      'requirements, built the system and deployed it. Field collectors submit ' +
      'entries that feed straight into an admin dashboard. It handles 10 to 15 ' +
      'collector accounts plus an admin role and is still in daily use.',
    tech: ['PHP', 'MySQL', 'JavaScript', 'HTML/CSS', 'XAMPP'],
    live: null,
    source: null,
    image: null,
    featured: true,
  },
  {
    title: 'Educational Web Games',
    tagline: 'Browser quiz games for children.',
    description:
      'A set of small games that teach general knowledge through quizzes and ' +
      'instant feedback. The code was the easy part. Holding a child\u2019s ' +
      'attention past the second question meant reworking the pacing and the ' +
      'reward loop more than once.',
    tech: ['JavaScript', 'HTML5', 'CSS3'],
    live: null,
    source: null,
    image: null,
    featured: true,
  },
  {
    title: 'Company Portfolio Website',
    tagline: 'Client site for a small company.',
    description:
      'A responsive site covering the company\u2019s services, team and past ' +
      'work. I handled the layout, the build and the performance tuning.',
    tech: ['HTML5', 'CSS3', 'Responsive UI'],
    live: null,
    source: null,
    image: null,
    featured: false,
  },
]

// Get a free key at web3forms.com and paste it here to have the form mail you.
// Safe to commit: it only allows sending to the address you registered.
// Left as null, the form opens the visitor's mail client instead.
export const WEB3FORMS_KEY = null
