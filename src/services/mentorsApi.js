import apiInstance from './apiInstance';

export const getMentors = async () => {
  const { data } = await apiInstance.get('/api/mentors.php');
  return data;
};
