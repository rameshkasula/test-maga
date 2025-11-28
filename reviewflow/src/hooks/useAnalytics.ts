import { useQuery } from '@tanstack/react-query'

import { fetchAnalyticsSnapshot } from '@/api/mockAnalytics'

export const analyticsKeys = {
  snapshot: ['analytics', 'snapshot'] as const,
}

export function useAnalytics() {
  return useQuery({
    queryKey: analyticsKeys.snapshot,
    queryFn: fetchAnalyticsSnapshot,
    staleTime: 1000 * 60,
  })
}
