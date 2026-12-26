import apiInstance from './apiInstance';

export const submitContactMessage = async (formData) => {
  const { data } = await apiInstance.post('/api/contact.php', formData);
  return data;
};
