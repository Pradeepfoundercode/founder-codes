import apiInstance from './apiInstance';

export const getTeams = async () => {
  const { data } = await apiInstance.get('/api/teams.php');
  return data;
};
