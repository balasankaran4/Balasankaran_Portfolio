export const profile = {
  name: 'Balasankaran B',
  role: 'AI Solutions & Software Developer',
  email: 'bsankaran80@gmail.com',
  linkedin: 'https://www.linkedin.com/in/balasankaran-b-020a96329',
  github: 'https://github.com/balasankaran4',
  leetcode: 'https://leetcode.com/u/Balasankaran004/',
}

export const cropAdvisoryRepository =
  'https://github.com/balasankaran4/AR--Based-Smart-Crop-Advisory-System-Using-CNN-and-Geolocation-Algorithm-'
export const cropAdvisoryRelease = `${cropAdvisoryRepository}/releases/tag/v1.0`

export const projects = [
  {
    title: 'AR-Based Crop Advisory System',
    categories: ['Unity & AR/VR', 'Artificial Intelligence'],
    status: 'Research published',
    tags: ['Unity', 'AR Foundation', 'ARCore', 'CSV', 'Geolocation'],
    description:
      'Combined field coordinates with satellite data from CSV files to display crop conditions in augmented reality. Used vegetation and moisture indices, including NDVI and NDMI, to present field-specific irrigation guidance.',
    visual: 'crop',
    link: 'https://doi.org/10.1109/AIMLA67915.2026.11522553',
    repository: cropAdvisoryRepository,
    release: cropAdvisoryRelease,
  },
  {
    title: 'AI Code Visualizer',
    categories: ['Software Development', 'Web Development', 'Artificial Intelligence'],
    status: '',
    tags: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
    description:
      'Built a web application that analyzes code and displays each execution step so learners can trace how an algorithm runs.',
    visual: 'code',
    demo: 'https://ai-code-visuallizer-ai7m.vercel.app/',
  },
  {
    title: 'AI Presentation Judge',
    categories: ['Artificial Intelligence', 'Web Development'],
    status: '',
    tags: ['Python', 'FastAPI', 'React.js', 'Hermes Agent', 'Gemini API', 'Whisper'],
    description:
      'Developed an AI-powered system that analyzes presentation slides and speech, generates adaptive viva questions, and provides personalized performance feedback.',
    visual: 'judge',
  },
  {
    title: 'AI-Based Virtual Tracking for FSOC',
    categories: ['3D Simulation', 'Unity & AR/VR'],
    status: '',
    tags: ['Unity 3D', 'C#', 'Computer Vision'],
    description:
      'Built a 3D simulation for optical beam alignment and mobile receiver tracking using beacon detection, automated pan-tilt control, and real-time data collection.',
    visual: 'fsoc',
    video: 'https://youtu.be/YfBGmg_gpk4',
    notebook: 'https://colab.research.google.com/drive/1JbMnyuMHgbDEHz8o8SPV_IIKavYprax_?usp=drive_link',
  },
  {
    title: 'E-Guide — Digital Heritage Platform',
    categories: ['Web Development', '3D Simulation'],
    status: 'In progress',
    tags: ['React.js', 'Vite', 'JavaScript', 'Blender'],
    description:
      'Developing a bilingual frontend featuring interactive 3D temple exploration, historical timelines, and a digital library for Tiruchengode’s cultural heritage.',
    visual: 'heritage',
  },
  {
    title: 'AI-Based Secure Digital Case & Document Vault',
    categories: ['Web Development', 'Software Development', 'Artificial Intelligence'],
    status: '',
    tags: ['React.js', 'TypeScript', 'Vite', 'Tailwind CSS'],
    description:
      'Developed an SIH 2026 frontend prototype for managing legal and investigation documents, featuring role-based access, multi-factor authentication, document verification and access approval workflows.',
    visual: 'vault',
    demo: 'https://an-ai-based-secure-digital-case-doc.vercel.app/',
    video: 'https://youtu.be/KI94v7Mnpac',
    repository: 'https://github.com/balasankaran4/An-AI---Based-Secure-Digital-Case-Document-Vault',
  },
]
export const skillGroups = [
  ['Programming', ['Python', 'Java', 'C', 'C#', 'JavaScript', 'SQL']],
  ['Frontend', ['HTML', 'CSS', 'React.js', 'Vite']],
  ['Backend & databases', ['Node.js', 'Express.js', 'FastAPI', 'MongoDB', 'MySQL']],
  [
    'AI & machine learning',
    ['Machine Learning', 'Computer Vision', 'Google Colab Notebooks', 'Gemini API', 'Whisper', 'Hermes Agent'],
  ],
  ['Immersive technology', ['Unity 3D', 'AR Foundation', 'ARCore', 'Blender']],
  ['Tools & platforms', ['Git', 'GitHub', 'Celonis']],
]
export const experiences = [
  {
    role: 'Tech Associate Intern',
    org: 'SiDRA Hub | Inaiyam Innovations',
    date: 'Dec 2025 — Feb 2026',
    body: 'Coordinated field activities with the SiDRA Hub team and helped implement a digital crop advisory system that uses agricultural data to guide farmers’ field decisions.',
    tags: ['Agricultural technology', 'Digital crop advisory', 'Field coordination'],
  },
  {
    role: 'Process Mining Virtual Intern',
    org: 'AICTE–EduSkills and Celonis',
    date: 'Jul 2025 — Sep 2025',
    body: 'Prepared event logs and visualized process flows using Celonis. Compared actual workflows with expected process steps to identify deviations and investigate performance bottlenecks.',
    tags: ['Celonis', 'Process mining', 'Data analysis', 'Workflow analysis'],
  },
]
export const scenes = [
  { kind: 'identity' },
  {
    eyebrow: '02 / ARTIFICIAL INTELLIGENCE',
    title: (
      <>
        Intelligence
        <br />
        <em>in action.</em>
      </>
    ),
    body: 'I transform complex data into intelligent AI-powered solutions that drive smarter decisions and solve real-world challenges',
    chips: ['Python', 'Machine learning', 'Gemini API', 'Whisper'],
    kind: 'ai',
  },
  {
    eyebrow: '03 / SOFTWARE ENGINEERING',
    title: (
      <>
        Engineering
        <br />
        <em>digital solutions.</em>
      </>
    ),
    body: 'I craft interactive web applications and innovative software solutions that transform complex workflows into seamless, intuitive digital experiences.',
    chips: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Java'],
    kind: 'software',
  },
  {
    eyebrow: '04 / IMMERSIVE TECHNOLOGY',
    title: (
      <>
        Beyond
        <br />
        <em>the screen.</em>
      </>
    ),
    body: 'I develop immersive augmented reality experiences and interactive 3D simulations using Unity, C# and AR Foundation.',
    chips: ['Unity', 'C#', 'AR Foundation', 'ARCore', 'Blender'],
    kind: 'immersive',
  },
]
