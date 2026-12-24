import type {
  Education,
  Experience,
  Profile,
  SkillWithCategory,
} from '@/types/database';

// Data statis situs. Dipakai sebagai cadangan oleh API saat Supabase tidak
// bisa dihubungi, sehingga halaman publik tidak pernah tampil kosong.

export const SITE_URL = 'https://muhbagussaputro.my.id';

export const CONTACT = {
  name: 'Muh Bagus Saputro',
  email: 'muhbagussaputro.id@gmail.com',
  phoneDisplay: '0813-9178-2589',
  phoneIntl: '6281391782589',
  location: 'Indonesia (tersedia remote)',
  github: 'https://github.com/BagusCPaste',
  linkedin: 'https://linkedin.com/in/gusaja',
} as const;

// Data cadangan tidak boleh ter-cache, supaya situs langsung kembali ke data
// Supabase begitu koneksinya pulih.
export const FALLBACK_HEADERS = {
  'Cache-Control': 'no-store',
  'X-Data-Source': 'fallback',
} as const;

const EPOCH = '2025-01-01T00:00:00.000Z';

export const fallbackProfile: Profile = {
  id: 'static-profile',
  full_name: 'Muh Bagus Saputro',
  headline: 'Full Stack Developer & Mobile Developer',
  summary:
    'Full Stack Developer & Mobile Developer dengan pengalaman lebih dari 3 tahun merancang, membangun, dan mengelola aplikasi web dan mobile. Terbiasa mengerjakan frontend hingga backend: POS, ERP, e-commerce, CRM, sampai otomasi berbasis AI.',
  email: CONTACT.email,
  phone: CONTACT.phoneDisplay,
  location: CONTACT.location,
  github_url: CONTACT.github,
  linkedin_url: CONTACT.linkedin,
  twitter_url: null,
  website_url: SITE_URL,
  hero_strings: [
    'Full Stack Developer & Mobile Developer',
    'Web Development with Laravel, React and Next.js',
    'POS, ERP and E-commerce Systems',
    'Android Development with Kotlin and Java',
  ],
  created_at: EPOCH,
  updated_at: EPOCH,
};

const education = (
  id: string,
  sort_order: number,
  data: Pick<
    Education,
    'institution' | 'degree' | 'field_of_study' | 'start_date' | 'end_date' | 'description'
  >
): Education => ({
  id: `static-education-${id}`,
  gpa: null,
  logo_url: null,
  is_current: false,
  sort_order,
  created_at: EPOCH,
  updated_at: EPOCH,
  ...data,
});

export const fallbackEducation: Education[] = [
  education('udinus', 1, {
    institution: 'Universitas Dian Nuswantoro',
    degree: 'Sarjana',
    field_of_study: 'Teknik Informatika',
    start_date: '2021-09-01',
    end_date: '2025-02-01',
    description: 'Fokus pada pengembangan aplikasi web dan mobile, machine learning, dan basis data.',
  }),
  education('bangkit', 2, {
    institution: 'Bangkit Academy',
    degree: 'Program Sertifikat',
    field_of_study: 'Mobile Development (Kotlin)',
    start_date: '2024-02-01',
    end_date: '2024-07-01',
    description: 'Pengembangan Android dengan Kotlin. Proyek akhir: ISALAT, aplikasi penerjemah bahasa isyarat dengan TensorFlow Lite.',
  }),
  education('smk', 3, {
    institution: 'SMK Tunas Harapan Pati',
    degree: 'SMK',
    field_of_study: 'Teknik Komputer dan Jaringan',
    start_date: '2018-07-01',
    end_date: '2021-06-01',
    description: 'Dasar jaringan komputer, troubleshooting perangkat keras, dan pengembangan aplikasi Android dengan Java.',
  }),
];

const experience = (
  id: string,
  sort_order: number,
  data: Pick<Experience, 'title' | 'company' | 'location' | 'start_date' | 'end_date' | 'description'>
): Experience => ({
  id: `static-experience-${id}`,
  company_logo_url: null,
  is_current: false,
  sort_order,
  created_at: EPOCH,
  updated_at: EPOCH,
  ...data,
});

export const fallbackExperience: Experience[] = [
  experience('bengkel-coding', 1, {
    title: 'Web Development Mentor',
    company: 'Bengkel Coding',
    location: 'Semarang, Indonesia',
    start_date: '2024-02-01',
    end_date: '2024-12-31',
    description: 'Membimbing PHP Native dan membangun sistem bimbingan online dengan Laravel dan Next.js.',
  }),
  experience('bangkit', 2, {
    title: 'Mobile Development Cohort (Kotlin)',
    company: 'Bangkit Academy',
    location: 'Remote, Indonesia',
    start_date: '2024-02-01',
    end_date: '2024-07-31',
    description: 'Proyek Android dengan Kotlin, MVVM, dan Jetpack Compose, termasuk ISALAT untuk penerjemahan bahasa isyarat.',
  }),
  experience('it-center-pati', 3, {
    title: 'Fullstack Mobile Development (Java)',
    company: 'IT Center Pati',
    location: 'Pati, Jawa Tengah',
    start_date: '2020-11-01',
    end_date: '2021-01-31',
    description: 'Aplikasi Android koperasi simpan pinjam: anggota, transaksi, dan integrasi API.',
  }),
];

const skill = (
  id: string,
  name: string,
  description: string,
  categoryName: string,
  icon: string,
  sort_order: number
): SkillWithCategory => ({
  id: `static-skill-${id}`,
  name,
  category_id: null,
  proficiency_level: 4,
  icon_url: null,
  icon_name: icon,
  years_experience: 3,
  description,
  is_featured: true,
  sort_order,
  created_at: EPOCH,
  category: {
    id: `static-skill-category-${id}`,
    name: categoryName,
    description: null,
    icon_name: icon,
    sort_order,
    created_at: EPOCH,
  },
});

export const fallbackSkills: SkillWithCategory[] = [
  skill('laravel', 'Laravel & PHP', 'Backend, REST API, autentikasi, serta sistem POS, ERP, dan CRM.', 'Backend', 'Server', 1),
  skill('next', 'Next.js & React', 'Antarmuka web modern dengan TypeScript dan Tailwind CSS.', 'Frontend', 'Monitor', 2),
  skill('node', 'Node.js, Express & NestJS', 'API, webhook, integrasi payment gateway, dan antrean kerja.', 'Backend', 'FileCode', 3),
  skill('android', 'Android & Flutter', 'Aplikasi mobile dengan Kotlin, Java, Jetpack Compose, dan Flutter.', 'Mobile', 'Smartphone', 4),
  skill('database', 'PostgreSQL & MySQL', 'Desain skema, optimasi query, dan migrasi data.', 'Database', 'Database', 5),
  skill('ai', 'Python & Otomasi AI', 'FastAPI, pemrosesan video, speech-to-text, dan integrasi LLM.', 'AI', 'Brain', 6),
];
