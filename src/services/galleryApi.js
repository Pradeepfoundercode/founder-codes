const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || 'https://backend.foundercodes.com'
).replace(/\/+$/, '');

export async function fetchGalleryPhotos(category = 'All Photos') {
  const query =
    category && category !== 'All Photos'
      ? `?category=${encodeURIComponent(category.toLowerCase())}`
      : '';

  const res = await fetch(`${API_BASE_URL}/api/gallery.php${query}`);
  const payload = await res.json();
  if (!res.ok || !payload?.success) throw new Error('Failed to load gallery');

  return (payload.data || []).map((item) => ({
    id: String(item.id),
    src: item.image_url,
    alt: item.alt_text || item.title || 'FounderCode gallery photo',
  }));
}
