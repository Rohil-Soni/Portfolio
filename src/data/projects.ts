export type Project = {
  slug: string;
  name: string;
  repo: string; // "owner/name"
  tagline: string;
  overview: string[]; // paragraphs
  role: string;
  stack: string[];
  highlights: string[];
  tags: string[];
  links: { repo: string; live?: string; demo?: string };
  status: 'shipped' | 'live' | 'prototype' | 'research';
  draft: boolean;
  model?: string; // path to a GLB, used from Phase 5; leave unset until then
};

// Every entry is a draft until Rohil has written it up (set draft: false to publish).
// `status` is a placeholder on drafts and gets its real value in the content step.
export const projects: Project[] = [
  {
    slug: 'banquet-intern', name: 'Banquet_Intern', repo: 'deveshkumar0902/Banquet_Intern',
    tagline: '', overview: [], role: '', stack: [], highlights: [], tags: [],
    links: { repo: 'https://github.com/deveshkumar0902/Banquet_Intern' },
    status: 'prototype', draft: true,
  },
  {
    slug: 'production-try-on', name: 'Production_Try_On', repo: 'Rohil-Soni/Production_Try_On',
    tagline: '', overview: [], role: '', stack: [], highlights: [], tags: [],
    links: { repo: 'https://github.com/Rohil-Soni/Production_Try_On' },
    status: 'prototype', draft: true,
  },
  {
    slug: 'madam-marketing', name: 'Madam_Marketing', repo: 'ruchikamadame/Madam_Marketing',
    tagline: '', overview: [], role: '', stack: [], highlights: [], tags: [],
    links: { repo: 'https://github.com/ruchikamadame/Madam_Marketing' },
    status: 'prototype', draft: true,
  },
  {
    slug: 'vouched', name: 'Vouched', repo: 'Vouched26/Vouched',
    tagline: '', overview: [], role: '', stack: [], highlights: [], tags: [],
    links: { repo: 'https://github.com/Vouched26/Vouched' },
    status: 'prototype', draft: true,
  },
  {
    slug: 'path-planning', name: 'Path_Planning', repo: 'Rohil-Soni/Path_Planning',
    tagline: '', overview: [], role: '', stack: [], highlights: [], tags: [],
    links: { repo: 'https://github.com/Rohil-Soni/Path_Planning' },
    status: 'prototype', draft: true,
  },
  {
    slug: 'careviaweb', name: 'careviaweb', repo: 'ashvingalav982-oss/careviaweb',
    tagline: '', overview: [], role: '', stack: [], highlights: [], tags: [],
    links: { repo: 'https://github.com/ashvingalav982-oss/careviaweb' },
    status: 'prototype', draft: true,
  },
  {
    slug: 'bioethix', name: 'Bioethix', repo: 'Rohil-Soni/Bioethix',
    tagline: '', overview: [], role: '', stack: [], highlights: [], tags: [],
    links: { repo: 'https://github.com/Rohil-Soni/Bioethix' },
    status: 'prototype', draft: true,
  },
  {
    slug: '3d-car-racer', name: '3d_Car_Racer', repo: 'Rohil-Soni/3d_Car_Racer',
    tagline: '', overview: [], role: '', stack: [], highlights: [], tags: [],
    links: { repo: 'https://github.com/Rohil-Soni/3d_Car_Racer' },
    status: 'prototype', draft: true,
  },
  {
    slug: 'ghost-guide', name: 'Ghost-Guide', repo: 'Rohil-Soni/Ghost-Guide',
    tagline: '', overview: [], role: '', stack: [], highlights: [], tags: [],
    links: { repo: 'https://github.com/Rohil-Soni/Ghost-Guide' },
    status: 'prototype', draft: true,
  },
  {
    slug: 'minor', name: 'minor', repo: 'Techusic/minor',
    tagline: '', overview: [], role: '', stack: [], highlights: [], tags: [],
    links: { repo: 'https://github.com/Techusic/minor' },
    status: 'prototype', draft: true,
  },
  {
    slug: 'doc-update', name: 'Doc-Update', repo: 'Chitra9xh/Doc-Update',
    tagline: '', overview: [], role: '', stack: [], highlights: [], tags: [],
    links: { repo: 'https://github.com/Chitra9xh/Doc-Update' },
    status: 'prototype', draft: true,
  },
  {
    slug: 'ar-hunt', name: 'AR-Hunt', repo: 'Rohil-Soni/AR-Hunt',
    tagline: '', overview: [], role: '', stack: [], highlights: [], tags: [],
    links: { repo: 'https://github.com/Rohil-Soni/AR-Hunt' },
    status: 'prototype', draft: true,
  },
  {
    slug: 'data-analizer-agent', name: 'Data_Analizer_Agent', repo: 'Rohil-Soni/Data_Analizer_Agent',
    tagline: '', overview: [], role: '', stack: [], highlights: [], tags: [],
    links: { repo: 'https://github.com/Rohil-Soni/Data_Analizer_Agent' },
    status: 'prototype', draft: true,
  },
  {
    slug: 'dare-tiles', name: 'Dare-Tiles', repo: 'Rohil-Soni/Dare-Tiles',
    tagline: '', overview: [], role: '', stack: [], highlights: [], tags: [],
    links: { repo: 'https://github.com/Rohil-Soni/Dare-Tiles' },
    status: 'prototype', draft: true,
  },
  {
    slug: 'space-salvager', name: 'Space-Salvager', repo: 'Rohil-Soni/Space-Salvager',
    tagline: '', overview: [], role: '', stack: [], highlights: [], tags: [],
    links: { repo: 'https://github.com/Rohil-Soni/Space-Salvager' },
    status: 'prototype', draft: true,
  },
  {
    slug: 'game-runner', name: 'Game_Runner', repo: 'Rohil-Soni/Game_Runner',
    tagline: '', overview: [], role: '', stack: [], highlights: [], tags: [],
    links: { repo: 'https://github.com/Rohil-Soni/Game_Runner' },
    status: 'prototype', draft: true,
  },
  {
    slug: 'f1-car', name: 'F1-car', repo: 'Rohil-Soni/F1-car',
    tagline: '', overview: [], role: '', stack: [], highlights: [], tags: [],
    links: { repo: 'https://github.com/Rohil-Soni/F1-car' },
    status: 'prototype', draft: true,
  },
  {
    slug: 'bakery', name: 'Bakery', repo: 'Rohil-Soni/Bakery',
    tagline: '', overview: [], role: '', stack: [], highlights: [], tags: [],
    links: { repo: 'https://github.com/Rohil-Soni/Bakery' },
    status: 'prototype', draft: true,
  },
];

export function getPublishedProjects(): Project[] {
  return projects.filter((project) => !project.draft);
}