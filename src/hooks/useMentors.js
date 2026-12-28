import { useQuery } from '@tanstack/react-query';
import { getMentors } from '../services/mentorsApi';
import { preloadImage } from '../utils/imagePreloader';

export const MENTORS_QUERY_KEY = ['mentors'];

function mapMentor(item) {
  const logos = [...(item.logos || [])]
    .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0))
    .filter((logo) => Boolean(logo?.image_url));

  return {
    id: String(item.id),
    name: item.name,
    designation: item.designation || '',
    organization: item.organization || '',
    imageUrl: item.image_url,
    logos,
  };
}

export async function fetchAndPreloadMentors() {
  const payload = await getMentors();
  const mentors = [...(payload?.data || [])]
    .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0))
    .map(mapMentor);

  const imageUrls = mentors
    .flatMap((mentor) => [
      mentor.imageUrl,
      ...mentor.logos.map((logo) => logo.image_url),
    ])
    .filter(Boolean);

  if (imageUrls.length > 0) {
    void Promise.allSettled(imageUrls.map((url) => preloadImage(url, 'low')));
  }

  return mentors;
}

export function useMentors() {
  return useQuery({
    queryKey: MENTORS_QUERY_KEY,
    queryFn: fetchAndPreloadMentors,
  });
}
