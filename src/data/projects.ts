export interface Project {
  id: string;
  name: string;
  category: string;
  description: string;
  url: string;
  logo: string; // path em /public/images/logos/ ou URL externa
  screenshot: string; // path em /public/images/screenshots/ ou URL externa
  color: string; // hex da marca
  tags: string[];
  featured?: boolean;
  demo?: boolean;
  inProduction?: boolean;
}

export const projects: Project[] = [
  {
    id: 'ana-souza',
    name: 'Ana Souza Psicóloga',
    category: 'Saúde / Profissional Liberal',
    description: 'Site institucional para psicóloga com agendamento via WhatsApp e blog de artigos.',
    url: 'https://ana-souza-site.vercel.app/',
    logo: '/images/logos/ana-souza.svg',
    screenshot: '/images/screenshots/ana-souza.webp',
    color: '#2D7D8A',
    tags: ['Astro', 'Tailwind', 'WhatsApp Integration', 'SEO'],
    featured: true,
  },
  {
    id: 'tolk-dj',
    name: 'TOLK DJ Internacional',
    category: 'Entretenimento / Artista',
    description: 'Portfolio interativo para DJ internacional com player de áudio, agenda de shows e press kit.',
    url: 'https://tolk-phi.vercel.app/',
    logo: '/images/logos/tolk.svg',
    screenshot: '/images/screenshots/tolk.webp',
    color: '#E84D2F',
    tags: ['Astro', 'GSAP', 'Audio API', 'i18n'],
    featured: true,
  },
  {
    id: 'paulo-andre',
    name: 'Paulo André Engenharia',
    category: 'Engenharia / Consultoria',
    description: 'Site corporativo para engenheiro mecânico e de segurança do trabalho com formulário de leads e portfólio de cases.',
    url: 'https://paulo-andre.vercel.app/',
    logo: '/images/logos/paulo-andre.svg',
    screenshot: '/images/screenshots/paulo-andre.webp',
    color: '#4FD2FF',
    tags: ['HTML', 'CSS', 'GSAP', 'Lenin', 'Formspree'],
    featured: true,
  },
  {
    id: 'pousada-tropical',
    name: 'Pousada Tropical',
    category: 'Hotelaria / Turismo',
    description: 'Site de pousada com galeria imersiva, reservas via WhatsApp e integração com Google Maps.',
    url: 'https://pousada-tropical-engppb.vercel.app/',
    logo: '/images/logos/pousada-tropical.svg',
    screenshot: '/images/screenshots/pousada-tropical.webp',
    color: '#1A8C6E',
    tags: ['Astro', 'Tailwind', 'WhatsApp', 'Map Integration'],
    featured: true,
  },
  {
    id: 'lady',
    name: 'Lady (Em Produção)',
    category: 'Moda / E-commerce',
    description: 'E-commerce de moda feminina com carrinho, checkout Mercado Pago e painel admin — em desenvolvimento.',
    url: '#',
    logo: '/images/logos/lady.svg',
    screenshot: '/images/screenshots/lady.webp',
    color: '#C47A9E',
    tags: ['Astro', 'React', 'Mercado Pago', 'Sanity CMS'],
    demo: true,
    inProduction: false,
  },
];

export const getFeaturedProjects = () => projects.filter(p => p.featured);
export const getAllProjects = () => projects;
export const getProjectById = (id: string) => projects.find(p => p.id === id);