import apiInstance from './apiInstance';

export const getMentors = async () => {
  const { data } = await apiInstance.get('/api/mentors.php');
  return data;
};

export const getLegalExperts = async () => {
  const { data } = await apiInstance.get('/api/legal-experts.php');
  return data;
};
