const site = {
  name: 'Abdul Kayuem',
  title: 'Senior Mobile Engineer',
  specialty: 'Android | Flutter | Product Engineering',
  url: 'https://kayuemkhan.github.io/abdulportfolio/',
  repositoryUrl: 'https://github.com/Kayuemkhan/abdulportfolio',
  resumeUrl:
    'https://drive.google.com/file/d/1AFhcUTvvDGE0UtWJ7K8XIeDWqJXIw_jL/view?usp=sharing',
  email: 'dev.abdulkayuem@gmail.com',
  location: 'Dhaka, Bangladesh',
  remoteAvailable: true,
  social: {
    github: 'https://github.com/Kayuemkhan',
    linkedin: 'https://www.linkedin.com/in/abdulkayuem/',
  },
}

const hero = {
  headline: 'Senior Mobile Engineer building secure, scalable Android and Flutter products.',
  description:
    'I build production-grade mobile applications across banking, fintech, VoIP, enterprise, and e-commerce. With 6+ years of experience, I focus on architecture, performance, security, and end-to-end product delivery.',
  proof: ['10+ Production Apps', '4M+ Active Users', 'Banking', 'VoIP', 'Enterprise', 'E-commerce'],
}

const impact = [
  { value: '6+', label: 'Years of experience' },
  { value: '10+', label: 'Production apps' },
  { value: '4M+', label: 'Active users' },
  { value: 'Android + Flutter', label: 'Mobile platforms' },
  { value: 'Banking · VoIP · Enterprise', label: 'Complex product domains' },
]

const about = {
  title: 'Engineering with the whole product in view.',
  paragraphs: [
    'I take mobile products from requirements to production: shaping technical approaches, making architecture decisions, and delivering Android and Flutter experiences that hold up in real use.',
    'My work spans secure, high-traffic products and the details that make them dependable—API integration, offline behaviour, performance, networking, compatibility, and production troubleshooting.',
    'I work closely with backend, design, QA, and product teams, bringing clear implementation ownership while keeping technical choices grounded in customer and business needs.',
  ],
}

const experience = [
  {
    company: 'Genuity Systems',
    role: 'Software Engineer (Android)',
    dates: 'October 2022 – Present',
    responsibilities: [
      'Modernized Java code to Kotlin for a banking application.',
      'Diagnosed and fixed issues in a VoIP calling application.',
    ],
    technologies: ['Android', 'Kotlin', 'Java', 'VoIP'],
    outcome: 'TODO: Add a verified measurable outcome.',
  },
  {
    company: 'Augmenify Infotech Pvt. Ltd.',
    role: 'Backend Developer',
    dates: 'August 2020 – November 2020',
    responsibilities: [
      'Built and documented a serverless web application for the hotel industry, including Flask-based JWT authentication and REST APIs.',
      'Redeveloped account management, scheduling, and time-tracking capabilities using Amazon API Gateway, AWS Lambda, and DynamoDB.',
    ],
    technologies: ['Flask', 'REST APIs', 'AWS Lambda', 'DynamoDB'],
    outcome: 'TODO: Add a verified measurable outcome.',
  },
]

const projects = [
  {
    name: 'DBL Go',
    category: 'Banking application',
    problem: 'A banking app required modernization of its codebase, architecture, and user interface.',
    role: 'Android engineer',
    implementation: [
      'Modernized the app from Java to Kotlin.',
      'Updated architecture and UI.',
      'Improved performance and addressed security issues.',
    ],
    challenge: 'Modernizing an established banking product while prioritizing performance and security.',
    impact: 'Served more than 100,000 users.',
    stack: ['Android', 'Kotlin', 'Java'],
    links: {
      googlePlay: 'https://play.google.com/store/apps/details?id=com.gplex.dhakabank&hl=en&gl=US',
    },
  },
  {
    name: 'Picky – Online Shopping BD',
    category: 'E-commerce application',
    problem: 'A consumer shopping app needed product and payment experiences for its growing mobile audience.',
    role: 'Flutter engineer',
    implementation: [
      'Enhanced the design and implementation of the Flutter application.',
      'Integrated a payment gateway.',
      'Supported release delivery with Firebase and Shorebird.',
    ],
    challenge: 'Delivering reliable commerce and payment flows for a consumer mobile product.',
    impact: 'More than 50,000 downloads.',
    stack: ['Flutter', 'GetX', 'REST APIs', 'Firebase', 'Shorebird'],
    links: {
      googlePlay: 'https://play.google.com/store/apps/details?id=com.haitsofts.picky&hl=en&gl=US',
      appStore: 'https://apps.apple.com/us/app/picky-online-shopping-bd/id1613911394',
    },
  },
  {
    name: 'Foxy Pizza',
    category: 'Food ordering and delivery',
    problem: 'Customers needed a mobile path for delivery, takeaway, and eat-in ordering.',
    role: 'Flutter engineer',
    implementation: [
      'Built mobile ordering experiences with Flutter and GetX.',
      'Integrated REST APIs and Firebase services.',
    ],
    challenge: 'Supporting multiple food-ordering journeys in one product.',
    stack: ['Flutter', 'GetX', 'REST APIs', 'Firebase'],
    links: {
      googlePlay: 'https://play.google.com/store/apps/details?id=com.foxy.user&hl=en&gl=US',
      appStore: 'https://apps.apple.com/us/app/foxy-pizza/id1660795503',
    },
  },
  {
    name: 'PBX App',
    category: 'VoIP and real-time communication',
    problem: 'A communication product needed more dependable calling and real-time chat capabilities.',
    role: 'Android engineer',
    implementation: [
      'Integrated a real-time chat system.',
      'Improved VoIP call handling.',
      'Worked to meet OWASP Top 10 security standards.',
    ],
    challenge: 'Improving real-time communication while keeping application security in focus.',
    impact: 'Daily active users increased by 25% in the US.',
    stack: ['Android', 'Kotlin', 'WebRTC', 'REST APIs', 'Firebase'],
    links: {
      googlePlay: 'https://play.google.com/store/apps/details?id=com.gtalkpbx&hl=en&gl=US',
    },
  },
  {
    name: 'Partex Cables Sales App',
    category: 'Fintech sales application',
    problem: 'Sales teams needed streamlined order processing and sales tracking on mobile.',
    role: 'Flutter engineer',
    implementation: [
      'Developed a mobile sales application for dealership workflows.',
      'Integrated REST APIs, Firebase, and MySQL-backed data flows.',
    ],
    challenge: 'Supporting sales and order-processing workflows for a broad dealership network.',
    impact: 'Served 10,000+ dealerships and contributed to reported revenue growth of over $1M in its first year.',
    stack: ['Flutter', 'REST APIs', 'Firebase', 'MySQL'],
    links: {},
  },
  {
    name: 'Ajinomoto HRM',
    category: 'Enterprise HRM application',
    problem: 'Employees needed mobile access to human-resource management workflows across Android and iOS.',
    role: 'Flutter engineer',
    implementation: [
      'Delivered Android and iOS HRM applications using Flutter.',
      'Integrated REST APIs and Firebase services.',
    ],
    challenge: 'Delivering a cross-platform enterprise mobile experience.',
    impact: 'Employee engagement increased by 50% within three months of launch.',
    stack: ['Flutter', 'REST APIs', 'Firebase'],
    links: {},
  },
]

const skillGroups = [
  { title: 'Mobile', skills: ['Kotlin', 'Java', 'Android SDK', 'Jetpack Compose', 'Dart', 'Flutter'] },
  {
    title: 'Architecture',
    skills: ['MVVM', 'Clean Architecture', 'Modular Architecture', 'Repository Pattern', 'Dependency Injection', 'Offline-first Architecture'],
  },
  {
    title: 'Android ecosystem',
    skills: ['Coroutines', 'Flow & StateFlow', 'Room', 'Retrofit', 'OkHttp', 'Hilt / Dagger', 'WorkManager', 'DataStore', 'Services & Broadcast Receivers'],
  },
  { title: 'Flutter ecosystem', skills: ['GetX', 'State Management', 'Platform Channels', 'Firebase', 'Push Notifications', 'Localization'] },
  { title: 'Backend & data', skills: ['REST APIs', 'Node.js', 'Express', 'MySQL', 'SQLite'] },
  {
    title: 'Engineering',
    skills: ['Git', 'CI/CD', 'Unit Testing', 'Application Security', 'Performance Optimization', 'Code Review', 'Agile Collaboration', 'Material Design'],
  },
]

const approach = [
  { title: 'Architecture before complexity', text: 'Choose clear boundaries and patterns that make a product easier to extend, test, and support.' },
  { title: 'Secure and maintainable delivery', text: 'Build with security, readability, and practical operational ownership from the start.' },
  { title: 'Performance and reliability', text: 'Pay attention to responsiveness, networking, offline behaviour, and the production details users notice.' },
  { title: 'Product-aware collaboration', text: 'Work across design, QA, backend, and product to turn constraints into a coherent customer experience.' },
]

export { site, hero, impact, about, experience, projects, skillGroups, approach }
