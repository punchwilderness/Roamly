import { useQuery } from '@tanstack/react-query';
import api from '../api/axios';

function useTour(slug) {
  return useQuery({
    queryKey: ['tour', slug],
    queryFn: async () => {
      const response = await api.get(`/tours/slug/${slug}`);
      return response.data;
    },
    enabled: !!slug, // Only run the query if slug is provided
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}

export default useTour;
