import apiInstance from './apiInstance';

export const getVisitorCount = async () => {
  const { data } = await apiInstance.get('/api/visitor-count.php');
  return data;
};
