import apiInstance from './apiInstance';

export const getTestimonials = async () => {
  const { data } = await apiInstance.get('/api/testimonials.php');
  return data;
};
