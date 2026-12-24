import { useState, useEffect, useCallback } from 'react';
import { Testimonial, ApiResponse } from '@/types/database';

const CACHEABLE_FETCH_OPTIONS: RequestInit = {
  cache: 'force-cache',
};

interface UseTestimonialsOptions {
  featured?: boolean;
  limit?: number;
}

interface UseTestimonialsReturn {
  testimonials: Testimonial[];
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

export function useTestimonials(options: UseTestimonialsOptions = {}): UseTestimonialsReturn {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTestimonials = useCallback(async (forceRefresh = false) => {
    try {
      setLoading(true);
      setError(null);

      const params = new URLSearchParams();
      
      if (options.featured) params.append('featured', 'true');
      if (options.limit) params.append('limit', options.limit.toString());

      const response = await fetch(
        `/api/testimonials?${params}`,
        forceRefresh ? { cache: 'no-store' } : CACHEABLE_FETCH_OPTIONS
      );
      const data: ApiResponse<Testimonial[]> = await response.json();

      if (data.data) {
        setTestimonials(data.data);
      } else {
        setError(data.error || 'Failed to fetch testimonials');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  }, [options.featured, options.limit]);

  useEffect(() => {
    void fetchTestimonials();
  }, [fetchTestimonials]);

  return {
    testimonials,
    loading,
    error,
    refetch: () => {
      void fetchTestimonials(true);
    },
  };
}
