import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';
import {
  FALLBACK_HEADERS,
  fallbackEducation,
  fallbackExperience,
  fallbackSkills,
} from '@/lib/site-data';

const PUBLIC_CACHE_HEADERS = {
  'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=600',
};

const cachedJson = (payload: unknown, status = 200) =>
  NextResponse.json(payload, {
    status,
    headers: PUBLIC_CACHE_HEADERS,
  });

const fallbackSection = (section: string | null) => {
  switch (section) {
    case 'education':
      return fallbackEducation;
    case 'experience':
      return fallbackExperience;
    case 'skills':
      return fallbackSkills;
    case 'timeline':
      return { education: fallbackEducation, experience: fallbackExperience };
    default:
      return {
        education: fallbackEducation,
        experience: fallbackExperience,
        skills: fallbackSkills,
      };
  }
};

const fallbackResponse = (section: string | null, reason: unknown) => {
  console.error('About fallback:', reason);
  return NextResponse.json(
    { success: true, data: fallbackSection(section) },
    { headers: FALLBACK_HEADERS }
  );
};

// Get about data (education, experience, skills)
export async function GET(request: NextRequest) {
  const section = new URL(request.url).searchParams.get('section'); // education, experience, skills, timeline

  try {
    if (section === 'education') {
      const { data: education, error } = await supabaseAdmin
        .from('education')
        .select('*')
        .order('sort_order', { ascending: true })
        .order('start_date', { ascending: false });

      if (error) {
        return fallbackResponse(section, error);
      }

      return cachedJson({
        success: true,
        data: education,
      });
    }

    if (section === 'experience') {
      const { data: experience, error } = await supabaseAdmin
        .from('experience')
        .select('*')
        .order('sort_order', { ascending: true })
        .order('start_date', { ascending: false });

      if (error) {
        return fallbackResponse(section, error);
      }

      return cachedJson({
        success: true,
        data: experience,
      });
    }

    if (section === 'skills') {
      const { data: skills, error } = await supabaseAdmin
        .from('skills')
        .select(`
          *,
          category:skill_categories(*)
        `)
        .order('sort_order', { ascending: true });

      if (error) {
        return fallbackResponse(section, error);
      }

      return cachedJson({
        success: true,
        data: skills,
      });
    }

    if (section === 'timeline') {
      const [educationResult, experienceResult] = await Promise.all([
        supabaseAdmin
          .from('education')
          .select('*')
          .order('sort_order', { ascending: true })
          .order('start_date', { ascending: false }),
        supabaseAdmin
          .from('experience')
          .select('*')
          .order('sort_order', { ascending: true })
          .order('start_date', { ascending: false }),
      ]);

      if (educationResult.error || experienceResult.error) {
        return fallbackResponse(section, educationResult.error || experienceResult.error);
      }

      return cachedJson({
        success: true,
        data: {
          education: educationResult.data,
          experience: experienceResult.data,
        },
      });
    }

    // Get all about data
    const [educationResult, experienceResult, skillsResult] = await Promise.all([
      supabaseAdmin
        .from('education')
        .select('*')
        .order('sort_order', { ascending: true })
        .order('start_date', { ascending: false }),
      
      supabaseAdmin
        .from('experience')
        .select('*')
        .order('sort_order', { ascending: true })
        .order('start_date', { ascending: false }),
      
      supabaseAdmin
        .from('skills')
        .select(`
          *,
          category:skill_categories(*)
        `)
        .order('sort_order', { ascending: true })
    ]);

    if (educationResult.error || experienceResult.error || skillsResult.error) {
      return fallbackResponse(
        section,
        educationResult.error || experienceResult.error || skillsResult.error
      );
    }

    return cachedJson({
      success: true,
      data: {
        education: educationResult.data,
        experience: experienceResult.data,
        skills: skillsResult.data,
      },
    });

  } catch (error) {
    return fallbackResponse(section, error);
  }
}
