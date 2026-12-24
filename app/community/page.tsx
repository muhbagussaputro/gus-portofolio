import { redirect } from 'next/navigation';

// Halaman ini dulu berisi simulasi chat; arahkan ke beranda.
export default function CommunityPage() {
  redirect('/');
}
