export type RoleId = 'creator' | 'pr';

export interface Role {
  id: RoleId;
  label: string;
  title: string;
  summary: string;
  highlights: string[];
  skills: string[];
  cv: string;
}

export const PROFILE = {
  name: 'Shrouk Ashraf Mohamed',
  email: 'shroukashraf1442000@gmail.com',
  phone: '+20 1010232846',
  location: 'Luxor, Egypt',
  linkedin: 'https://linkedin.com/in/shroukashraf1',
  photo: 'images/shrouk.jpg',
};

export const ROLES: Role[] = [
  {
    id: 'creator',
    label: 'Content Creator',
    title: 'Content Creator',
    summary:
      'Creative content creator producing and managing digital content across social media, with hands-on work in content creation, community moderation, PR and influencer collaboration. I plan, write and tell brand stories that engage each target audience and grow brand reach.',
    highlights: [
      'Content Creator / Moderator at Dimedian (2024 – 2025)',
      'Social Media Specialist at Glowy Clinic (2026)',
      'Influencer and PR collaboration at All Targeting (2026 – Present)',
    ],
    skills: [
      'Content Creation & Planning',
      'Copywriting & Content Writing',
      'Social Media Management',
      'Content Strategy',
      'Community Moderation',
      'Influencer & PR Collaboration',
      'Storytelling',
    ],
    cv: 'cv/shrouk-content-creator-cv.pdf',
  },
  {
    id: 'pr',
    label: 'Influencer Manager & PR',
    title: 'Influencer Manager & PR Specialist',
    summary:
      'Influencer Manager and PR Specialist at All Targeting, a media and marketing company, with a background in sales, content creation, social media and education. I build influencer partnerships, plan campaigns and manage media relations to grow brand visibility and trust.',
    highlights: [
      'Manage influencer relationships, from outreach and negotiation to campaign deliverables',
      'Plan and run influencer and PR campaigns that fit each brand’s image and audience',
      'Build relationships with media outlets and partners to increase brand visibility',
    ],
    skills: [
      'Influencer Relations & Management',
      'PR & Media Outreach',
      'Campaign Planning & Coordination',
      'Content Creation',
      'Social Media Management',
      'Client Relations',
      'Negotiation & Communication',
    ],
    cv: 'cv/shrouk-influencer-pr-cv.pdf',
  },
];


export const ABOUT = {
  bio: [
    'I’m Shrouk Ashraf, a passionate content creator and social media manager with a background in sales, education and digital marketing.',
    'I craft engaging content that helps brands connect authentically with their target audiences. With strong communication skills and a creative mindset, I bring ideas to life through visuals and storytelling.',
    'Today I also manage influencer relationships and PR campaigns at All Targeting, a media and marketing company.',
  ],
};

export const EXPERIENCE = [
  {
    role: 'PR & Influencer Manager',
    company: 'All Targeting',
    period: '2026 – Present',
    text: 'Manage influencer relationships, plan PR campaigns and build media partnerships.',
  },
  {
    role: 'Social Media Specialist',
    company: 'Glowy Clinic',
    period: '2026',
    text: 'Social media content and page management.',
  },
  {
    role: 'Sales Representative',
    company: 'Vodafone',
    period: '2025 – 2026',
    text: 'Sales, client relations and customer service.',
  },
  {
    role: 'Content Creator / Moderator',
    company: 'Dimedian',
    period: '2024 – 2025',
    text: 'Content creation and community moderation.',
  },
  {
    role: 'English Teacher Assistant',
    company: 'Teaching',
    period: '06/2022 – 2024',
    text: 'Classroom support and English teaching.',
  },
];

export const SKILL_GROUPS = [
  {
    title: 'Professional Skills',
    icon: 'bi-briefcase-fill',
    items: [
      'Content Creation & Copywriting',
      'Script Writing',
      'Research & Trend Analysis',
      'Social Media Management',
      'Content Strategy',
      'Community Moderation',
      'Influencer & PR Collaboration',
      'Campaign Planning',
      'Client Relations',
    ],
  },
  {
    title: 'Soft Skills',
    icon: 'bi-heart-fill',
    items: [
      'Creative Thinking',
      'Storytelling & Communication',
      'Collaboration & Teamwork',
      'Negotiation',
      'Analytical Thinking',
      'Time Management',
      'Attention to Detail',
      'Multitasking',
    ],
  },
  {
    title: 'Tools',
    icon: 'bi-tools',
    items: ['Microsoft Office'],
  },
];

export const EDUCATION = [
  {
    title: 'Bachelor’s Degree in Education',
    place: 'South Valley University',
    detail: 'Arabic Language and Islamic Studies Department',
    grade: 'Very Good with Honors',
    period: '09/2018 – 06/2022',
    icon: 'bi-mortarboard-fill',
  },
  {
    title: 'High School',
    place: 'Abo Bakr Experimental Language School',
    detail: 'Secondary education',
    grade: '92%',
    period: '09/2016 – 06/2018',
    icon: 'bi-book-fill',
  },
];

export const COURSES = [
  {
    title: 'Microsoft Office, Soft Skills, Content Writing & Marketing',
    period: '09/2019 – 11/2019',
  },
];

export const LANGUAGES = [
  { name: 'Arabic', level: 'Native', percent: 100 },
  { name: 'English', level: 'Intermediate (B1)', percent: 55 },
];


export interface Project {
  id: string;
  title: string;
  category: string;
  logo: string;
  text: string;
  tags: string[];
  posts: string[];
}

const posts = (id: string) => [1, 2, 3].map((n) => `images/posts/${id}-${n}.jpg`);

export const PROJECTS: Project[] = [
  {
    id: 'glowy',
    title: 'Glowy Skin',
    category: 'Laser & beauty center',
    logo: 'images/clients/glowy.png',
    text: 'Created engaging, informative content for a laser and beauty center, promoting skincare treatments, laser hair removal and aesthetic services. The goal was to show the center’s professionalism and modern technology with a friendly, trustworthy tone.',
    tags: ['Beauty', 'Social Media', 'Copywriting'],
    posts: posts('glowy'),
  },
  {
    id: 'hakim',
    title: 'Hakim Motorcycle Spare Parts',
    category: 'Automotive',
    logo: 'images/clients/hakim.png',
    text: 'Developed creative, customer-focused content for a motorcycle spare parts page. The goal was to make technical products feel approachable and exciting for riders while building trust and engagement around quality, reliability and value.',
    tags: ['Automotive', 'Product Posts', 'Engagement'],
    posts: posts('hakim'),
  },
  {
    id: 'inbox',
    title: 'InBox Restaurant',
    category: 'Pizza & fast food',
    logo: 'images/clients/inbox.png',
    text: 'Wrote simple, catchy content for a pizza and fast food page: short captions, promo posts and fun ideas that make people hungry and help the page get more likes and orders.',
    tags: ['Food', 'Captions', 'Promos'],
    posts: posts('inbox'),
  },
  {
    id: 'metro',
    title: 'Metro Restaurant',
    category: 'Traditional grill',
    logo: 'images/clients/metro.png',
    text: 'Developed creative copy and marketing content for a traditional grill restaurant, with storytelling about rich flavors, authentic recipes and a cozy dining atmosphere that turns simple meals into memorable experiences.',
    tags: ['Food', 'Storytelling', 'Copywriting'],
    posts: posts('metro'),
  },
  {
    id: 'fish-house',
    title: 'Fish House Restaurant',
    category: 'Seafood',
    logo: 'images/clients/fish-house.png',
    text: 'Helped a seafood restaurant bring its brand to life through creative storytelling and appetizing content, highlighting fresh dishes, the coastal vibe and a warm dining experience.',
    tags: ['Food', 'Branding', 'Storytelling'],
    posts: posts('fish-house'),
  },
  {
    id: 'dr-mina',
    title: 'Dr. Mina Ayman',
    category: 'Oncology clinic',
    logo: 'images/clients/dr-mina.png',
    text: 'Worked on content for an oncology clinic offering chemotherapy, immunotherapy and personalized follow-up care, delivering medical information with empathy and clarity to support patients through their healing journey.',
    tags: ['Healthcare', 'Video', 'Awareness'],
    posts: posts('dr-mina'),
  },
  {
    id: 'ma-store',
    title: 'MA Store',
    category: 'Mobile & Apple store',
    logo: 'images/clients/ma-store.png',
    text: 'Created marketing content for a mobile store specializing in Apple products and iPhones, highlighting genuine devices, latest releases and premium accessories, plus warranty, after-sales support and regular offers and prices.',
    tags: ['Retail', 'Offers', 'Product Posts'],
    posts: posts('ma-store'),
  },
  {
    id: 'driving-academy',
    title: 'International Academy for Driving Education',
    category: 'Driving academy',
    logo: 'images/clients/driving-academy.png',
    text: 'Created marketing content for a driving academy focused on building confident and responsible drivers, highlighting its expert instructors, modern training methods and commitment to road safety.',
    tags: ['Education', 'Marketing', 'Promotions'],
    posts: posts('driving-academy'),
  },
];

export const CLIENTS = [
  { name: 'InBox', logo: 'images/clients/inbox.png' },
  { name: 'Glowy Skin', logo: 'images/clients/glowy.png' },
  { name: 'Dr. Mina Ayman', logo: 'images/clients/dr-mina.png' },
  { name: 'Metro', logo: 'images/clients/metro.png' },
  { name: 'Fish House', logo: 'images/clients/fish-house.png' },
  { name: 'Hakim', logo: 'images/clients/hakim.png' },
  { name: 'MA Store', logo: 'images/clients/ma-store.png' },
  { name: 'Driving Academy', logo: 'images/clients/driving-academy.png' },
  { name: 'Mr. Reda Roshdy', logo: 'images/clients/reda-roshdy.png' },
];