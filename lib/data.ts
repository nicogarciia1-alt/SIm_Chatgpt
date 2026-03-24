import { Category, Product } from './types';

export const PLATFORM_COMMISSION = 0.12;

export const categories: Category[] = [
  {
    id: 'data-telemetry',
    name: '📊 Data & Telemetry',
    slug: 'data-telemetry',
    children: ['iRacing', 'Assetto Corsa', 'Assetto Corsa Competizione', 'rFactor 2', 'Automobilista 2'].map((sim) => ({
      id: `data-${sim.toLowerCase().replaceAll(' ', '-')}`,
      name: sim,
      slug: sim.toLowerCase().replaceAll(' ', '-')
    }))
  },
  {
    id: 'setups',
    name: '⚙️ Setups',
    slug: 'setups',
    children: ['iRacing', 'Assetto Corsa', 'Assetto Corsa Competizione', 'rFactor 2', 'Automobilista 2'].map((sim) => ({
      id: `setups-${sim.toLowerCase().replaceAll(' ', '-')}`,
      name: `${sim} (car/track)`,
      slug: `setups-${sim.toLowerCase().replaceAll(' ', '-')}`
    }))
  },
  {
    id: 'performance-analysis',
    name: '📈 Performance & Analysis',
    slug: 'performance-analysis',
    children: ['Telemetry analysis', 'Race reports', 'Coaching files'].map((name) => ({
      id: name.toLowerCase().replaceAll(' ', '-'),
      name,
      slug: name.toLowerCase().replaceAll(' ', '-')
    }))
  },
  {
    id: 'strategy',
    name: '🧠 Strategy',
    slug: 'strategy',
    children: ['Race strategies', 'Tire management', 'Fuel strategies'].map((name) => ({ id: name.toLowerCase().replaceAll(' ', '-'), name, slug: name.toLowerCase().replaceAll(' ', '-') }))
  },
  {
    id: 'tools',
    name: '🧮 Tools & Calculators',
    slug: 'tools',
    children: ['Excel tools', 'Google Sheets tools', 'Notion templates'].map((name) => ({ id: name.toLowerCase().replaceAll(' ', '-'), name, slug: name.toLowerCase().replaceAll(' ', '-') }))
  },
  {
    id: 'liveries',
    name: '🎨 Liveries',
    slug: 'liveries',
    children: ['By sim', 'By car'].map((name) => ({ id: name.toLowerCase().replaceAll(' ', '-'), name, slug: name.toLowerCase().replaceAll(' ', '-') }))
  },
  {
    id: 'mods',
    name: '🧩 Mods',
    slug: 'mods',
    children: ['Tracks', 'Cars', 'UI mods'].map((name) => ({ id: name.toLowerCase().replaceAll(' ', '-'), name, slug: name.toLowerCase().replaceAll(' ', '-') }))
  },
  {
    id: 'championships',
    name: '🏆 Championships',
    slug: 'championships',
    children: ['Full championship packages', 'League systems'].map((name) => ({ id: name.toLowerCase().replaceAll(' ', '-'), name, slug: name.toLowerCase().replaceAll(' ', '-') }))
  },
  {
    id: 'training',
    name: '🎮 Training Packs',
    slug: 'training-packs',
    children: ['Track guides', 'Practice sessions'].map((name) => ({ id: name.toLowerCase().replaceAll(' ', '-'), name, slug: name.toLowerCase().replaceAll(' ', '-') }))
  }
];

export const mockProducts: Product[] = [
  {
    id: 'p1',
    title: 'GT3 Spa Telemetry Pack - Beginner to Pro',
    description: '60 laps of annotated telemetry from ACC with comparison overlays and coaching notes.',
    category: 'Data & Telemetry',
    subcategory: 'Assetto Corsa Competizione',
    price: 24,
    tags: ['GT3', 'Beginner', 'ACC'],
    featured: true,
    trendingScore: 93,
    previewUrl: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70',
    fileType: '.zip',
    seller: { id: 'u1', name: 'RaceCraft Labs', rating: 4.8, reviews: 145 }
  },
  {
    id: 'p2',
    title: 'iRacing Fuel & Tire Strategy Calculator',
    description: 'Google Sheets tool for race-length planning, weather offsets, and stint optimizer.',
    category: 'Tools & Calculators',
    subcategory: 'Google Sheets tools',
    price: 12,
    tags: ['F1', 'Endurance', 'iRacing'],
    featured: true,
    trendingScore: 88,
    previewUrl: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6',
    fileType: 'external_link',
    seller: { id: 'u2', name: 'PitWall Ops', rating: 4.7, reviews: 82 }
  },
  {
    id: 'p3',
    title: 'Monza GT3 Race Weekend Training Pack',
    description: 'Track guide PDFs, braking references, and 3 progressive practice sessions.',
    category: 'Training Packs',
    subcategory: 'Track guides',
    price: 17,
    tags: ['GT3', 'Monza', 'Training'],
    trendingScore: 79,
    previewUrl: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341',
    fileType: '.pdf',
    seller: { id: 'u3', name: 'Apex Academy', rating: 4.9, reviews: 214 }
  }
];
