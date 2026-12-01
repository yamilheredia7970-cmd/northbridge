export interface HeroActionItem {
  id: 'primary' | 'secondary';
  label: string;
  href: string;
}

export interface HeroContentData {
  eyebrow: string;
  headline: string;
  description: string;
  supportingLabel: string;
  actions: {
    primary: HeroActionItem;
    secondary: HeroActionItem;
  };
  media: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
}

export const HERO_CONTENT: HeroContentData = {
  eyebrow: 'BUSINESS CONSULTING FOR GROWING COMPANIES',
  headline: 'Clarity for today. Direction for tomorrow.',
  description:
    'We help small and mid-sized businesses strengthen their financial foundations, define strategic priorities and improve operational performance.',
  supportingLabel: 'STRATEGY · FINANCE · OPERATIONS',
  actions: {
    primary: {
      id: 'primary',
      label: 'Explore Our Services',
      href: '/services/',
    },
    secondary: {
      id: 'secondary',
      label: 'Schedule a Consultation',
      href: '/contact/',
    },
  },
  media: {
    src: '/src/assets/images/northbridge_hero_office_1796138310799.jpg',
    alt: 'Two senior business consultants reviewing printed strategic and financial documents together at a natural oak table in a sunlit executive boardroom.',
    width: 1200,
    height: 1600,
  },
};

export interface ServicePillar {
  number: string;
  title: string;
  summary: string;
  capabilities: string[];
}

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    number: '01',
    title: 'Financial Advisory',
    summary: 'Disciplined financial management and forward-looking visibility for ownership and leadership teams.',
    capabilities: [
      'Financial Planning & Analysis',
      'Budgeting & Forecasting',
      'Financial Performance Analysis',
      'Cash Flow Management',
    ],
  },
  {
    number: '02',
    title: 'Business Strategy',
    summary: 'Structured strategic planning grounded in market reality and measurable commercial priorities.',
    capabilities: [
      'Business Planning',
      'Growth Strategy',
      'Market & Competitor Analysis',
      'Performance Measurement',
    ],
  },
  {
    number: '03',
    title: 'Operational Efficiency',
    summary: 'Practical process alignment that reduces friction and strengthens day-to-day execution.',
    capabilities: [
      'Process Improvement',
      'Workflow Optimization',
      'Operational Performance',
      'Resource Management',
    ],
  },
];
