import apiInstance from './apiInstance';

export const getGalleryPhotos = async (category) => {
  const params =
    category && category !== 'All Photos'
      ? { category: category.toLowerCase() }
      : undefined;

  const { data } = await apiInstance.get('/api/gallery.php', { params });
  return data;
};
