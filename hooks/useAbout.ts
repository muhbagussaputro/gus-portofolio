import { useState, useEffect } from 'react';
import { Education, Experience, SkillWithCategory, ApiResponse, Profile } from '@/types/database';

interface AboutData {
  education: Education[];
  experience: Experience[];
}

interface UseAboutReturn {
  data: AboutData | null;
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

const ABOUT_CACHE_TTL_MS = 60_000;

let cachedProfile: Profile | null = null;
let cachedProfileAt = 0;
let inflightProfileRequest: Promise<Profile> | null = null;

let cachedAboutData: AboutData | null = null;
let cachedAboutDataAt = 0;
let inflightAboutDataRequest: Promise<AboutData> | null = null;

let cachedSkills: SkillWithCategory[] | null = null;
let cachedSkillsAt = 0;
let inflightSkillsRequest: Promise<SkillWithCategory[]> | null = null;

const CACHEABLE_FETCH_OPTIONS: RequestInit = {
  cache: 'force-cache',
};

async function requestProfile(forceRefresh: boolean): Promise<Profile> {
  const now = Date.now();

  if (!forceRefresh && cachedProfile && now - cachedProfileAt < ABOUT_CACHE_TTL_MS) {
    return cachedProfile;
  }

  if (!forceRefresh && inflightProfileRequest) {
    return inflightProfileRequest;
  }

  const fetchOptions = forceRefresh
    ? { cache: 'no-store' as const }
    : CACHEABLE_FETCH_OPTIONS;

  inflightProfileRequest = fetch('/api/profile', fetchOptions)
    .then(async (response) => {
      if (!response.ok) {
        throw new Error('Failed to fetch profile');
      }

      const result: ApiResponse<Profile> = await response.json();
      if (!result.data) {
        throw new Error(result.error || 'Failed to fetch profile');
      }

      cachedProfile = result.data;
      cachedProfileAt = Date.now();
      return result.data;
    })
    .finally(() => {
      inflightProfileRequest = null;
    });

  return inflightProfileRequest;
}

async function requestSkills(forceRefresh: boolean): Promise<SkillWithCategory[]> {
  const now = Date.now();

  if (!forceRefresh && cachedSkills && now - cachedSkillsAt < ABOUT_CACHE_TTL_MS) {
    return cachedSkills;
  }

  if (!forceRefresh && inflightSkillsRequest) {
    return inflightSkillsRequest;
  }

  const fetchOptions = forceRefresh
    ? { cache: 'no-store' as const }
    : CACHEABLE_FETCH_OPTIONS;

  inflightSkillsRequest = fetch('/api/about?section=skills', fetchOptions)
    .then(async (response) => {
      if (!response.ok) {
        throw new Error('Failed to fetch skills data');
      }

      const result: ApiResponse<SkillWithCategory[]> = await response.json();
      if (!result.data) {
        throw new Error(result.error || 'Failed to fetch skills data');
      }

      cachedSkills = result.data;
      cachedSkillsAt = Date.now();
      return result.data;
    })
    .finally(() => {
      inflightSkillsRequest = null;
    });

  return inflightSkillsRequest;
}

async function requestAboutData(forceRefresh: boolean): Promise<AboutData> {
  const now = Date.now();

  if (!forceRefresh && cachedAboutData && now - cachedAboutDataAt < ABOUT_CACHE_TTL_MS) {
    return cachedAboutData;
  }

  if (!forceRefresh && inflightAboutDataRequest) {
    return inflightAboutDataRequest;
  }

  const fetchOptions = forceRefresh
    ? { cache: 'no-store' as const }
    : CACHEABLE_FETCH_OPTIONS;

  inflightAboutDataRequest = fetch('/api/about?section=timeline', fetchOptions)
    .then(async (response) => {
      if (!response.ok) {
        throw new Error('Failed to fetch about data');
      }

      const result: ApiResponse<AboutData> = await response.json();
      if (!result.data) {
        throw new Error(result.error || 'Failed to fetch about data');
      }

      cachedAboutData = result.data;
      cachedAboutDataAt = Date.now();
      return result.data;
    })
    .finally(() => {
      inflightAboutDataRequest = null;
    });

  return inflightAboutDataRequest;
}

export function useAbout(): UseAboutReturn {
  const [data, setData] = useState<AboutData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchAboutData = async (forceRefresh = false) => {
    try {
      setLoading(true);
      setError(null);

      const aboutData = await requestAboutData(forceRefresh);
      setData(aboutData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAboutData();
  }, []);

  return {
    data,
    loading,
    error,
    refetch: () => {
      void fetchAboutData(true);
    },
  };
}

// Individual hooks for specific sections
export function useEducation() {
  const [education, setEducation] = useState<Education[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchEducation = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch('/api/about?section=education', CACHEABLE_FETCH_OPTIONS);
        const result: ApiResponse<Education[]> = await response.json();

        if (result.data) {
          setEducation(result.data);
        } else {
          setError(result.error || 'Failed to fetch education data');
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchEducation();
  }, []);

  return { education, loading, error };
}

export function useExperience() {
  const [experience, setExperience] = useState<Experience[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchExperience = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch('/api/about?section=experience', CACHEABLE_FETCH_OPTIONS);
        const result: ApiResponse<Experience[]> = await response.json();

        if (result.data) {
          setExperience(result.data);
        } else {
          setError(result.error || 'Failed to fetch experience data');
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchExperience();
  }, []);

  return { experience, loading, error };
}

export function useSkills() {
  const [skills, setSkills] = useState<SkillWithCategory[]>(cachedSkills || []);
  const [loading, setLoading] = useState(cachedSkills === null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchSkills = async () => {
      try {
        setLoading(true);
        setError(null);

        const data = await requestSkills(false);
        setSkills(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchSkills();
  }, []);

  return { skills, loading, error };
}

// Profile hook for hero/about info
export function useProfile() {
  const [profile, setProfile] = useState<Profile | null>(cachedProfile);
  const [loading, setLoading] = useState(cachedProfile === null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await requestProfile(false);
        setProfile(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  return { profile, loading, error };
}
