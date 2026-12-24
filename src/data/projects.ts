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
    slug: 'production-try-on',
    name: 'Virtual Glasses Try-On',
    repo: 'Rohil-Soni/Production_Try_On',
    tagline: 'Real-time virtual glasses try-on in the browser, sized to each shopper\'s own face.',
    overview: [
      'A browser-based virtual try-on for The Eyewear Project, built with MediaPipe FaceLandmarker and Three.js. Shoppers start with a quick face scan that measures pupillary distance from the iris, so frames are sized to their face. They then pick frames, colours, sizes, bridge fit and lens types, compare two looks, try on an uploaded photo, save or share a photo and add to bag.',
      'The glasses follow the full 3D head pose (yaw, pitch, roll and distance) and render at their real size in centimetres. Instead of relying on the camera angle MediaPipe assumes, a custom pose solver fits about 90 rigid face landmarks through a webcam-like camera model, which removes the phantom head turn on off-centre faces. A live face mesh hides the temples behind the head, and the temples bend to meet each head width.',
      'Face tracking runs in a Web Worker so it never blocks drawing, and rendering is frame-locked so the glasses do not trail the face. A zoom window finds faces far from the camera, and a lite rendering tier is used on touch devices. The app is static and can be embedded in another site with an iframe, which sends an add-to-bag message to the host page.',
    ],
    role: 'Sole developer: face tracking, 3D rendering, fit logic and UI',
    stack: ['TypeScript', 'Three.js', 'MediaPipe FaceLandmarker', 'WebGL', 'Web Workers', 'Vite', 'Vitest', 'GitHub Actions'],
    highlights: [
      'Face scan measures pupillary distance from the iris so frames are sized to each shopper',
      'Glasses follow full 3D head pose and render at real size in centimetres',
      'Custom pose solver fits about 90 landmarks through a webcam-like camera model',
      'Tracking runs in a Web Worker with frame-locked rendering, so glasses stay on the face',
      'Embeddable via iframe, with an add-to-bag message sent to the host page',
    ],
    tags: ['AR', 'Computer Vision', 'WebGL', 'E-commerce'],
    links: {
      repo: 'https://github.com/Rohil-Soni/Production_Try_On',
      live: 'https://rohil-soni.github.io/Production_Try_On/',
    },
    status: 'shipped',
    draft: false,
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
    slug: 'ar-hunt',
    name: 'AR Treasure Hunt',
    repo: 'Rohil-Soni/AR-Hunt',
    tagline: 'Android AR treasure hunt where teams scan real-world targets and solve riddles zone by zone.',
    overview: [
      'An Android AR treasure hunt built in Unity for a campus event. Teams log in, pick an unlocked zone on a map, scan real-world image targets and one 3D model target with the phone camera, and solve a riddle for each target they find.',
      'Solving a zone master riddle unlocks the next one. Zones are played in random order, then a fixed final zone, then a victory screen shows the team, score and time. Progress is saved, so it survives the app being closed or sent to the background, and a short how-to-play guide appears once for each new team.',
      'Vuforia Engine handles the tracking, and a single script owns the camera state, pausing it outside zones to save battery. The whole game runs in one scene, with zones, targets and riddles defined in data assets so content can change without touching code. The rework was checked with Edit Mode tests and Editor validation checks, and verified on a real phone.',
    ],
    role: 'Sole developer: AR tracking, game flow and UI',
    stack: ['C#', 'Unity 6', 'Vuforia Engine', 'URP', 'Input System', 'Android'],
    highlights: [
      'Scans 28 image targets plus a Vuforia Model Target with the phone camera',
      'One script owns the AR camera, paused outside zones to save battery',
      'Team progress survives the app being killed or sent to the background',
      'AR celebration with confetti appears on targets a team has solved',
      'Data-driven zones and riddles, with Edit Mode tests and Editor validation checks',
    ],
    tags: ['AR', 'Game', 'Unity', 'Mobile'],
    links: { repo: 'https://github.com/Rohil-Soni/AR-Hunt' },
    status: 'shipped',
    draft: false,
  },
  {
    slug: 'data-analizer-agent', name: 'Data_Analizer_Agent', repo: 'Rohil-Soni/Data_Analizer_Agent',
    tagline: '', overview: [], role: '', stack: [], highlights: [], tags: [],
    links: { repo: 'https://github.com/Rohil-Soni/Data_Analizer_Agent' },
    status: 'prototype', draft: true,
  },
  {
    slug: 'dare-tiles',
    name: 'Dare Tiles',
    repo: 'Rohil-Soni/Dare-Tiles',
    tagline: 'Halloween-themed AR party game for Android: point your phone at a poster and a random dare appears.',
    overview: [
      'A Halloween-themed AR party game for Android, built with Unity 6 and Vuforia Engine. Players point a phone at one of 18 printed Dare Tile posters, and a random dare appears on it in AR.',
      'The game has five levels of 20 dares each, getting harder as players move up, and every dare has its own countdown timer. The posters are tracked from a Vuforia device database, and the game flows from a start and instructions screen through level select and the five levels to an end screen.',
      'Editor tools generate every scene and the player settings, add a dare card to each poster target, and build the Android APK, so the whole game can be rebuilt from the project in a few menu clicks.',
    ],
    role: 'Sole developer: game design, AR setup and Editor tooling',
    stack: ['C#', 'Unity 6', 'Vuforia Engine', 'URP', 'Android'],
    highlights: [
      '18 printed poster targets tracked with a Vuforia device database',
      '5 levels of 20 dares each, getting harder as players progress',
      'Every dare has its own countdown timer',
      'Editor menu tools generate the scenes and build the Android APK',
    ],
    tags: ['AR', 'Game', 'Unity', 'Mobile'],
    links: { repo: 'https://github.com/Rohil-Soni/Dare-Tiles' },
    status: 'shipped',
    draft: false,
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