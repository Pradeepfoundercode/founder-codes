import { preloadImage } from '../utils/imagePreloader';

const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || 'https://backend.foundercodes.com'
).replace(/\/+$/, '');

export const PORTFOLIO_QUERY_KEY = ['portfolio-projects'];

const CATEGORY_MAP = {
  'service provider': 'Service Provider',
  'e-commerce': 'E-Commerce',
  ecommerce: 'E-Commerce',
  grocery: 'E-Commerce',
  'food delivery': 'E-Commerce',
  healthcare: 'Healthcare',
  'health care': 'Healthcare',
  medical: 'Healthcare',
  hospital: 'Healthcare',
  hospitality: 'Hospitality',
  hostel: 'Hospitality',
  hotel: 'Hospitality',
  finance: 'Finance',
  logistics: 'Logistics',
  transporter: 'Logistics',
  education: 'Education',
  school: 'Education',
  'dating & matrimony': 'Dating & Matrimony',
  'dating & match': 'Dating & Matrimony',
  dating: 'Dating & Matrimony',
  matrimony: 'Dating & Matrimony',
};

function mapApiProject(item) {
  const rawCategory = (item.category || 'Project').trim();
  const categoryKey = rawCategory.toLowerCase();

  return {
    id: String(item.id),
    title: item.name,
    badge: rawCategory,
    category: CATEGORY_MAP[categoryKey] || 'Others',
    image: item.logo,
    description: item.description || '',
    tags: [...(item.technologies || [])]
      .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0))
      .map((tech) => tech.name)
      .filter(Boolean),
    platforms: [...(item.links || [])]
      .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0))
      .map((link) => {
        const type = (link.name || '').trim().toLowerCase();
        if (type === 'web') return { type: 'web', label: `${item.name} Web`, url: link.url };
        if (type === 'app' || type === 'android') {
          return { type: 'android', label: `${item.name} App`, url: link.url };
        }
        return null;
      })
      .filter(Boolean),
  };
}

export async function fetchPortfolioProjects() {
  const response = await fetch(`${API_BASE_URL}/api/projects.php`);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);

  const payload = await response.json();
  if (!payload?.success || !Array.isArray(payload?.data)) {
    throw new Error('Invalid portfolio API response');
  }

  const projects = payload.data.map(mapApiProject);
  const imageUrls = projects.map((p) => p.image).filter(Boolean);
  if (imageUrls.length > 0) {
    Promise.allSettled(imageUrls.map((url) => preloadImage(url, 'low')));
  }

  return projects;
}
