import { useQuery } from '@tanstack/react-query';
import { getGalleryPhotos } from '../services/galleryApi';
import { preloadImage } from '../utils/imagePreloader';

export async function fetchAndPreloadGalleryPhotos(category = 'All Photos') {
  const payload = await getGalleryPhotos(category);
  const imageUrls = (payload?.data || [])
    .map((item) => item.image_url)
    .filter(Boolean);

  if (imageUrls.length > 0) {
    await Promise.allSettled(imageUrls.map((url) => preloadImage(url, 'high')));
  }

  return payload;
}

export function useGalleryPhotos(category = 'All Photos') {
  return useQuery({
    queryKey: ['gallery-photos', category],
    queryFn: () => fetchAndPreloadGalleryPhotos(category),
    select: (payload) =>
      (payload?.data || []).map((item) => ({
        id: String(item.id),
        src: item.image_url,
        alt: item.alt_text || item.title || 'Founder Code gallery photo',
      })),
  });
}
