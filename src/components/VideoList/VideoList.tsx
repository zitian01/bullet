import React, { useState, useMemo } from 'react';
import { Video } from '../../types';
import { VideoCard } from '../VideoCard/VideoCard';
import { Pagination } from '../Pagination/Pagination';
import styles from './VideoList.module.css';

interface VideoListProps {
  videos: Video[];
  onVideoClick: (video: Video) => void;
  initialItemsPerPage?: number;
}

export const VideoList: React.FC<VideoListProps> = ({
  videos,
  onVideoClick,
  initialItemsPerPage = 16
}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(initialItemsPerPage);

  const totalPages = Math.ceil(videos.length / itemsPerPage);
  
  const currentVideos = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return videos.slice(startIndex, endIndex);
  }, [videos, currentPage, itemsPerPage]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    // Scroll to top when page changes
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleItemsPerPageChange = (newItemsPerPage: number) => {
    setItemsPerPage(newItemsPerPage);
    // Reset to first page when items per page changes
    setCurrentPage(1);
  };

  if (videos.length === 0) {
    return (
      <div className={styles.empty}>
        <div className={styles.emptyIcon}>📹</div>
        <h3 className={styles.emptyTitle}>No Videos Available</h3>
        <p className={styles.emptyDescription}>
          There are currently no video content available to play
        </p>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2 className={styles.title}>
          Recommended Videos 
          <span className={styles.count}>({videos.length})</span>
        </h2>
        <div className={styles.filters}>
          {/* Future: Add sorting and filtering options */}
        </div>
      </div>

      <div className={styles.grid}>
        {currentVideos.map((video) => (
          <VideoCard
            key={video.id}
            video={video}
            onClick={onVideoClick}
          />
        ))}
      </div>

      {totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          itemsPerPage={itemsPerPage}
          totalItems={videos.length}
          onPageChange={handlePageChange}
          onItemsPerPageChange={handleItemsPerPageChange}
        />
      )}
    </div>
  );
};