import { useQuery } from '@tanstack/react-query';
import { getGalleryPhotos } from '../services/galleryApi';

export function useGalleryPhotos(category = 'All Photos') {
  return useQuery({
    queryKey: ['gallery-photos', category],
    queryFn: () => getGalleryPhotos(category),
    select: (payload) =>
      (payload?.data || []).map((item) => ({
        id: String(item.id),
        src: item.image_url,
        alt: item.alt_text || item.title || 'Founder Code gallery photo',
      })),
  });
}
