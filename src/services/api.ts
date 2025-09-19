const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Types for API responses
interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  errors?: Record<string, string>;
}

interface PaginatedResponse<T> {
  videos: T[];
  pagination: {
    currentPage: number;
    totalPages: number;
    totalVideos: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
  };
}

// API service class
class ApiService {
  private baseURL: string;
  private token: string | null = null;

  constructor(baseURL: string) {
    this.baseURL = baseURL;
    this.token = localStorage.getItem('authToken');
  }

  // Set authentication token
  setToken(token: string | null) {
    this.token = token;
    if (token) {
      localStorage.setItem('authToken', token);
    } else {
      localStorage.removeItem('authToken');
    }
  }

  // Get authentication headers
  private getHeaders(): HeadersInit {
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };

    if (this.token) {
      headers.Authorization = `Bearer ${this.token}`;
    }

    return headers;
  }

  // Generic API request method
  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    try {
      const url = `${this.baseURL}${endpoint}`;
      const response = await fetch(url, {
        ...options,
        headers: {
          ...this.getHeaders(),
          ...options.headers,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || `HTTP error! status: ${response.status}`);
      }

      return data;
    } catch (error) {
      console.error('API Request Error:', error);
      throw error;
    }
  }

  // Video endpoints
  async getVideos(params: {
    page?: number;
    limit?: number;
    category?: string;
    search?: string;
    sort?: string;
    featured?: boolean;
  } = {}): Promise<ApiResponse<PaginatedResponse<any>>> {
    const queryParams = new URLSearchParams();
    
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        queryParams.append(key, value.toString());
      }
    });

    const queryString = queryParams.toString();
    const endpoint = `/videos${queryString ? `?${queryString}` : ''}`;
    
    return this.request<PaginatedResponse<any>>(endpoint);
  }

  async getVideo(id: string): Promise<ApiResponse<any>> {
    return this.request<any>(`/videos/${id}`);
  }

  async createVideo(videoData: FormData): Promise<ApiResponse<any>> {
    try {
      const url = `${this.baseURL}/videos`;
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          Authorization: this.token ? `Bearer ${this.token}` : '',
        },
        body: videoData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || `HTTP error! status: ${response.status}`);
      }

      return data;
    } catch (error) {
      console.error('Create Video Error:', error);
      throw error;
    }
  }

  async updateVideo(id: string, videoData: any): Promise<ApiResponse<any>> {
    return this.request<any>(`/videos/${id}`, {
      method: 'PUT',
      body: JSON.stringify(videoData),
    });
  }

  async deleteVideo(id: string): Promise<ApiResponse<any>> {
    return this.request<any>(`/videos/${id}`, {
      method: 'DELETE',
    });
  }

  // Authentication endpoints
  async register(userData: {
    username: string;
    email: string;
    password: string;
    fullName?: string;
  }): Promise<ApiResponse<{ user: any; token: string }>> {
    return this.request<{ user: any; token: string }>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  }

  async login(credentials: {
    email: string;
    password: string;
  }): Promise<ApiResponse<{ user: any; token: string }>> {
    return this.request<{ user: any; token: string }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
  }

  async getProfile(): Promise<ApiResponse<any>> {
    return this.request<any>('/auth/profile');
  }

  async updateProfile(profileData: any): Promise<ApiResponse<any>> {
    return this.request<any>('/auth/profile', {
      method: 'PUT',
      body: JSON.stringify(profileData),
    });
  }

  // Bullet comment endpoints
  async getBulletComments(videoId: string): Promise<ApiResponse<any[]>> {
    return this.request<any[]>(`/bullet-comments/${videoId}`);
  }

  async createBulletComment(commentData: {
    videoId: string;
    text: string;
    timestamp: number;
    color?: string;
    type?: 'scroll' | 'top' | 'bottom';
    fontSize?: number;
  }): Promise<ApiResponse<any>> {
    return this.request<any>('/bullet-comments', {
      method: 'POST',
      body: JSON.stringify(commentData),
    });
  }

  // Health check
  async healthCheck(): Promise<ApiResponse<any>> {
    return this.request<any>('/health');
  }
}

// Create and export API service instance
export const apiService = new ApiService(API_BASE_URL);
export default apiService;