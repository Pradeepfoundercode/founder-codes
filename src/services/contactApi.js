import apiInstance from './apiInstance';

export const submitContactMessage = async (formData) => {
  const { data } = await apiInstance.post('/api/contact.php', formData);
  return data;
};

export const subscribeNewsletter = async (payload) => {
  const { data } = await apiInstance.post('/api/newsletter.php', payload);
  return data;
};
