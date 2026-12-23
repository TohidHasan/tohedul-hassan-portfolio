// All site content lives here. Edit this file to update the portfolio,
// then run `npm run cv` to regenerate the downloadable CV.

export const profile = {
  name: 'Md Tohedul Hassan',
  shortName: 'Tohedul Hassan',
  role: 'Senior Software Engineer',
  focus: 'Core banking, payments and enterprise platforms',
  location: 'Bangladesh',
  email: 'tohid2295@gmail.com',
  // Digits only, with country code. Fill in to show a WhatsApp link on the site.
  whatsapp: '',
  linkedin: 'https://www.linkedin.com/in/md-tohedul-hassan-51b649159',
  github: 'https://github.com/TohidHasan',
  cv: '/Md-Tohedul-Hassan-CV.pdf',
  summary:
    'I have spent 7+ years building core banking modules, mobile wallet integrations and enterprise software for employers and clients in Bangladesh, Australia and Canada. I work mainly in .NET on the server, and React or Angular in the browser.',
}

// Every figure here comes from the work history below. Keep them true when you edit.
export const facts = [
  { value: '7+', label: 'years building software, since 2019' },
  { value: '5', label: 'mobile wallets integrated with core banking' },
  { value: '6', label: 'utility providers connected for bill collection' },
  { value: '3', label: 'countries: Bangladesh, Australia and Canada' },
]

export const services = [
  {
    title: 'Payment and banking integration',
    text: 'Connecting core systems to mobile wallets, payment switches, billers, remittance agencies and Stripe.',
    tools: ['REST', 'SOAP', 'WCF', 'Oracle'],
  },
  {
    title: 'Backend and API development',
    text: 'Designing secure REST APIs and services, tuning slow databases and supporting them in production.',
    tools: ['.NET 9', 'ASP.NET Core', 'PostgreSQL', 'SQL Server'],
  },
  {
    title: 'Web and mobile applications',
    text: 'Building business applications from requirements to release, including data-heavy screens.',
    tools: ['React', 'Angular', 'React Native', 'Azure DevOps'],
  },
]

export interface Route {
  id: string
  label: string
  from: string[]
  via: string
  viaNote: string
  to: string[]
  text: string
}

export const routes: Route[] = [
  {
    id: 'wallets',
    label: 'Bank to wallet',
    from: ['Mobile banking', 'Internet banking'],
    via: 'BankUltimus core banking',
    viaNote: 'Wallet API integrations',
    to: ['bKash', 'Nagad', 'Rocket', 'UPay', 'TAP'],
    text: 'Integrated five mobile financial services so customers can move money from a bank account to a wallet through mobile or internet banking.',
  },
  {
    id: 'bills',
    label: 'Utility bills',
    from: ['BankUltimus core banking'],
    via: 'Bill collection middleware',
    viaNote: 'WCF, REST and SOAP',
    to: ['TITAS Gas', 'WASA', 'PDB', 'DESCO', 'NESCO', 'BTCL'],
    text: 'Built the middleware that lets a bank collect gas, water, electricity and telephone bills, across providers that each speak a different protocol.',
  },
  {
    id: 'remittance',
    label: 'Remittance',
    from: ['Ria', 'Sigue', 'BRAC Saajan'],
    via: 'Remittance collection services',
    viaNote: 'Agency integrations',
    to: ['BankUltimus core banking'],
    text: 'Built collection services that bring money sent through international remittance agencies into the bank.',
  },
  {
    id: 'interbank',
    label: 'Interbank',
    from: ['BankUltimus core banking'],
    via: 'NPSB payment switch',
    viaNote: 'National Payment Switch Bangladesh',
    to: ['Other banks'],
    text: 'Developed and enhanced the NPSB and fund transfer modules that connect a bank to the national payment switch.',
  },
]

export const projects = [
  {
    name: 'JammNation',
    context: 'EzEdi, Australia',
    year: '2026',
    summary: 'A music platform that brings artists, venues and fans together on web and mobile.',
    work: [
      'Design and build the REST APIs and backend services',
      'Integrated Stripe for secure online payments',
      'Develop and maintain both the web and mobile apps',
    ],
    stack: ['.NET', 'Angular', 'React Native', 'PostgreSQL', 'Stripe'],
  },
  {
    name: 'Quality Management System',
    context: 'Patricius IT, for a Canadian client',
    year: '2025',
    summary: 'A compliance platform with AI-driven quality analysis and anomaly detection.',
    work: [
      'Developed the system with Angular 19 and .NET 9',
      'Contributed the AI-driven analysis and anomaly detection',
      'Maintained Azure DevOps pipelines and tuned PostgreSQL',
    ],
    stack: ['Angular 19', '.NET 9', 'PostgreSQL', 'Azure DevOps'],
  },
  {
    name: 'NAGAD ERP',
    context: 'NAGAD Limited, Bangladesh',
    year: '2022–2024',
    summary: 'The in-house ERP that streamlines operations at a leading mobile financial services provider.',
    work: [
      'Designed, developed and maintained the ERP and internal systems',
      'Turned business requirements into technical specifications',
      'Handled critical production support',
    ],
    stack: ['ASP.NET Core', 'React', 'SQL Server', 'Oracle'],
  },
  {
    name: 'BankUltimus',
    context: 'LEADS Corporation, Bangladesh',
    year: '2019–2022',
    summary: 'A core banking product covering fund transfer, credit cards, bill payment and remittance.',
    work: [
      'Developed the NPSB, fund transfer and credit card modules',
      'Integrated five mobile wallets',
      'Built bill collection and remittance services',
    ],
    stack: ['C#', 'ASP.NET', 'WCF', 'REST / SOAP', 'Oracle'],
  },
]

export const experience = [
  {
    company: 'EzEdi Pty Ltd',
    role: 'Senior Software Engineer',
    dates: 'Feb 2026 – Present',
    place: 'Remote, Australia',
    points: [
      'Develop and maintain JammNation across web and mobile, using .NET, React Native and PostgreSQL.',
      'Design secure, scalable REST APIs, and integrated Stripe for online payments.',
      'Own Git workflows, from branching to code review, and use AI-assisted tooling for analysis and troubleshooting.',
    ],
  },
  {
    company: 'SRG Global',
    role: 'Senior Software Engineer',
    dates: 'Oct 2025 – Dec 2025',
    place: 'Remote, Australia',
    points: [
      'Built asset health, integrity and condition monitoring tools with React, TypeScript, TanStack Query, TanStack Router and AG Grid.',
      'Contributed to requirements analysis, code review, testing and performance work in Agile sprints.',
    ],
  },
  {
    company: 'Patricius IT',
    role: 'Senior Software Engineer',
    dates: 'Apr 2025 – Jan 2026',
    place: 'Hybrid, Bangladesh',
    points: [
      'Developed a Quality Management System for a Canadian client using Angular 19, .NET 9 and PostgreSQL.',
      'Contributed AI-driven quality analysis and anomaly detection, and maintained Azure DevOps CI/CD pipelines.',
      'Improved reliability through unit testing, code review and PostgreSQL tuning.',
    ],
  },
  {
    company: 'Fintech Hub Ltd.',
    role: 'Principal Software Engineer',
    dates: 'Oct 2024 – Mar 2025',
    place: 'On-site, Bangladesh',
    points: [
      'Led the R&D team and drove the evaluation and adoption of new technologies.',
      'Oversaw the design and delivery of secure core banking solutions that met business and compliance requirements.',
      'Built an in-house code generator framework that sped up feature delivery.',
      'Mentored engineers and set code quality standards.',
    ],
  },
  {
    company: 'NAGAD Limited',
    role: 'Senior Software Engineer',
    dates: 'Jul 2022 – Sep 2024',
    place: 'On-site, Bangladesh',
    points: [
      'Designed, developed and maintained the in-house ERP and internal systems with .NET, React, SQL Server and Oracle.',
      'Translated business requirements into technical specifications with cross-functional teams.',
      'Provided critical production support, troubleshooting and technical documentation.',
    ],
  },
  {
    company: 'LEADS Corporation Limited',
    role: 'Software Engineer',
    dates: 'Apr 2019 – Jun 2022',
    place: 'On-site, Bangladesh',
    points: [
      'Developed and enhanced BankUltimus core banking modules: fund transfer, NPSB, credit card, utility bill and remittance.',
      'Integrated the bKash, Nagad, Rocket, UPay and TAP APIs for bank-to-wallet transfers.',
      'Built bill collection middleware for six utility providers, and remittance services for agencies including Ria, Sigue and BRAC Saajan.',
    ],
  },
]

export const skills = [
  { group: 'Languages', items: ['C#', 'TypeScript', 'JavaScript', 'SQL', 'PL/SQL'] },
  { group: 'Backend', items: ['.NET 9', 'ASP.NET Core Web API', 'ASP.NET MVC', 'Entity Framework Core', 'WCF', 'REST', 'SOAP'] },
  { group: 'Frontend and mobile', items: ['React', 'Angular', 'React Native', 'TanStack Query', 'TanStack Router', 'AG Grid'] },
  { group: 'Databases', items: ['Oracle', 'SQL Server', 'PostgreSQL'] },
  { group: 'Cloud and delivery', items: ['Microsoft Azure', 'Azure DevOps', 'CI/CD', 'Git', 'TFS'] },
  { group: 'Banking', items: ['Core banking', 'NPSB payment switch', 'Wallet integration', 'Remittance', 'Utility bill payment', 'Stripe'] },
  { group: 'Practices', items: ['Microservices', 'CQRS', 'Secure coding', 'Code review', 'Unit testing', 'Performance tuning'] },
]

export const education = {
  degree: 'B.Sc. in Computer Science and Engineering',
  school: 'International Islamic University Chittagong',
  year: '2018',
}

export const training = [
  { name: 'Professional Android Application Development', by: 'BITM', year: '2020' },
  { name: 'Mobile Game and Application Development', by: 'Xponent Info System', year: '2018' },
  { name: 'Web Programming with ASP.NET and C#', by: 'BASIS (SEIP)', year: '2017' },
]

export const languages = 'Bengali (native), English (professional)'
