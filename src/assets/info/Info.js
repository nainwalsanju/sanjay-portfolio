import self from '../img/self.png';
import ascendImg from '../img/ascend.jpg';
import pocketopsImg from '../img/pocketops.jpg';
import keyraloImg from '../img/keyralo.jpg';
import revelImg from '../img/revel.jpg';
import { colors } from '../colors/mainGradient';
import virtuellyDemo from '../img/virtuelly.png';
import portfolioDemo from '../img/portfolio.png';
import iotDemo from '../img/iot.png';
import driverDemo from '../img/driver.jpg';
import cartoonDemo from '../img/image_processing.jpg';
import cartoon2Demo from '../img/cartoon2.png';

export const info = {
  firstName: 'Sanjay',
  lastName: 'Nainwal',
  initials: 'SN', // the example uses first and last, but feel free to use three or more if you like.
  position: 'a Senior Software Engineer building AI and cloud infrastructure',
  selfPortrait: self, // don't change this unless you want to name your self-portrait in the "img" folder something else!
  gradient: `-webkit-linear-gradient(135deg, ${colors})`, // don't change this either
  baseColor: colors[0],
  miniBio: [
    // these are just some "tidbits" about yourself. You can look at mine https://paytonjewell.github.io/#/ for an example if you'd like
    {
      emoji: '🇮🇳',
      text: 'Dehradun, India (open to remote)',
      link: 'https://www.google.com/maps/place/Dehradun,+Uttarakhand/@30.3254026,77.934733,12z/data=!3m1!4b1!4m6!3m5!1s0x390929c356c888af:0x4c3562c032518799!8m2!3d30.3164945!4d78.0321918!16zL20vMDRiejJm?entry=ttu'
    },
    {
      emoji: '💻',
      text: 'Senior Software Engineer at Flexera (Spot Ocean and Spot Console)',
      link: 'https://www.flexera.com/'
    },
    {
      emoji: '📧',
      link: 'mailto:sanjaynainwal129@gmail.com',
      text: 'sanjaynainwal129@gmail.com'
    },
  ],
  socials: [
    {
      link: '/resume.pdf',
      icon: 'fa fa-file-pdf-o',
      label: 'resume',
    },
    {
      link: 'https://instagram.com/nainwalsanju?igshid=YmMyMTA2M2Y=',
      icon: 'fa fa-instagram',
      label: 'instagram',
    },
    {
      link: 'https://github.com/nainwalsanju',
      icon: 'fa fa-github',
      label: 'github',
    },
    {
      link: 'https://www.linkedin.com/in/sanjay-nainwal/',
      icon: 'fa fa-linkedin',
      label: 'linkedin',
    },
    {
      link: 'https://twitter.com/sanjay__nainwal',
      icon: 'fa fa-twitter',
      label: 'twitter',
    },
    {
      link: 'https://leetcode.com/sanjay_nainwal/',
      icon: 'fa fa-code',
      label: 'leetcode',
    },
    {
      link: 'https://stackoverflow.com/users/12658226/sanjay-nainwal',
      icon: 'fa fa-stack-overflow',
      label: 'stack-overflow',
    },
  ],
  bio: 'I am a senior software engineer with 5+ years of experience. I build distributed backends, FinOps and container platforms, and AI agents that run in production. At Flexera I work on Spot Ocean and Spot Console. Before that I worked on payments at BharatPe, on a platform handling 50M+ transactions a day. I also build my own products: Ascend, PocketOps, Keyralo and Revel.',
  skills: {
    // you dont havew to strictly follow the 'languages', 'frameworks', 'databases', 'cloudServices', and 'tools' categories. You can add your own if you'd like.
    // but the structure should be the same, an array of strings and the key should be one word, no spaces.
    languages: ['Java', 'Python', 'TypeScript', 'JavaScript', 'SQL', 'Rust', 'Bash'],
    frameworks: ['Spring Boot', 'Node.js', 'FastAPI', 'Next.js', 'React', 'React Native (Expo)', 'WebRTC'],
    databases: ['PostgreSQL', 'Amazon Aurora', 'MySQL', 'MongoDB', 'Redis', 'Supabase', 'Elasticsearch'],
    cloudServices: ['AWS (EKS, RDS, S3, Lambda, SQS, SNS)', 'GCP', 'Kubernetes', 'Docker', 'Terraform', 'Vercel', 'Coolify'],
    tools: ['Kafka', 'Airflow', 'GitHub Actions', 'Jenkins', 'Grafana', 'Prometheus', 'OpenTelemetry', 'SonarQube', 'Trivy', 'JUnit'],
    ai: ['Multi-agent orchestration', 'LLM routing', 'RAG', 'MCP tools', 'Evaluation gates', 'Sandboxes (E2B, Docker)'],
  },
  hobbies: [
    {
      label: 'Video Games',
      emoji: '🎮',
    },
    {
      label: 'Anime',
      emoji: '🎞',
    },
    {
      label: 'Cooking',
      emoji: '🍳',
    },
    {
      label: 'Traveling',
      emoji: '✈️',
    },
    {
      label: 'Photography',
      emoji: '📷',
    },
    // Same as above, change the emojis to match / relate to your hobbies or interests.
    // You can also remove the emojis if you'd like, I just think they look cute :P
  ],
  portfolio: [
    {
      title: 'MemLink: run jobs on a trusted computer over SSH',
      live: null,
      source: 'https://github.com/nainwalsanju/memlink-public',
    },
    // This is where your portfolio projects will be detailed
    //   for the null ones, the button will not show up
    {
      title: 'Portfolio-Website',
      live: 'https://sanjaynainwal.vercel.app/',
      source: 'https://github.com/nainwalsanju/sanjay-portfolio',
      image: portfolioDemo,
    },
    {
      title: 'IOT-Botnet-Attack-Detection-And-Classification',
      live: null,
      source: 'https://github.com/nainwalsanju/IOT-Botnet-attack-Detection-and-classification',
      image: iotDemo,
    },
    {
      title: 'Driver-drowsiness-detection',
      live: null,
      source: 'https://github.com/nainwalsanju/driver-drowsiness-detection',
      image: driverDemo,
    },
    {
      title: 'Virtuelly-The best virtual, hybrid and in-person team events',
      live: 'https://virtuelly.com/', //this should be a link to the live version of your project, think github pages, netlify, heroku, etc. Or your own domain, if you have it.
      image: virtuellyDemo,
    },
    {
      title: 'Cartoonify image using Computer Vision',
      live: null,
      source: 'https://github.com/nainwalsanju/cartoonify_project',
      image: cartoon2Demo,
    },
    {
      title: 'Image Processing Utilities',
      live: null,
      source: 'https://github.com/nainwalsanju/image_proceesing_utilities',
      image: cartoonDemo,
    },
  ],
  workExperience: [
    {
      company: 'Flexera (Spot Ocean and Spot Console)',
      position: 'Senior Software Engineer',
      duration: 'April 2026 - Present',
      description: [
        '15+ production REST APIs and microservices for Kubernetes autoscaling and FinOps compute optimisation in Java, Spring Boot and Node.js.',
        'IAM group policies and approval-gated, time-limited admin impersonation.',
        '5+ AI agents across the development workflow, including triage-to-PR.',
        '3 reusable AI code review toolkits used across 20+ codebases.',
      ],
    },
    {
      company: 'BharatPe',
      position: 'Software Development Engineer II',
      duration: 'June 2022 - August 2025',
      description: [
        'Core payment platform handling 50M+ transactions a day at 99.99% availability (Java, Spring Boot, Kafka, Saga, CQRS).',
        'Migrated 10 billion records from RDS to Aurora with zero downtime: 60% faster queries and 45% lower latency.',
        'Scaled streaming 3x to 2M+ events a second on Confluent Kafka.',
        'AWS multi-region disaster recovery, taking RTO from 8 hours to 15 minutes.',
      ],
    },
    {
      company: 'Razorpay',
      position: 'Software Engineer',
      duration: 'January 2022 - May 2022',
      description: [
        'Credit Account Book ledger for 500+ merchants (Java, MySQL).',
        'Sharding and indexing: 50% faster retrieval and 25% lower storage cost.',
      ],
    },
    {
      company: 'Virtuelly Inc. (Contract)',
      position: 'Founding Software Engineer (Backend)',
      duration: 'April 2021 - December 2021',
      description: [
        'Low-latency WebRTC video platform for 1,000+ concurrent users.',
      ],
    },
    {
      company: 'Infosys',
      position: 'Systems Engineer',
      duration: 'February 2020 - March 2021',
      description: [
        'SAP PI Java mappings across 10+ enterprise systems.',
        'E-commerce APIs for 50K+ users.',
      ],
    },
  ],
  products: [
    {
      name: 'Ascend',
      tagline: 'Job applications, prepared for you and sent when you approve',
      description: 'Runs on your own computer. It scans company careers pages on Greenhouse, Ashby and Lever, scores each job against your resume, fills in the application form, waits for your approval, then sends it and tracks replies. Built for software engineers in India looking for India and remote roles.',
      tags: ['Python', 'FastAPI', 'Playwright', 'Docker', 'SQLite'],
      image: ascendImg,
      live: null,
      cta: { label: 'Ask for early access', link: 'mailto:sanjaynainwal129@gmail.com?subject=Ascend%20early%20access' },
      status: 'Early access',
    },
    {
      name: 'PocketOps',
      tagline: 'Ship a reviewed PR from your phone',
      description: 'Drive Claude Code, Codex or OpenCode on any GitHub repo from your phone with your own keys. Agents cannot skip tests or commit secrets to fake a green build.',
      tags: ['Java 21', 'Spring Boot', 'React Native', 'PostgreSQL', 'Redis', 'E2B'],
      image: pocketopsImg,
      live: 'https://pocketops-web.vercel.app',
      cta: { label: 'Visit PocketOps', link: 'https://pocketops-web.vercel.app' },
      status: null,
    },
    {
      name: 'Keyralo',
      tagline: 'A sales desk for property sellers',
      description: 'Answers property buyers on WhatsApp, books the visit and records the sale.',
      tags: ['Next.js', 'TypeScript', 'Supabase', 'WhatsApp'],
      image: keyraloImg,
      live: 'https://keyralo.vercel.app',
      cta: { label: 'Visit Keyralo', link: 'https://keyralo.vercel.app' },
      status: null,
    },
    {
      name: 'Revel',
      tagline: 'Go to anything, or host it',
      description: 'Things to do with people you have not met yet, in any city. Save a free spot, say hi in the chat and turn up, or host your own.',
      tags: ['Node.js', 'Express', 'React', 'PostgreSQL'],
      image: revelImg,
      live: 'https://getrevel.vercel.app',
      cta: { label: 'Visit Revel', link: 'https://getrevel.vercel.app' },
      status: null,
    },
  ],
};
