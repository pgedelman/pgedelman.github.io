// Single source of truth for site content. Every design reads from here.

export const RESUME_PDF = '/assets/Edelman Resume.pdf';
export const ABSTRACT_PDF = '/assets/Summer Symposium Abstract_PM Team_Khan.docx.pdf';

export const profile = {
  name: 'Paul Edelman',
  roles: ['software engineer', 'distributed systems builder', 'beach lifeguard'],
  tagline: 'Software Engineer · Distributed Systems · Beach Lifeguard',
  location: 'Newark, DE',
  school: 'CS + Applied Math @ University of Delaware',
  grad: 'May 2027',
  intro:
    "I'm a Computer Science and Applied Mathematics student at the University of Delaware, graduating May 2027, " +
    'and a sensor researcher (DoD/NSF-funded work presented at the DSU Summer Symposium 2022). ' +
    "I gravitate toward the parts of a system most people don't have to think about: consensus protocols and container " +
    'internals. Between coursework, 300+ LeetCode problems, and internships at the Delaware Criminal Justice Information System ' +
    "and AirGreen, I've built everything from fault-tolerant distributed systems to real-time data pipelines.",
  links: {
    linkedin: 'https://www.linkedin.com/in/paul-edelman/',
    github: 'https://github.com/pgedelman',
    leetcode: 'https://leetcode.com/u/pgedelman/',
  },
};

/** Headline numbers. Shown in the hero and repeated next to the work they came from. */
export interface Stat {
  value: number;
  prefix?: string;
  suffix: string;
  label: string;
  source: string;
}

export const stats: Stat[] = [
  { value: 90, suffix: '%', label: 'faster deploys', source: 'Delaware Criminal Justice Information System' },
  { value: 40, suffix: '%', label: 'lower query latency', source: 'AirGreen' },
  { value: 300, suffix: '+', label: 'LeetCode problems', source: 'LeetCode' },
  { value: 15, prefix: '<', suffix: 'ms', label: 'median sync latency', source: 'Whiteboard' },
];

export interface Experience {
  id: string;
  role: string;
  org: string;
  place: string;
  dates: string;
  year: number;
  kind: 'work' | 'research' | 'teaching' | 'practice';
  highlight: string; // the one-line win
  bullets: string[];
  skills: string[];
  links?: { label: string; href: string; download?: boolean }[];
  pdf?: string;
  funders?: string[];
}

export const experiences: Experience[] = [
  {
    id: 'deljis',
    role: 'Software Engineering Intern',
    org: 'Delaware Criminal Justice Information System',
    place: 'Dover, DE',
    dates: 'Jun 2026 – Aug 2026',
    year: 2026,
    kind: 'work',
    highlight: 'Cut deployment time ~90% with a Kubernetes-inspired orchestrator',
    bullets: [
      'Architected a Kubernetes-inspired container orchestration platform in C# on Linux, using Podman to drive the full container lifecycle (provisioning, networking, teardown) from declarative configuration plans.',
      "Used systemd to supervise each managed container, restarting it automatically according to a configurable restart policy whenever the container's image or configuration changed.",
      'Detected config and image changes via FileSystemWatcher (local) and WebSocket listeners (remote), feeding both into the same systemd-driven restart pipeline, with logs and lifecycle events streamed in real time.',
      'Built a REST API as the orchestration backbone, plus a developer-facing CLI for plan registration, deployment control, health monitoring, and local-plan dev mode.',
      'Automated hotfix delivery via declarative plan updates instead of code redeploys, cutting deployment time approximately 90%.',
    ],
    skills: ['C#', 'Podman', 'systemd', 'Linux', 'GitLab CI/CD'],
  },
  {
    id: 'airgreen',
    role: 'Software/Data Engineering Intern',
    org: 'AirGreen',
    place: 'New Castle, DE',
    dates: 'May 2025 – Sep 2025',
    year: 2025,
    kind: 'work',
    highlight: 'Reduced query latency 40% on high-volume IoT analytics',
    bullets: [
      'Developed and optimized Python data pipelines for ingesting, cleaning, and storing real-time IoT sensor data at scale.',
      'Applied thermodynamic equations and statistical models to monitor system efficiency, turning raw telemetry into actionable performance insights.',
      'Implemented SQL/PostgreSQL schema optimizations and indexing, reducing query latency by 40% in high-volume analytics workloads.',
      'Built a data pipeline connecting Grafana sensor data to Python analysis, replacing hours of manual data cleaning.',
    ],
    skills: ['Python', 'SQL', 'PostgreSQL', 'pandas', 'NumPy'],
  },
  {
    id: 'ta',
    role: 'Undergraduate Teaching Assistant',
    org: 'University of Delaware',
    place: 'Newark, DE',
    dates: 'Aug 2024 – May 2025',
    year: 2024,
    kind: 'teaching',
    highlight: 'Taught Python, data structures, algorithms & debugging to intro CS students',
    bullets: [
      'Led lab sessions and office hours for the introductory Python course, teaching data structures, algorithms, and debugging.',
      'Ran debugging workshops and built supplementary materials to help students find and fix errors in their own Python code.',
      'Collaborated with faculty to align the curriculum with industry software engineering practices.',
    ],
    skills: ['Python', 'Data Structures', 'Algorithms', 'Jupyter', 'Git'],
  },
  {
    id: 'dsu',
    role: 'Sensor Developer / Researcher',
    org: 'Delaware State University',
    place: 'Dover, DE',
    dates: 'Jun 2022 – Aug 2022',
    year: 2022,
    kind: 'research',
    highlight: 'Built Raspberry Pi air-quality sensors; presented at the DSU Summer Symposium 2022 (DoD/NSF-funded)',
    bullets: [
      'Configured an Alphasense OPC-N3 optical sensor via Raspberry Pi to output PM2.5 / PM10 air-quality readings with user-editable features.',
      'Integrated wind, temperature, humidity, and GPS sensors with Raspberry Pi and Arduino for field monitoring across Kent County.',
      'Co-authored and presented "Air-quality Maps from Networked Sensors in the Kent County Region" at the DSU Summer Symposium 2022.',
    ],
    skills: ['Python', 'Raspberry Pi', 'Arduino', 'IoT'],
    pdf: ABSTRACT_PDF,
    links: [{ label: 'Read abstract', href: ABSTRACT_PDF }],
  },
  {
    id: 'leetcode',
    role: 'Competitive Programming',
    org: 'LeetCode',
    place: 'Online',
    dates: '2022 – Present',
    year: 2022,
    kind: 'practice',
    highlight: '300+ problems solved in C++, weekly contests',
    bullets: [
      'Solved 300+ data structures and algorithms problems in C++ since 2022.',
      'Compete in weekly contests to sharpen problem-solving under time pressure.',
    ],
    skills: ['C++', 'Data Structures', 'Algorithms'],
    links: [{ label: 'View profile', href: 'https://leetcode.com/u/pgedelman/' }],
  },
];

export const research = {
  title: 'Air-quality Maps from Networked Sensors in the Kent County Region',
  venue: 'DSU Summer Symposium · Optical Science Center for Applied Research',
  authors: [
    'Paul Edelman', 'Taylor Watson', 'Shaurya Kumar', 'Darius Boyce',
    'Ryan Bischof', 'Xavier Robbins', 'Marwan Rasamny', 'Amir Khan',
  ],
  summary:
    'Low-cost networked sensors can map air quality continuously over a wide area, at temporal and spatial resolution that satellites and stationary high-precision stations cannot match. We built an integrated network that measures PM2.5, PM10, wind speed, temperature, and humidity with GPS-tagged readings, on custom Raspberry Pi and Arduino hardware, and ran stationary and mobile field monitoring across Kent County, Delaware.',
  pipeline: [
    { step: 'Sense', detail: 'Alphasense OPC-N3 particle monitor: PM2.5 & PM10' },
    { step: 'Context', detail: 'Wind speed, temperature, humidity, GPS position' },
    { step: 'Compute', detail: 'Raspberry Pi + Arduino with custom interfaces' },
    { step: 'Map', detail: 'Stationary + mobile runs across Kent County' },
  ],
  funders: ['DoD · Army Research Office', 'National Science Foundation', 'DoE · NNSA', 'JPMorgan Chase'],
  pdf: ABSTRACT_PDF,
};

export interface Project {
  name: string;
  link: string;
  blurb: string;
  description: string;
  skills: string[];
  award?: string;
  metric?: string;
  /** Shown as a full numbered row; the rest go in the compact list. */
  featured?: boolean;
  /** Optional measured-results line shown under the description. */
  metrics?: string;
}

export const projects: Project[] = [
  {
    name: 'Ticker',
    featured: true,
    link: 'https://github.com/pgedelman/ticker',
    blurb: 'Fault-tolerant market data on Raft',
    description:
      'A market-data distribution system in Go, built on a from-scratch Raft implementation: leader election, log replication, automatic failover, node recovery. Message ordering stays correct even when nodes go down, and a test suite simulates node failures to prove it.',
    skills: ['Go', 'Distributed Systems', 'Raft', 'Testing'],
    metric: 'Raft from scratch',
    metrics:
      'Sub-200ms median leader election across 3–7 node clusters · commit latency cut from 50ms to ~1ms · 125K+ commits/sec on 7 nodes · verified thread-safe and race-condition-free under concurrent load',
  },
  {
    name: 'FootPrint',
    link: 'https://github.com/ShauryaKumarr/FootPrint',
    blurb: 'Spending → carbon tracker',
    description:
      'A spending-to-carbon tracker that connects to your bank through Plaid, scores every transaction by carbon impact, and rewards greener choices. Built the React/Vite frontend, Express backend, and the Plaid integration.',
    skills: ['React', 'Express', 'Plaid API', 'Tailwind CSS'],
    award: '2nd place, Automation Systems & Public Infrastructure · HenHacks 2026',
  },
  {
    name: 'minictl',
    featured: true,
    link: 'https://github.com/pgedelman/mini-docker-clone',
    blurb: 'Container runtime in C',
    description:
      'A container runtime built from scratch in C: chroot sandboxing, Linux namespaces, rootless UID/GID mapping, and cgroups v2 resource limits, directly on raw syscalls. No libcontainer, no runc.',
    skills: ['C', 'Linux', 'Namespaces', 'cgroups'],
    metric: 'Raw syscalls only',
  },
  {
    name: 'Collaborative Whiteboard',
    featured: true,
    link: 'https://github.com/pgedelman/fancy-whiteboard',
    blurb: 'Real-time multi-user canvas',
    description:
      'React frontend and Node/Express backend synced over WebSockets so many people can draw on the same canvas with 280,000+ messages/sec and sub-15ms median / sub-85ms p95 broadcast latency at 100 concurrent users. MongoDB keeps state consistent across sessions; optimistic UI keeps drawing instant.',
    skills: ['React', 'Socket.io', 'Node.js', 'MongoDB'],
    metric: '<15ms p50',
  },
  {
    name: 'PredictSports',
    link: 'https://github.com/pgedelman/PredictSports',
    blurb: 'NFL outcome forecasting',
    description:
      'Scraped 59 seasons of NFL data (14,125 games) with Playwright into MySQL, engineered 924 features per game, and trained a PyTorch LSTM to forecast outcomes, testing on the 13 most recent seasons.',
    skills: ['Python', 'SQL', 'PyTorch', 'Playwright'],
    metric: '59 NFL seasons',
  },
  {
    name: 'Block-Smash',
    link: 'https://github.com/pgedelman/Block-Smash',
    blurb: 'Puzzle game + RL-style bot',
    description:
      'A block-puzzle game with a JavaScript front end and Python/Flask backend. Smash-Bot is a PyTorch model trained to play it, learning patterns that lead to high scores.',
    skills: ['JavaScript', 'Python', 'Flask', 'PyTorch'],
  },
];

export const skillGroups: { label: string; items: string[] }[] = [
  { label: 'Languages', items: ['Python', 'JavaScript', 'C#', 'Go', 'C/C++', 'Java', 'SQL'] },
  { label: 'Systems', items: ['Linux', 'Podman', 'Docker', 'Kubernetes-inspired container orchestration', 'systemd', 'Raft', 'GitLab CI/CD'] },
  { label: 'Web', items: ['React', 'Node.js', 'Express', 'REST', 'WebSockets'] },
  { label: 'Data & ML', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'TensorFlow', 'PyTorch', 'pandas'] },
];
