import { useQuery } from '@tanstack/react-query';
import { getMentors } from '../services/expertsApi';
import { preloadImage } from '../utils/imagePreloader';

export const MENTORS_QUERY_KEY = ['mentors'];

export async function fetchAndPreloadMentors() {
  const payload = await getMentors();
  const mentors = payload?.data || [];

  const imageUrls = mentors
    .flatMap((mentor) => [
      mentor.image_url,
      ...(mentor.logos || []).map((logo) => logo.image_url),
    ])
    .filter(Boolean);

  if (imageUrls.length > 0) {
    await Promise.allSettled(imageUrls.map((url) => preloadImage(url, 'high')));
  }

  return mentors;
}

export function useMentors() {
  return useQuery({
    queryKey: MENTORS_QUERY_KEY,
    queryFn: fetchAndPreloadMentors,
  });
}
