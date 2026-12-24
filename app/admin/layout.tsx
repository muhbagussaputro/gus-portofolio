import type { ReactNode } from 'react';
import ClientLayout from '@/components/ClientLayout';

export default function AdminLayout({ children }: { children: ReactNode }) {
  return <ClientLayout>{children}</ClientLayout>;
}
