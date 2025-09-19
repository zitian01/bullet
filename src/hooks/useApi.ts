import { useState, useEffect } from 'react';
import { apiService } from '../services/api';
import { Video } from '../types';

interface UseVideosOptions {
  page?: number;
  limit?: number;
  category?: string;
  search?: string;
  sort?: string;
  featured?: boolean;
}

interface UseVideosResult {
  videos: Video[];
  loading: boolean;
  error: string | null;
  pagination: {
    currentPage: number;
    totalPages: number;
    totalVideos: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
  } | null;
  refetch: () => void;
}

export const useVideos = (options: UseVideosOptions = {}): UseVideosResult => {
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState<{
    currentPage: number;
    totalPages: number;
    totalVideos: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
  } | null>(null);

  const fetchVideos = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await apiService.getVideos(options);
      
      if (response.success && response.data) {
        setVideos(response.data.videos);
        setPagination(response.data.pagination);
      } else {
        throw new Error(response.message || 'Failed to fetch videos');
      }
    } catch (err) {
      console.error('Error fetching videos:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch videos');
      // Fallback to mock data if API fails
      if (process.env.NODE_ENV === 'development') {
        console.warn('Falling back to mock data due to API error');
        const { mockVideos } = await import('../data/mockVideos');
        setVideos(mockVideos);
        setPagination({
          currentPage: 1,
          totalPages: Math.ceil(mockVideos.length / (options.limit || 16)),
          totalVideos: mockVideos.length,
          hasNextPage: mockVideos.length > (options.limit || 16),
          hasPrevPage: false,
        });
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVideos();
  }, [
    options.page,
    options.limit,
    options.category,
    options.search,
    options.sort,
    options.featured,
  ]);

  return {
    videos,
    loading,
    error,
    pagination,
    refetch: fetchVideos,
  };
};

// Hook for single video
export const useVideo = (id: string | null) => {
  const [video, setVideo] = useState<Video | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) {
      setVideo(null);
      return;
    }

    const fetchVideo = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const response = await apiService.getVideo(id);
        
        if (response.success && response.data) {
          setVideo(response.data);
        } else {
          throw new Error(response.message || 'Failed to fetch video');
        }
      } catch (err) {
        console.error('Error fetching video:', err);
        setError(err instanceof Error ? err.message : 'Failed to fetch video');
      } finally {
        setLoading(false);
      }
    };

    fetchVideo();
  }, [id]);

  return { video, loading, error };
};

// Hook for API health check
export const useApiHealth = () => {
  const [isHealthy, setIsHealthy] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkHealth = async () => {
      try {
        setLoading(true);
        const response = await apiService.healthCheck();
        setIsHealthy(response.success);
      } catch (error) {
        console.error('API Health Check Failed:', error);
        setIsHealthy(false);
      } finally {
        setLoading(false);
      }
    };

    checkHealth();
    
    // Check health every 30 seconds
    const interval = setInterval(checkHealth, 30000);
    
    return () => clearInterval(interval);
  }, []);

  return { isHealthy, loading };
};