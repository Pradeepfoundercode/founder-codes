import apiInstance from './apiInstance';

export const getProjects = async () => {
  const { data } = await apiInstance.get('/api/projects.php');
  return data;
};
