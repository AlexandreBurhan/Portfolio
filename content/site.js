// Site-wide identity and home-page copy.
// Writing rules: no em dashes, ' | ' as separator, plain first person.

const site = {
  name: 'Alexandre Burhan',
  disciplines: ['AI and Automation', 'Operations', 'Data Analysis'],
  // Hero headline. The part between ** ** is set in the accent colour.
  tagline: 'I turn manual operations work into **AI agents** and **automated workflows**.',
  // One or two sentences under the headline.
  lead: 'I work inside a contact centre operation, so I start from the real process: where time is lost, which decision lacks data, and who has to approve. Then I build the simplest tool that fixes it.',
  // One line under the tagline: what I am looking for, where, and my right to work.
  availability: ['Open to AI and Process Automation and Operations Analyst roles', 'Barcelona, open to relocation', 'EU citizen'],

  // Figures under the hero. Only numbers already explained in a case study or
  // in the CV. Empty list: nothing renders.
  highlights: [
    { value: '45 min', text: 'of manual work removed every week from Saturday slot opening', href: '/projects/saturday-slots-automation/' },
    { value: '8 months', text: 'a data pipeline had been frozen, unnoticed, before I found it', href: '/projects/bpo-performance-console/' },
    { value: '50%', text: 'less time to price an aircraft part, with an automated template at Barfield' },
    { value: '50,000+', text: 'subscribers analysed at Canal+ to find what drives churn' },
  ],

  // Roles, most recent first. `points` are parallel fragments, no final period.
  career: {
    heading: 'Experience',
    roles: [
      {
        title: 'Operations Analyst',
        company: 'papernest',
        place: 'Barcelona, Spain',
        dates: 'Apr 2026 to present',
        points: [
          'Own daily service performance across **four** sites and several outsourced partners, and present weekly results to the Head of Operations',
          'Build the AI and automation tools behind it: a multi-agent assistant, a knowledge assistant, live Slack reports, and a training and coaching planner',
          'Manage appointment slot opening for the French market, with a slot generator I built',
        ],
      },
      {
        title: 'Data and Pricing Analyst',
        company: 'Barfield (Air France KLM Engineering & Maintenance)',
        place: 'Miami, United States',
        dates: 'Apr 2024 to Nov 2025',
        points: [
          'Cut pricing time per part by **50%** with an automated costing template in Excel, VBA, and Power Query',
          'Contributed to airline and defence bids covering **400+** units, worth more than **$10M** over 3 years',
          'Structured the pricing database for a new service line, and trained a new analyst',
        ],
      },
      {
        title: 'Data Analyst Intern',
        company: 'Canal+',
        place: 'Paris, France',
        dates: 'Jul to Dec 2023',
        points: [
          'Analysed the subscription lifecycle of **50,000+** customers to find churn drivers and at-risk segments',
          'Compared legacy and new offers, and showed **12%** higher engagement on the new one',
        ],
      },
      {
        title: 'Financial Systems Analyst Intern',
        company: 'Danone',
        place: 'Paris, France',
        dates: 'Jan to Jun 2022',
        points: [
          'Created a user access request form and process that saves **15 minutes** per request',
          'Managed access rights, built reports, and helped support a finance application used by **1,200** people worldwide',
        ],
      },
      {
        title: 'Project Manager Intern',
        company: 'Strime',
        place: 'Paris, France',
        dates: 'Jun to Dec 2021',
        points: ['Automated supplier onboarding and stock monitoring, improving sales by **15%**'],
      },
    ],
  },
  email: 'alexandre.burhan@edhec.com',
  linkedin: 'https://www.linkedin.com/in/alexandre-burhan-901007164/',
  github: 'https://github.com/AlexandreBurhan',
  location: 'Barcelona, open to relocation',
  cv: '/Alexandre-Burhan-CV.pdf', // web-safe CV, built from cv/cv.html
  // Portrait on the home page. Empty src: nothing renders.
  photo: {
    src: '/images/portrait.jpg',
    alt: 'Alexandre Burhan in a graduation gown and cap.',
  },

  description:
    'AI agents, workflow automation and operations analysis. Tools I built and run for a contact centre operation across four sites.',

  intro: [
    'I like making sense of the data in front of me, and taking apart processes that look complicated and get done by hand every week.',
    'Usually the two go together. A number looks off, so I trace where it comes from. A task eats a morning every week, so I work out which part of it really needs a person.',
    "Right now that's workforce management, for a contact centre operation spread over four sites and several outsourced partners. Two things struck me when I joined. Callback slots were opened by feel every week, even though every number needed to size them was already in our tables. And the way a metric was calculated depended on who happened to be at their desk.",
    "In both cases the knowledge existed. It just wasn't written into anything. So I started building the systems, and I still work from the same idea: if a task runs the same way every week, nobody should have to remember to do it. AI agents came next, with one rule from the start: they read and propose, and a person decides.",
  ],

  // "What I do": one line per kind of work, each pointing at the project that
  // shows it. `project` is a slug from projects.js (optional).
  services: [
    {
      title: 'AI agents and assistants',
      body: 'Assistants built on large language models (LLMs) that do the repetitive part of a job and leave the decision to a person. They work from written rules, and technical locks stop any action nobody approved.',
      tools: ['Claude Code', 'Gemini', 'RAG', 'Notion', 'Obsidian'],
      projects: ['agent-os', 'wfm-assistant'],
    },
    {
      title: 'Workflow automation',
      body: 'Weekly processes rebuilt to run end to end in Make or Apps Script. Each run is checked afterwards, and when a step fails, someone gets an alert.',
      tools: ['Make', 'Apps Script', 'REST APIs', 'Slack'],
      projects: ['live-reports', 'saturday-slots-automation', 'slot-generator'],
    },
    {
      title: 'Operations and capacity planning',
      body: 'Daily service performance across sites and outsourced partners, plus planning tools that lay the trade-offs out for whoever has to make the call.',
      tools: ['Workforce planning', 'Forecasting', 'BPO performance'],
      projects: ['support-rules', 'training-scheduling-engine'],
    },
    {
      title: 'Data analysis and reporting',
      body: 'SQL on BigQuery, dashboards, and checking that a number can be trusted before anyone makes a decision on it.',
      tools: ['SQL', 'BigQuery', 'Metabase', 'Power BI', 'Looker Studio'],
      projects: ['bpo-performance-console'],
    },
  ],

  tools: [
    { family: 'AI', items: ['Claude Code', 'Gemini', 'LLM APIs', 'RAG', 'Human approval flows'] },
    { family: 'Automation', items: ['Make', 'Google Apps Script', 'REST APIs', 'Slack', 'VBA'] },
    { family: 'Data', items: ['SQL', 'BigQuery', 'Metabase', 'Power BI', 'Looker Studio', 'Excel', 'Python (basics)'] },
    {
      family: 'Operations',
      items: ['Workforce planning', 'Capacity planning', 'BPO performance', 'Forecasting', 'KPI governance'],
    },
  ],

  theme: {
    heading: 'Something I keep running into',
    body: [
      'Three of these projects hit the same kind of failure, **a system that breaks without raising an error.** A frozen pipeline that kept serving numbers. A mirrored sheet that only refreshed when someone opened the file. An import that reported success on an empty file.',
      'I found the first two by accident. By the third project I was designing for it from day one.',
    ],
  },

  // Degrees and certificates, one row each. Empty list: the section is hidden.
  // { title, issuer, year, image?: { src, width, height }, link?, minor? }
  // minor: listed on one short line under the degrees instead of a full row.
  // image: a scan or screenshot of the certificate in /public/images/credentials.
  // Inspect each one first and mask birth dates, QR codes, signatures and
  // certificate IDs. Link only to verification pages that show nothing personal
  // (the EDHEC one shows the birth date, so it is not linked).
  credentials: [
    {
      title: 'MSc in Data Analytics & Artificial Intelligence',
      issuer: 'EDHEC Business School',
      year: '2023',
      // Redacted copy: birth date, QR code and signature removed.
      image: { src: '/images/credentials/edhec-msc-data-analytics.png', width: 640, height: 452 },
    },
    {
      title: 'Master in Management (Grande École programme)',
      issuer: 'EDHEC Business School',
      year: '2023',
      // Redacted copy: birth date and student number removed.
      image: { src: '/images/credentials/edhec-master-in-management.png', width: 640, height: 480 },
    },
    {
      title: 'SQL Practice: Intermediate Queries',
      issuer: 'LinkedIn Learning',
      year: '2025',
      minor: true,
      image: { src: '/images/credentials/linkedin-sql-practice-intermediate-queries.png', width: 640, height: 482 },
      link: 'https://www.linkedin.com/learning/certificates/8dee49a362cbabd31e5c9a481e0a7ce71ef2a6b9f8549054087cb41c858c3c5c',
    },
    {
      title: 'SQL Essential Training',
      issuer: 'LinkedIn Learning',
      year: '2025',
      minor: true,
      image: { src: '/images/credentials/linkedin-sql-essential-training.png', width: 640, height: 482 },
      link: 'https://www.linkedin.com/learning/certificates/7cf9845d383798a1e971e9e03dc475c27fbbfb7e7c022da00638ecf16d3802f9',
    },
  ],

  contact: {
    heading: 'Get in touch',
    body: ["I'm looking for AI and Process Automation and Operations Analyst roles. I live in Barcelona and I'm open to relocation."],
  },

  about: {
    heading: 'About',
    body: [
      "I'm an operations analyst who builds AI agents and automated workflows. I work in workforce management for a contact centre operation spread over four sites and several outsourced partners. I own daily service performance there, and I build the tools the team runs on.",
      "I build with low-code tools, SQL, and AI-assisted coding. I keep three rules: an AI agent never changes anything without a person's approval, automated imports are checked after they run, and decision rules are tested on past data.",
      'Before that I spent close to two years in Miami as a data and pricing analyst at Air France KLM Engineering & Maintenance, pricing aerospace repairs and presenting bids to the executive committee. Earlier, I analysed subscriber behaviour at Canal+ in Paris.',
      'I studied at EDHEC Business School, where I did the Master in Management (Grande École programme) and an MSc in Data Analytics & Artificial Intelligence.',
      'The work I enjoy most sits between the data and the floor. I check whether the numbers people decide on are true, then build whatever keeps them true.',
      'French is my first language, my English is fluent, and my Spanish is intermediate. I live in Barcelona and I am open to relocating.',
    ],
  },
};

export default site;
