import apiInstance from './apiInstance';

export const submitFeedback = async (payload) => {
  const { data } = await apiInstance.post('/api/feedback.php', payload);
  return data;
};
