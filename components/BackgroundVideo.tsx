'use client';

import React, { useEffect, useState, useRef, useCallback, useMemo } from 'react';
import { useHomepageAssets } from '@/hooks/useHomepageAssets';
import type { HomepageAsset } from '@/types/database';

interface BackgroundVideoProps {
  fallbackVideo?: string;
  fallbackVideoWebm?: string;
  fallbackPoster?: string;
  className?: string;
  preferStaticFallback?: boolean;
}

interface NavigatorConnectionLike {
  saveData?: boolean;
  effectiveType?: string;
}

interface BackgroundVideoMetadata {
  priority?: string;
  rotationInterval?: number;
  enableMobileOptimization?: boolean;
  autoplay?: boolean;
  muted?: boolean;
  loop?: boolean;
  preload?: string;
  webmUrl?: string;
  webm_url?: string;
  posterUrl?: string;
  poster_url?: string;
}

const getVideoMimeType = (url: string): string => {
  return /\.webm($|\?)/i.test(url) ? 'video/webm' : 'video/mp4';
};

const getMetadataString = (
  metadata: BackgroundVideoMetadata | null | undefined,
  keys: Array<keyof BackgroundVideoMetadata>
): string | null => {
  for (const key of keys) {
    const value = metadata?.[key];
    if (typeof value === 'string' && value.trim().length > 0) {
      return value;
    }
  }
  return null;
};

const BackgroundVideo: React.FC<BackgroundVideoProps> = ({
  fallbackVideo = '/videos/firestars.mp4',
  fallbackVideoWebm = '/videos/firestars.webm',
  fallbackPoster = '/images/firestars-poster.jpg',
  className = 'fixed inset-0 w-full h-full object-cover z-0',
  preferStaticFallback = false,
}) => {
  const { getActiveAssetsByType, isLoading, error } = useHomepageAssets({
    enabled: !preferStaticFallback,
  });
  const [videoError, setVideoError] = useState(false);
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [disableVideoPlayback, setDisableVideoPlayback] = useState(preferStaticFallback);
  const videoRef = useRef<HTMLVideoElement>(null);
  const rotationTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Get all active background videos from database
  const backgroundVideos = getActiveAssetsByType('background_video');
  
  // Create video list with fallback and sort by priority and sort_order
  const sortedVideos = useMemo(() => {
    const sortableVideos = backgroundVideos ? [...backgroundVideos] : [];
    return sortableVideos.sort((a: HomepageAsset, b: HomepageAsset) => {
      // First sort by priority (high > normal > low)
      const priorityOrder: { [key: string]: number } = { high: 3, normal: 2, low: 1 };
      const aMetadata = (a.metadata as BackgroundVideoMetadata | null) || null;
      const bMetadata = (b.metadata as BackgroundVideoMetadata | null) || null;
      const aPriority = priorityOrder[(aMetadata?.priority as string) || 'normal'] || 2;
      const bPriority = priorityOrder[(bMetadata?.priority as string) || 'normal'] || 2;

      if (aPriority !== bPriority) {
        return bPriority - aPriority;
      }

      // Then sort by sort_order
      return (a.sort_order || 0) - (b.sort_order || 0);
    });
  }, [backgroundVideos]);
  
  const videoList = sortedVideos.length > 0 
    ? sortedVideos.map((asset: HomepageAsset) => asset.file_url)
    : [fallbackVideo];
    
  // Get settings from the first video's metadata or use defaults
  const firstVideoMetadata = (sortedVideos[0]?.metadata as BackgroundVideoMetadata | null) ?? {};
  const rotationInterval =
    typeof firstVideoMetadata.rotationInterval === 'number'
      ? firstVideoMetadata.rotationInterval
      : 30;
  const enableMobileOptimization = firstVideoMetadata.enableMobileOptimization !== false;
  const autoPlay = firstVideoMetadata.autoplay !== false;
  const muted = firstVideoMetadata.muted !== false;
  const loop = firstVideoMetadata.loop !== false;
  const preload = typeof firstVideoMetadata.preload === 'string' ? firstVideoMetadata.preload : 'metadata';
  
  // Current video URL
  const currentVideoUrl = videoList[currentVideoIndex] || fallbackVideo;
  const currentVideoMetadata =
    (sortedVideos[currentVideoIndex]?.metadata as BackgroundVideoMetadata | null) ||
    firstVideoMetadata;
  const posterUrl = getMetadataString(currentVideoMetadata, ['posterUrl', 'poster_url']) || fallbackPoster;

  const sourceList = useMemo(() => {
    const sources: Array<{ src: string; type: string }> = [];
    const seen = new Set<string>();
    const addSource = (src: string | null | undefined) => {
      if (!src || seen.has(src)) return;
      seen.add(src);
      sources.push({ src, type: getVideoMimeType(src) });
    };

    const metadataWebmUrl = getMetadataString(currentVideoMetadata, ['webmUrl', 'webm_url']);
    const inferredWebmUrl = /\.mp4($|\?)/i.test(currentVideoUrl)
      ? currentVideoUrl.replace(/\.mp4($|\?)/i, '.webm$1')
      : null;

    // Prioritaskan WebM dulu untuk decoding/size yang lebih efisien.
    addSource(metadataWebmUrl);
    if (currentVideoUrl === fallbackVideo) {
      addSource(fallbackVideoWebm);
    }
    addSource(inferredWebmUrl);
    addSource(currentVideoUrl);

    if (sources.length === 0) {
      addSource(fallbackVideoWebm);
      addSource(fallbackVideo);
    }

    return sources;
  }, [currentVideoMetadata, currentVideoUrl, fallbackVideo, fallbackVideoWebm]);

  // Detect capability dan aktifkan mode fallback untuk device lemah
  useEffect(() => {
    if (preferStaticFallback) {
      setDisableVideoPlayback(true);
      return;
    }

    const checkDeviceCapabilities = () => {
      const mobile = window.innerWidth <= 768;
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const hasLowCpu = navigator.hardwareConcurrency <= 4;
      const connection = (navigator as Navigator & { connection?: NavigatorConnectionLike }).connection;
      const saveDataEnabled = connection?.saveData === true;
      const isVerySlowNetwork = connection?.effectiveType === 'slow-2g' || connection?.effectiveType === '2g';

      setIsMobile(mobile);
      setDisableVideoPlayback(prefersReducedMotion || saveDataEnabled || isVerySlowNetwork || (mobile && hasLowCpu));
    };
    
    checkDeviceCapabilities();
    window.addEventListener('resize', checkDeviceCapabilities);
    
    return () => window.removeEventListener('resize', checkDeviceCapabilities);
  }, [preferStaticFallback]);

  // Video rotation logic
  const rotateVideo = useCallback(() => {
    if (videoList.length > 1) {
      setCurrentVideoIndex((prevIndex) => 
        (prevIndex + 1) % videoList.length
      );
    }
  }, [videoList.length]);

  // Setup rotation timer
  useEffect(() => {
    if (disableVideoPlayback) {
      return;
    }

    if (videoList.length > 1 && rotationInterval > 0) {
      rotationTimerRef.current = setInterval(rotateVideo, rotationInterval * 1000);
      
      return () => {
        if (rotationTimerRef.current) {
          clearInterval(rotationTimerRef.current);
        }
      };
    }
  }, [rotateVideo, rotationInterval, videoList.length, disableVideoPlayback]);
  
  useEffect(() => {
    if (disableVideoPlayback) {
      return;
    }

    const video = videoRef.current;
    if (!video) return;

    // Reset error state when video URL changes
    setVideoError(false);

    const handleCanPlay = () => {
      if (autoPlay) {
        video.play().catch((err) => {
          console.warn('Video autoplay failed:', err);
        });
      }
    };

    const handleError = () => {
      setVideoError(true);
      console.error('Failed to load video:', currentVideoUrl);
      // Auto-rotate to next video on error if multiple videos available
      if (videoList.length > 1) {
        setTimeout(rotateVideo, 2000);
      }
    };

    const handleEnded = () => {
      // Rotate to next video when current video ends
      if (videoList.length > 1) {
        rotateVideo();
      } else if (loop) {
        // If only one video and loop is enabled, restart it
        video.currentTime = 0;
        video.play().catch((err) => {
          console.warn('Video replay failed:', err);
        });
      }
    };

    video.addEventListener('canplay', handleCanPlay);
    video.addEventListener('error', handleError);
    video.addEventListener('ended', handleEnded);

    return () => {
      video.removeEventListener('canplay', handleCanPlay);
      video.removeEventListener('error', handleError);
      video.removeEventListener('ended', handleEnded);
    };
  }, [currentVideoUrl, autoPlay, loop, rotateVideo, videoList.length, disableVideoPlayback]);

  // Don't render anything if there's an error loading assets
  if (error && !fallbackVideo) {
    console.error('Background video error:', error);
    return null;
  }

  // Mobile-optimized className
  const responsiveClassName = enableMobileOptimization && isMobile
    ? `${className} scale-110 sm:scale-100` // Slightly larger on mobile for better coverage
    : className;

  if (disableVideoPlayback) {
    return (
      <>
        <div
          className="fixed inset-0 bg-cover bg-center z-0"
          style={{ backgroundImage: `url('${posterUrl}')` }}
        />
        <div className="fixed inset-0 bg-[#030014]/70 z-[1] pointer-events-none" />
      </>
    );
  }

  return (
    <>
      {!videoError ? (
        <video
          ref={videoRef}
          className={responsiveClassName}
          autoPlay={autoPlay}
          muted={muted}
          loop={videoList.length === 1 ? loop : false} // Only loop if single video
          preload={isMobile ? 'none' : preload} // Optimize for mobile data usage
          poster={posterUrl}
          playsInline
          key={`${currentVideoUrl}-${currentVideoIndex}`} // Force re-render when URL changes
          style={{
            // Additional mobile optimizations
            ...(enableMobileOptimization && isMobile && {
              transform: 'scale(1.1)',
              transformOrigin: 'center center'
            })
          }}
        >
          {sourceList.map((source) => (
            <source key={source.src} src={source.src} type={source.type} />
          ))}
          {/* Fallback for browsers that don't support video */}
          <div className="fixed inset-0 bg-[#030014] z-0" />
        </video>
      ) : (
        // Fallback background if video fails to load
        <div
          className="fixed inset-0 bg-cover bg-center z-0"
          style={{ backgroundImage: `url('${posterUrl}')` }}
        />
      )}
      
      {/* Optional loading state */}
      {isLoading && (
        <div className="fixed inset-0 bg-[#030014] z-0 flex items-center justify-center">
          <div className="animate-pulse text-gray-500">
            {isMobile ? 'Loading...' : 'Loading video...'}
          </div>
        </div>
      )}
      
      {/* Video overlay for better text readability */}
      <div className="fixed inset-0 bg-[#030014]/70 z-[1] pointer-events-none" />
      
      {/* Video rotation indicator (only show if multiple videos) */}
       {videoList.length > 1 && (
         <div className="fixed bottom-4 right-4 z-[2] flex space-x-1">
           {videoList.map((_: string, index: number) => (
             <div
               key={index}
               className={`w-2 h-2 rounded-full transition-all duration-300 ${
                 index === currentVideoIndex 
                   ? 'bg-white/80' 
                   : 'bg-white/30'
               }`}
             />
           ))}
         </div>
       )}
    </>
  );
};

export default BackgroundVideo;
