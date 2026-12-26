import { useQuery } from '@tanstack/react-query';
import { fetchGalleryPhotos } from '../services/galleryApi';

export function useGalleryPhotos(category = 'All Photos') {
  return useQuery({
    queryKey: ['gallery-photos', category],
    queryFn: () => fetchGalleryPhotos(category),
  });
}
