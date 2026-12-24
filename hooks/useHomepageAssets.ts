'use client';

import { useState, useEffect, useMemo } from 'react';
import { HomepageAsset } from '@/types/database';

interface UseHomepageAssetsReturn {
  assets: HomepageAsset[];
  profilePhotos: HomepageAsset[];
  backgroundVideos: HomepageAsset[];
  animations: HomepageAsset[];
  logos: HomepageAsset[];
  socialMediaImages: HomepageAsset[];
  isLoading: boolean;
  error: string | null;
  refreshAssets: () => Promise<void>;
  getActiveAssetByType: (assetType: string) => HomepageAsset | null;
  getActiveAssetsByType: (assetType: string) => HomepageAsset[];
}

interface UseHomepageAssetsOptions {
  enabled?: boolean;
}

const ASSETS_CACHE_TTL_MS = 60_000;
const CACHEABLE_FETCH_OPTIONS: RequestInit = {
  cache: 'force-cache',
};

let cachedAssets: HomepageAsset[] | null = null;
let cachedAt = 0;
let inflightAssetsRequest: Promise<HomepageAsset[]> | null = null;

async function requestHomepageAssets(forceRefresh: boolean): Promise<HomepageAsset[]> {
  const now = Date.now();

  if (!forceRefresh && cachedAssets && now - cachedAt < ASSETS_CACHE_TTL_MS) {
    return cachedAssets;
  }

  if (!forceRefresh && inflightAssetsRequest) {
    return inflightAssetsRequest;
  }

  const fetchOptions = forceRefresh
    ? { cache: 'no-store' as const }
    : CACHEABLE_FETCH_OPTIONS;

  inflightAssetsRequest = fetch('/api/homepage-assets?is_active=true', fetchOptions)
    .then(async (response) => {
      if (!response.ok) {
        throw new Error(`Failed to fetch assets: ${response.statusText}`);
      }

      const data = (await response.json()) as HomepageAsset[];
      cachedAssets = data;
      cachedAt = Date.now();
      return data;
    })
    .finally(() => {
      inflightAssetsRequest = null;
    });

  return inflightAssetsRequest;
}

export const useHomepageAssets = ({
  enabled = true,
}: UseHomepageAssetsOptions = {}): UseHomepageAssetsReturn => {
  const [assets, setAssets] = useState<HomepageAsset[]>(cachedAssets || []);
  const [isLoading, setIsLoading] = useState(enabled && cachedAssets === null);
  const [error, setError] = useState<string | null>(null);

  const fetchAssets = async (forceRefresh = false) => {
    try {
      setIsLoading(true);
      setError(null);

      const data = await requestHomepageAssets(forceRefresh);
      setAssets(data);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch homepage assets';
      setError(errorMessage);
      console.error('Error fetching homepage assets:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (!enabled) {
      setIsLoading(false);
      return;
    }

    fetchAssets();
  }, [enabled]);

  // Filter assets by type
  const profilePhotos = useMemo(
    () => assets.filter((asset) => asset.asset_type === 'profile_photo'),
    [assets]
  );
  const backgroundVideos = useMemo(
    () => assets.filter((asset) => asset.asset_type === 'background_video'),
    [assets]
  );
  const animations = useMemo(
    () => assets.filter((asset) => asset.asset_type === 'animation'),
    [assets]
  );
  const logos = useMemo(
    () => assets.filter((asset) => asset.asset_type === 'logo'),
    [assets]
  );
  const socialMediaImages = useMemo(
    () => assets.filter((asset) => asset.asset_type === 'social_media_image'),
    [assets]
  );

  // Get the first active asset of a specific type
  const getActiveAssetByType = (assetType: string): HomepageAsset | null => {
    const filteredAssets = assets.filter(
      asset => asset.asset_type === assetType && asset.is_active
    );
    
    if (filteredAssets.length === 0) return null;
    
    // Return the asset with the lowest sort_order (first in the list)
    return filteredAssets.sort((a, b) => a.sort_order - b.sort_order)[0];
  };

  // Get all active assets of a specific type
  const getActiveAssetsByType = (assetType: string): HomepageAsset[] => {
    return assets
      .filter(asset => asset.asset_type === assetType && asset.is_active)
      .sort((a, b) => a.sort_order - b.sort_order);
  };

  const refreshAssets = async () => {
    if (!enabled) return;
    await fetchAssets(true);
  };

  return {
    assets,
    profilePhotos,
    backgroundVideos,
    animations,
    logos,
    socialMediaImages,
    isLoading,
    error,
    refreshAssets,
    getActiveAssetByType,
    getActiveAssetsByType,
  };
};
