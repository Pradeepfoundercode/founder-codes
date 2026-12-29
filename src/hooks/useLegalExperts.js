import { useQuery } from '@tanstack/react-query';
import { getLegalExperts } from '../services/expertsApi';
import { preloadImage } from '../utils/imagePreloader';

export const LEGAL_EXPERTS_QUERY_KEY = ['legal-experts'];

export async function fetchAndPreloadLegalExperts() {
  const payload = await getLegalExperts();
  const experts = payload?.data || [];

  const imageUrls = experts.map((expert) => expert.image_url).filter(Boolean);
  if (imageUrls.length > 0) {
    await Promise.allSettled(imageUrls.map((url) => preloadImage(url, 'high')));
  }

  return experts;
}

export function useLegalExperts() {
  return useQuery({
    queryKey: LEGAL_EXPERTS_QUERY_KEY,
    queryFn: fetchAndPreloadLegalExperts,
  });
}
