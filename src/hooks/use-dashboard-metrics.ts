import { useQuery } from '@tanstack/react-query'
import { fetchDashboardMetrics } from '@/api/dashboard'

export const useDashboardMetrics = () =>
  useQuery({
    queryKey: ['dashboard-metrics'],
    queryFn: fetchDashboardMetrics,
    staleTime: 1000 * 60 * 10,
  })
