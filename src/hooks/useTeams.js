import { useQuery } from '@tanstack/react-query';
import { getTeams } from '../services/teamsApi';
import { preloadImage } from '../utils/imagePreloader';

export const TEAMS_QUERY_KEY = ['teams'];

export async function fetchAndPreloadTeams() {
  const payload = await getTeams();
  const teams = payload?.data || [];

  const imageUrls = teams.map((member) => member.image_url).filter(Boolean);
  if (imageUrls.length > 0) {
    await Promise.allSettled(imageUrls.map((url) => preloadImage(url, 'high')));
  }

  return teams;
}

export function useTeams() {
  return useQuery({
    queryKey: TEAMS_QUERY_KEY,
    queryFn: fetchAndPreloadTeams,
  });
}
