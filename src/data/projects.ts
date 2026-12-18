export interface Project {
  id: string;
  title: string;
  tech: string[];
  description: string;
  year: string;
  link: string;
  featured?: boolean;
  linkLabel?: string;
}

export const PROFILE = {
  name: 'Sachin Paudel',
  monogram: 'SP',
  shortName: 'Sachin',
  email: 'poudelsachin009@gmail.com',
  github: 'https://github.com/sachinpoudel',
  linkedin: 'https://www.linkedin.com/in/sachin-poudel-16029a315/',
  bioLead:
    'Aspiring .NET Backend Developer passionate about building scalable APIs, clean architecture, and real-world applications while continuously learning modern technologies and development practices.',
  bioSecondary:
    'BSc.CSIT student — staying curious, building consistently, and learning every day.',
};

export const PROJECTS: Project[] = [
  {
    id: 'marketplace-dotnet',
    title: 'A MarketPlace  Apis',
    tech: ['.Net-10', 'Postgres', 'Ef-Core', 'Clean Arch'],
    description:
      'A ecommerce marketplace rest apis following clean arch, ddd, cqrs & mediatr and different design patterns in dotNet 10',
    year: '2026',
    link: 'https://github.com/sachinpoudel/marketplace-dotnet',
    featured: true,
    linkLabel: 'GitHub',
  },
  {
    id: 'trip-planner-app',
    title: 'A Trip-planner Apis',
  tech: ['.Net-10', 'Postgres', 'Ef-Core', 'Clean Arch'],    description:
      'A trip planner app that calcuates estimates cost for a trip you placed with location A to B. Also Calculates possible shortest roue and 7 days weather forecast at destination place using external api',
    year: '2026',
    link: 'https://github.com/sachinpoudel/trip-planner',
    linkLabel: 'GitHub',
  },
  {
    id: 'gaming-cafe-api',
    title: 'Gaming-Cafe Management',
    tech: ['.Net-10', 'Postgres', 'Ef-Core', 'Layerd Arch'],
    description:
    'A admin controlled dashboard for managing whole cafes expenditure,revenue and analytics',
    year: '2026',
    link: 'https://github.com/sachinpoudel/GamingCafe-Management',
    linkLabel: 'GitHub',
    featured: true,
  },
  // {
  //   id: 'group-chat-app',
  //   title: 'A Group Chat Application',
  //   tech: ['TypeScript', 'Node.js', 'Express.js', 'Socket.io', 'MongoDB'],
  //   description:
  //     'A real-time group chat application built with Socket.io for live messaging and MongoDB for storing chat history.',
  //   year: '2025',
  //   link: 'https://chat-mu73.onrender.com',
  //   linkLabel: 'Visit',
  // },
];

export const CONNECT_LINKS = [
  {
    label: 'Email',
    value: PROFILE.email,
    href: `mailto:${PROFILE.email}`,
    external: false,
  },
  {
    label: 'GitHub',
    value: 'github.com/sachinpoudel',
    href: PROFILE.github,
    external: true,
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/sachin-poudel',
    href: PROFILE.linkedin,
    external: true,
  },
];
