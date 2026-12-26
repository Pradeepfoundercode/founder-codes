import { useQuery } from '@tanstack/react-query';
import {
  fetchPortfolioProjects,
  PORTFOLIO_QUERY_KEY,
} from '../services/portfolioApi';

export function usePortfolioProjects() {
  return useQuery({
    queryKey: PORTFOLIO_QUERY_KEY,
    queryFn: fetchPortfolioProjects,
  });
}
