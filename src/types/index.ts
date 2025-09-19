export interface BulletComment {
  id: string;
  text: string;
  color: string;
  fontSize: number;
  type: 'scroll' | 'top' | 'bottom';
  timestamp: number;
  duration: number;
  speed: number;
  track?: number;
}

export interface VideoPlayerState {
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  isMuted: boolean;
  isFullscreen: boolean;
}

export interface BulletScreenSettings {
  enabled: boolean;
  opacity: number;
  fontSize: number;
  speed: number;
  density: number;
  blockTypes: string[];
}

export interface CommentInputState {
  text: string;
  color: string;
  type: 'scroll' | 'top' | 'bottom';
  fontSize: number;
}

export interface Video {
  id: string;
  title: string;
  thumbnail: string;
  src: string;
  duration: number;
  views: number;
  uploadDate: string;
  author: string;
  description?: string;
}

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  itemsPerPage: number;
  totalItems: number;
  onPageChange: (page: number) => void;
  onItemsPerPageChange?: (itemsPerPage: number) => void;
}

export interface VideoListState {
  videos: Video[];
  currentPage: number;
  itemsPerPage: number;
  loading: boolean;
  searchQuery: string;
}