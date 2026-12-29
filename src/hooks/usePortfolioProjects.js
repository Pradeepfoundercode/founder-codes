import { useQuery } from '@tanstack/react-query';
import { getProjects } from '../services/portfolioApi';
import { preloadImage } from '../utils/imagePreloader';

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

function mapProject(item) {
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
        const name = (link.name || '').trim();
        const lower = name.toLowerCase();
        const url = link.url || '';
        if (!name && !url) return null;

        const isAndroid =
          lower.includes('app') ||
          lower.includes('android') ||
          lower.includes('play') ||
          url.includes('play.google.com');

        return {
          type: isAndroid ? 'android' : 'web',
          label: name,
          url,
        };
      })
      .filter(Boolean),
  };
}

export async function fetchAndPreloadProjects() {
  const payload = await getProjects();
  const projects = (payload?.data || []).map(mapProject);

  const imageUrls = projects.map((p) => p.image).filter(Boolean);
  if (imageUrls.length > 0) {
    const homeImages = imageUrls.slice(0, 6);
    const remainingImages = imageUrls.slice(6);

    await Promise.allSettled(
      homeImages.map((url) => preloadImage(url, 'high'))
    );

    if (remainingImages.length > 0) {
      void Promise.allSettled(
        remainingImages.map((url) => preloadImage(url, 'low'))
      );
    }
  }

  return projects;
}

export function usePortfolioProjects() {
  return useQuery({
    queryKey: PORTFOLIO_QUERY_KEY,
    queryFn: fetchAndPreloadProjects,
  });
}
