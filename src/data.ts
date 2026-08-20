export const profile = {
  name: 'Numair Majid',
  title: 'Senior Full Stack Engineer',
  tagline:
    'I design and ship AI-powered products and scalable platforms across Rails, Python, React, and cloud.',
  location: 'Lahore, Pakistan',
  email: 'numairmajid@gmail.com',
  phone: '+92 321 461 5113',
  linkedin: 'https://www.linkedin.com/in/numair-majid-7347661a4/',
  github: 'https://github.com/NumairMajid123',
  resume: '/NumairMajid.pdf',
  summary:
    'Full-stack engineer with hands-on experience designing and deploying AI-powered applications and scalable web platforms. Skilled in NLP, computer vision, and predictive analytics, with deep expertise in Ruby on Rails, Python, React, and AWS CDK infrastructure-as-code.',
  focusTitle: 'AI-enabled full stack',
  focusBody:
    'Shipping production systems that connect ML models, APIs, and product UI — from RAG and computer vision to Rails/Python backends and cloud infrastructure.',
}

export const experience = [
  {
    company: 'Andela',
    role: 'Senior Software Engineer',
    period: '2026 — Present',
    location: 'Remote',
    highlights: [
      'Delivering production software as part of Andela’s global engineering network for high-impact product teams.',
      'Applying full-stack and cloud expertise to complex technical challenges across distributed systems.',
    ],
  },
  {
    company: 'Code Expedition',
    role: 'Full-Stack Engineer',
    period: 'Feb 2023 — Present',
    location: 'Lahore, Pakistan',
    highlights: [
      'Designed and maintained scalable backends with Ruby on Rails and Django web APIs.',
      'Built reusable AWS CDK constructs in TypeScript for VPCs, security groups, Lambda, and EC2-based services.',
      'Implemented a RAG pipeline with FAISS/Pinecone and LLMs, improving answer relevancy and cutting hallucinations by ~40%.',
      'Automated CSV-to-chatbot JSON transforms with NLP scripts, reducing development time by ~20%.',
      'Designed a real-time offline text-to-speech system in multiple languages for edge devices.',
    ],
  },
  {
    company: 'VinAudit.com Inc.',
    role: 'Software Engineer',
    period: 'Aug 2025 — Apr 2026',
    location: 'Remote',
    highlights: [
      'Built and improved features on VinAudit’s vehicle history platform, helping consumers and businesses run reliable VIN checks at scale.',
      'Worked across backend services and data workflows for high-volume vehicle-history lookups, title records, and related product surfaces.',
      'Contributed to search and reporting flows used in production VIN and vehicle-data experiences.',
      'Collaborated with product and engineering to ship stable APIs and UI integrations for vehicle-data customers.',
    ],
  },
  {
    company: 'Devsinc',
    role: 'Software Engineer',
    period: 'Aug 2019 — Feb 2023',
    location: 'Lahore, Pakistan',
    highlights: [
      'Built and maintained full-stack apps with Ruby on Rails APIs and React / Vue.js frontends.',
      'Architected a large-scale data parsing system with PostgreSQL, Redis, and Docker — 5M+ records/day at 99.9% uptime.',
      'Improved system response time by ~75% via background jobs, ElasticSearch, and responsive frontend work.',
      'Led CI/CD, code reviews, payment gateway integrations, and agile delivery with stakeholders.',
    ],
  },
]

export const projects = [
  {
    name: 'Medical Image Processing Using CNN and BERT',
    description:
      'Dissertation system for automated cancer detection that combines Convolutional Neural Networks with Clinical-BERT. Uses multi-modal learning — clinical report text plus imaging — to improve diagnostic accuracy and model interpretability for real-world healthcare use.',
    stack: ['Python', 'TensorFlow', 'PyTorch', 'Clinical-BERT', 'CNN', 'NLP'],
    href: 'https://github.com/NumairMajid123/Plant_disease_detection',
  },
  {
    name: 'RAG Chatbot Platform',
    description:
      'Retrieval-augmented generation pipeline that pairs vector databases (FAISS/Pinecone) with LLMs for domain-specific, context-aware answers. Trained on proprietary datasets with Pico Analysis for conversation insights; cut hallucinations by ~40% and automated CSV-to-chatbot JSON transforms with NLP.',
    stack: ['Python', 'LLMs', 'FAISS', 'Pinecone', 'NLP'],
    href: 'https://github.com/NumairMajid123/RAG_chatbot',
  },
  {
    name: 'Music Generation Using LSTM',
    description:
      'Sequence-based neural network that generates original classical-style compositions. Trained on classical datasets to learn melody and harmony patterns, with a Flask interface where users seed an initial melody to guide generation.',
    stack: ['Python', 'TensorFlow', 'LSTM', 'Music21', 'Flask'],
    href: 'https://github.com/NumairMajid123/text-generation',
  },
  {
    name: 'Image Recognition for Product Categorization',
    description:
      'AI image recognition for ecommerce that classifies products from photos, trained on a large product-image dataset with counterfeit-detection features. Reduced manual sorting and improved catalog searchability.',
    stack: ['Python', 'TensorFlow', 'CNN', 'OpenCV'],
    href: 'https://github.com/NumairMajid123/Python-open-CV',
  },
  {
    name: 'Maple HR',
    description:
      'Modern HR management platform covering employee onboarding, attendance tracking, and performance reviews. Delivered full-stack features with cross-functional teams on a scalable, secure Ruby on Rails + Vue.js architecture hosted on AWS.',
    stack: ['Ruby on Rails', 'Vue.js', 'AWS', 'SQL Server'],
    href: 'https://github.com/NumairMajid123',
  },
  {
    name: 'VisAutoML',
    description:
      'Full-stack AutoML product with separate frontend and backend for visual model building and experimentation — connecting data prep, training workflows, and an interactive UI for ML exploration.',
    stack: ['JavaScript', 'Python', 'ML'],
    href: 'https://github.com/NumairMajid123/VisAutoML_Frontend',
  },
]

export const skills = {
  Frontend: [
    'React.js',
    'Next.js',
    'Redux',
    'Vue.js',
    'TypeScript',
    'JavaScript',
    'HTML5 / CSS3',
  ],
  Backend: [
    'Ruby on Rails',
    'Python',
    'Django',
    'FastAPI',
    'Node.js',
    'Nest.js',
    'GraphQL',
  ],
  'Data & AI': [
    'NLP',
    'Computer Vision',
    'RAG / LLMs',
    'TensorFlow',
    'PyTorch',
    'ElasticSearch',
  ],
  'Cloud & DevOps': [
    'AWS CDK',
    'AWS (EC2, S3, RDS, EKS)',
    'Azure',
    'Docker',
    'Kubernetes',
    'CI/CD',
    'GitHub Actions',
  ],
  Databases: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis'],
}

export const education = {
  school: 'University of the Punjab',
  degree: "Bachelor's Degree — Information and Technology",
  period: '2015 — 2019',
}
