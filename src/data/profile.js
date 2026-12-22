export const profile = {
  name: 'Mohamed Anwaarullah M',
  role: 'Aspiring Full-Stack Developer',
  email: 'anwartricker@gmail.com',
  resume: {
    url: '/anwar resume.pdf',
    fileName: 'Mohamed-Anwaarullah-M-Resume.pdf',
  },
  portrait: {
    // Flip to true once the new portrait is placed at public/assets/images/profile/portrait.jpg
    available: false,
    // Dedicated path for the upcoming new professional photograph
    src: '/assets/images/profile/portrait.jpg',
    // Preserved legacy vertical portrait for fallback until new photo is provided
    legacySrc: '/assets/images/professional_photo_vertical.jpg',
    alt: 'Mohamed Anwaarullah M',
  },
  socials: [
    {
      id: 'github',
      label: 'GitHub',
      handle: 'anwarullah2007',
      url: 'https://github.com/anwarullah2007',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'anwarullah2007',
      url: 'https://www.linkedin.com/in/anwarullah2007/',
    },
    {
      id: 'leetcode',
      label: 'LeetCode',
      handle: 'anwarullah',
      url: 'https://leetcode.com/u/anwarullah/',
    },
  ],
  education: [
    {
      id: 'btech',
      degree: 'B.Tech in Computer Science and Engineering (Artificial Intelligence & Data Science)',
      institution: 'SASTRA Deemed University, Thanjavur',
      period: '2024–2028',
      score: 'CGPA: 8.2 / 10',
    },
    {
      id: 'hsc',
      degree: 'Higher Secondary (Class XII)',
      institution: 'Tamil Nadu State Board',
      period: '2023–2024',
      score: '94.16%',
    },
    {
      id: 'sslc',
      degree: 'Secondary (Class X)',
      institution: 'Tamil Nadu State Board',
      period: '2021–2022',
      score: '87%',
    },
  ],
  trainingAndCertifications: [
    {
      id: 'algoprep-fsd',
      title: 'Full Stack Development Course',
      issuer: 'AlgoPrep',
      type: 'Training & Certification',
    },
    {
      id: 'codingwise-python',
      title: 'Python Workshop',
      issuer: 'Coding Wise',
      type: 'Training & Certification',
    },
    {
      id: 'hack2skill-agentic-ai',
      title: 'Agentic AI Day',
      issuer: 'Hack2Skill',
      type: 'Training',
    },
  ],
};
