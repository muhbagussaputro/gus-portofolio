import type { ProjectWithDetails } from '@/types/database';

// Sumber data semua proyek yang tampil di situs.
// Aturan: proyek kantor/klien tidak boleh memuat nama klien, tautan, atau
// gambar, kecuali demo publik yang memang disetujui (department-store-erp). `role` hanya diisi bila perannya memang diketahui.

export type ProjectKind = 'kantor' | 'klien';

export type CategoryId =
  | 'unggulan'
  | 'e-commerce'
  | 'retail-pos'
  | 'fintech'
  | 'crm-sales'
  | 'ai-video-konten'
  | 'messaging'
  | 'edukasi-operasional'
  | 'website-tools-game';

export interface Project {
  slug: string;
  title: string;
  description: string;
  tech: string[];
  category: CategoryId;
  icon: string;
  role?: string;
  kind?: ProjectKind;
  url?: string;
  image?: string;
}

export const CATEGORIES: { id: CategoryId; label: string }[] = [
  { id: 'e-commerce', label: 'E-commerce' },
  { id: 'retail-pos', label: 'Retail & POS' },
  { id: 'fintech', label: 'Fintech' },
  { id: 'crm-sales', label: 'CRM & Sales' },
  { id: 'ai-video-konten', label: 'AI, Video & Konten' },
  { id: 'messaging', label: 'Messaging' },
  { id: 'edukasi-operasional', label: 'Edukasi & Operasional' },
  { id: 'website-tools-game', label: 'Website, Tools & Game' },
];

type Entry = Omit<Project, 'category'>;

const group = (category: CategoryId, entries: Entry[]): Project[] =>
  entries.map((entry) => ({ ...entry, category }));

const shot = (slug: string) => `/images/projects/${slug}.webp`;

export const projects: Project[] = [
  ...group('unggulan', [
    {
      slug: 'digital-mall',
      title: 'Multi-Tenant Digital Mall Platform',
      role: 'Lead developer',
      description: 'Platform mal digital dengan toko sendiri untuk tiap merchant: tema per toko, stok multi-gudang, dan checkout.',
      tech: ['Next.js', 'NestJS', 'PostgreSQL', 'Redis'],
      icon: 'store',
      url: 'https://shop.gusaja.com',
      image: shot('digital-mall'),
    },
    {
      slug: 'department-store-erp',
      title: 'Department Store ERP & POS Multi-Cabang',
      role: 'Main developer, tim 8 orang',
      kind: 'kantor',
      description: 'Back-office dan kasir untuk banyak cabang: pembelian, stok, HPP FIFO, kasir, dan laporan.',
      tech: ['Laravel', 'PostgreSQL', 'Redis', 'Docker'],
      icon: 'building',
      url: 'https://department.muhbagussaputro.my.id',
    },
    {
      slug: 'bouquet-shop',
      title: 'Bouquet Shop dengan QRIS',
      role: 'Solo full-stack',
      description: 'Toko buket online: katalog, pesanan custom lewat WhatsApp, checkout QRIS, dan dashboard admin.',
      tech: ['Next.js', 'PostgreSQL', 'R2'],
      icon: 'flower',
      url: 'https://famoa-bouquet.gusaja.com',
      image: shot('bouquet-shop'),
    },
    {
      slug: 'sales-workspace',
      title: 'Sales Workspace dengan Asisten AI',
      role: 'Developer',
      kind: 'klien',
      description: 'Ruang kerja untuk tim sales yang dilengkapi asisten AI.',
      tech: ['Next.js', 'Express', 'PostgreSQL'],
      icon: 'sparkles',
    },
    {
      slug: 'ai-video-clipper',
      title: 'AI Video Clipper',
      role: 'Solo',
      description: 'Mengubah video panjang menjadi klip 9:16 bersubtitle lewat bot Telegram.',
      tech: ['Python', 'FastAPI', 'Redis', 'FFmpeg'],
      icon: 'scissors',
    },
    {
      slug: 'customer-service-crm',
      title: 'Customer Service CRM, Live Chat & WhatsApp',
      role: 'Main developer',
      kind: 'kantor',
      description: 'CRM untuk tim layanan pelanggan dengan live chat real-time dan integrasi WhatsApp.',
      tech: ['Laravel', 'MySQL', 'Pusher'],
      icon: 'headset',
    },
    {
      slug: 'digital-subscription-store',
      title: 'Digital Subscription Store QRIS',
      role: 'Developer',
      description: 'Toko langganan digital dengan pembayaran QRIS.',
      tech: ['Nuxt', 'Node.js'],
      icon: 'qr',
      url: 'https://layanan-murah.gusaja.com',
      image: shot('digital-subscription-store'),
    },
    {
      slug: 'short-drama-streaming',
      title: 'Short-Drama Streaming Platform',
      role: 'Developer',
      description: 'Platform streaming drama pendek berepisode.',
      tech: ['Next.js', 'Python'],
      icon: 'clapperboard',
      url: 'https://drama-gratis.gusaja.com',
      image: shot('short-drama-streaming'),
    },
  ]),

  ...group('e-commerce', [
    { slug: 'white-label-ecommerce', title: 'White-Label E-commerce Multi-Brand', role: 'Core contributor', kind: 'kantor', description: 'Satu basis e-commerce untuk banyak brand.', tech: ['Laravel', 'Lumen', 'Vue'], icon: 'layers' },
    { slug: 'belanja-ai', title: 'BelanjaAI', description: 'Belanja dengan bantuan AI.', tech: ['Laravel', 'Next.js', 'Embeddings'], icon: 'sparkles' },
    { slug: 'shopify-jewelry', title: 'Shopify Jewelry Store', description: 'Toko perhiasan dengan charm builder.', tech: ['Shopify'], icon: 'gem' },
  ]),

  ...group('retail-pos', [
    { slug: 'retail-pos-inventory', title: 'POS & Inventory Retail', role: 'Main full-stack', kind: 'kantor', description: 'Kasir berbasis web dengan pemindaian barcode/QR, varian produk, stok multi-gudang, dan rekonsiliasi shift.', tech: ['Laravel', 'Vue 3', 'PostgreSQL'], icon: 'scan' },
    { slug: 'wholesale-stock-sales', title: 'Wholesale Stock & Sales', role: 'Main developer', kind: 'kantor', description: 'Pengelolaan stok dan penjualan grosir.', tech: ['Laravel', 'MySQL'], icon: 'boxes' },
    { slug: 'restaurant-pos', title: 'Restaurant POS + Kitchen Display', role: 'Contributor', kind: 'kantor', description: 'Kasir restoran yang terhubung ke layar dapur.', tech: ['Laravel', 'Pusher'], icon: 'utensils' },
    { slug: 'pos-print-bridge', title: 'POS Print Bridge', role: 'Contributor', kind: 'kantor', description: 'Aplikasi desktop penghubung POS dan printer.', tech: ['Electron', 'Express'], icon: 'printer' },
    { slug: 'data-migration', title: 'Data Migration & Stock Reconciliation', role: 'Contributor', kind: 'kantor', description: 'Migrasi data dan pencocokan stok antar sistem.', tech: ['Python', 'MySQL', 'PostgreSQL'], icon: 'database' },
    { slug: 'pos-umkm', title: 'POS UMKM', description: 'Kasir untuk UMKM dengan cetak struk Bluetooth.', tech: ['Laravel', 'Android'], icon: 'receipt' },
  ]),

  ...group('fintech', [
    { slug: 'ppob-app', title: 'PPOB Multi-Cabang', role: 'Contributor, integrasi Xendit', kind: 'klien', description: 'Aplikasi PPOB untuk banyak cabang: aplikasi Flutter, API Express, dan panel admin React.', tech: ['Flutter', 'Express', 'React'], icon: 'smartphone' },
    { slug: 'game-topup-gateway', title: 'Game Top-Up Payment Gateway API', description: 'API pembayaran untuk top-up game.', tech: ['Laravel 12', 'Midtrans', 'Xendit'], icon: 'card' },
    { slug: 'qris-payment-hook', title: 'QRIS Payment Hook', description: 'Aplikasi Android yang meneruskan pembayaran QRIS ke webhook.', tech: ['Kotlin', 'Android', 'Webhook'], icon: 'qr' },
  ]),

  ...group('crm-sales', [
    { slug: 'crm-analytics', title: 'CRM Analytics Dashboard', role: 'Contributor', kind: 'kantor', description: 'Dashboard analitik untuk data CRM.', tech: ['Laravel', 'PostgreSQL'], icon: 'chart' },
    { slug: 'after-sales-complaint', title: 'After-Sales Complaint System', kind: 'klien', description: 'Sistem keluhan purnajual dengan bot menu.', tech: ['TypeScript', 'PostgreSQL', 'Docker'], icon: 'ticket' },
    { slug: 'leadsli', title: 'LeadSLI', description: 'Lead engine dari Google Maps dan WhatsApp.', tech: ['Next.js', 'Node.js'], icon: 'map' },
    { slug: 'field-sales', title: 'Field Sales Operations App', kind: 'klien', description: 'Aplikasi operasional untuk tim sales lapangan.', tech: ['React', 'Express'], icon: 'route' },
    { slug: 'crm-saas-kreatif', title: 'CRM SaaS Usaha Kreatif', description: 'CRM berbentuk SaaS untuk usaha kreatif.', tech: ['Laravel', 'React'], icon: 'palette' },
    { slug: 'ai-customer-service', title: 'AI Customer Service Integration', description: 'Integrasi AI ke layanan pelanggan di Chatwoot.', tech: ['Node.js', 'Chatwoot'], icon: 'bot' },
  ]),

  ...group('ai-video-konten', [
    { slug: 'carousel-studio', title: 'Carousel Studio & HTML-to-Image API', description: 'Pembuat carousel media sosial dan API untuk mengubah HTML menjadi gambar.', tech: ['Node.js', 'n8n'], icon: 'image', url: 'https://api-img.gusaja.com', image: shot('carousel-studio') },
    { slug: 'multi-model-ai-chat', title: 'Multi-Model AI Chat', description: 'Satu ruang chat untuk berbagai model AI.', tech: ['JavaScript', 'LLM API'], icon: 'bot', url: 'https://chat-ai.gusaja.com', image: shot('multi-model-ai-chat') },
    { slug: 'ai-video-editor', title: 'AI Video Editor Agent', description: 'Agen AI untuk menyunting video.', tech: ['Python', 'FFmpeg'], icon: 'scissors' },
    { slug: 'programmatic-video', title: 'Programmatic Video Engine', description: 'Mesin pembuat video lewat kode.', tech: ['Node.js'], icon: 'film' },
    { slug: 'enflix', title: 'Enflix', description: 'Aplikasi streaming.', tech: ['Next.js', 'Express'], icon: 'play' },
    { slug: 'social-auto-post', title: 'Social Media Auto-Post Hub', description: 'Posting otomatis ke media sosial dari satu tempat.', tech: ['Python', 'FastAPI'], icon: 'share' },
    { slug: 'affiliate-content', title: 'Affiliate Content Generator', description: 'Pembuat konten afiliasi dengan LLM.', tech: ['Node.js', 'LLM API'], icon: 'pen' },
    { slug: 'tiktok-live-streamer', title: 'TikTok Live Interactive Streamer', description: 'Siaran TikTok Live yang interaktif.', tech: ['Express', 'Socket.io'], icon: 'radio' },
    { slug: 'ai-vtuber-lite', title: 'AI VTuber Lite', description: 'VTuber berbasis AI dengan tampilan 3D di browser.', tech: ['FastAPI', 'Three.js'], icon: 'mic' },
    { slug: 'media-link-extractor', title: 'Media Link Extractor + OCR', description: 'Mengambil tautan media dan membaca teks dari gambar.', tech: ['Python'], icon: 'link' },
    { slug: 'ugc-automation', title: 'UGC Content Automation', description: 'Otomasi konten UGC lewat ekstensi browser.', tech: ['Chrome Extension'], icon: 'puzzle' },
  ]),

  ...group('messaging', [
    { slug: 'whatsapp-gateway', title: 'WhatsApp Gateway & n8n Automation', description: 'Gateway WhatsApp yang terhubung ke otomasi n8n.', tech: ['Node.js', 'Baileys'], icon: 'message' },
    { slug: 'whatsapp-telegram-bridge', title: 'WhatsApp-to-Telegram Bridge', description: 'Meneruskan pesan WhatsApp ke Telegram.', tech: ['Android'], icon: 'send' },
    { slug: 'whatsapp-group-directory', title: 'WhatsApp Group Directory', description: 'Direktori grup WhatsApp.', tech: ['Node.js'], icon: 'users' },
  ]),

  ...group('edukasi-operasional', [
    { slug: 'college-admission', title: 'College Admission System', description: 'Sistem penerimaan mahasiswa baru.', tech: ['Next.js', 'Supabase'], icon: 'school', url: 'https://pmb-sttp-vercel.vercel.app', image: shot('college-admission') },
    { slug: 'satumenitaja', title: 'SatuMenitAja', description: 'Pembaca Al-Quran di web.', tech: ['Next.js'], icon: 'book', url: 'https://satumenitaja.vercel.app', image: shot('satumenitaja') },
    { slug: 'quran-memorization', title: 'Quran Memorization Management', role: 'Freelance', description: 'Pengelolaan hafalan Al-Quran.', tech: ['Laravel'], icon: 'book' },
    { slug: 'face-recognition-attendance', title: 'Face Recognition Attendance', description: 'Absensi dengan pengenalan wajah.', tech: ['Flutter'], icon: 'face' },
    { slug: 'item-lending', title: 'Item Lending App', description: 'Aplikasi peminjaman barang.', tech: ['Vue', 'TypeScript'], icon: 'boxes' },
    { slug: 'undangin', title: 'Undangin', description: 'Undangan digital.', tech: [], icon: 'mail' },
    { slug: 'sewago', title: 'SewaGo', description: 'Direktori rental mobil.', tech: ['Next.js'], icon: 'car' },
  ]),

  ...group('website-tools-game', [
    { slug: 'gusaja-agency', title: 'GusAja Web Agency', description: 'Situs jasa pembuatan website.', tech: ['Next.js'], icon: 'globe', url: 'https://gusaja.com', image: shot('gusaja-agency') },
    { slug: 'paste-online', title: 'Paste Online', description: 'Tempat berbagi teks dan potongan kode.', tech: ['TypeScript'], icon: 'code', url: 'https://paste.gusaja.com', image: shot('paste-online') },
    { slug: 'software-house-landing', title: 'Landing Page Software House + Estimator', role: 'Solo', kind: 'kantor', description: 'Landing page dengan fitur estimator.', tech: ['PHP', 'Tailwind'], icon: 'calculator' },
    { slug: 'storage-gusaja', title: 'Storage Gusaja', description: 'API penyimpanan media.', tech: ['TypeScript'], icon: 'drive' },
    { slug: 'vps-manager', title: 'VPS Manager & Agent Hub', description: 'Aplikasi desktop untuk mengelola VPS dan agen.', tech: ['Tauri', 'Rust'], icon: 'server' },
    { slug: 'shopee-monitor', title: 'Shopee Product Monitor', description: 'Pemantau produk Shopee di desktop.', tech: ['Tauri'], icon: 'eye' },
    { slug: 'shipping-cost', title: 'Shipping Cost Explorer', description: 'Penelusur ongkos kirim.', tech: ['TypeScript'], icon: 'truck' },
    { slug: 'work-tracker', title: 'Work Tracker & Bagus OS', role: 'Solo', description: 'Pencatat pekerjaan pribadi.', tech: ['Node.js'], icon: 'check' },
    { slug: 'self-hosted-infra', title: 'Self-Hosted Infrastructure', role: 'Owner', description: 'Infrastruktur mandiri dengan sekitar 45 layanan Docker.', tech: ['Docker'], icon: 'server' },
    { slug: 'loket-pergi-dulu', title: 'Loket Pergi Dulu', role: 'Solo', description: 'Game untuk TikTok Live.', tech: ['Python'], icon: 'gamepad' },
    { slug: 'growxtopia', title: 'Growxtopia', role: 'Solo', description: 'Game dunia 2D di browser.', tech: ['Next.js'], icon: 'gamepad' },
  ]),
];

export const featuredProjects = projects.filter((p) => p.category === 'unggulan');
export const otherProjects = projects.filter((p) => p.category !== 'unggulan');

const EPOCH = '2025-01-01T00:00:00.000Z';

// Bentuk yang sama dengan tabel Supabase, dipakai /api/projects saat database
// tidak bisa dihubungi.
export const fallbackProjects: ProjectWithDetails[] = projects.map((p, index) => {
  const label = CATEGORIES.find((c) => c.id === p.category)?.label ?? 'Unggulan';
  return {
    id: `static-project-${p.slug}`,
    title: p.title,
    slug: p.slug,
    short_description: p.description,
    detailed_description: null,
    category_id: null,
    status: 'completed',
    demo_url: p.url ?? null,
    github_url: null,
    case_study_url: null,
    thumbnail_url: p.image ?? null,
    gallery_images: null,
    video_demo_url: null,
    start_date: null,
    end_date: null,
    client_name: null,
    team_size: null,
    my_role: p.role ?? null,
    featured: p.category === 'unggulan',
    is_published: true,
    view_count: 0,
    sort_order: index + 1,
    created_at: EPOCH,
    updated_at: EPOCH,
    category: {
      id: `static-category-${p.category}`,
      name: label,
      slug: p.category,
      description: null,
      color: null,
      sort_order: index + 1,
      created_at: EPOCH,
    },
    technologies: p.tech.map((name) => ({
      id: `static-tech-${name}`,
      name,
      category: null,
      icon_url: null,
      color: null,
      official_url: null,
      created_at: EPOCH,
    })),
    features: [],
  };
});
