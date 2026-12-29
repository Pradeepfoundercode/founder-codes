import { useQuery } from '@tanstack/react-query';
import { getTestimonials } from '../services/testimonialsApi';
import { preloadImage } from '../utils/imagePreloader';

export const TESTIMONIALS_QUERY_KEY = ['testimonials'];

export async function fetchAndPreloadTestimonials() {
  const payload = await getTestimonials();
  const testimonials = [...(payload?.data || [])].sort(
    (a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0)
  );

  const imageUrls = testimonials.map((item) => item.image_url).filter(Boolean);
  if (imageUrls.length > 0) {
    void Promise.allSettled(imageUrls.map((url) => preloadImage(url, 'low')));
  }

  return testimonials;
}

export function useTestimonials() {
  return useQuery({
    queryKey: TESTIMONIALS_QUERY_KEY,
    queryFn: fetchAndPreloadTestimonials,
  });
}
