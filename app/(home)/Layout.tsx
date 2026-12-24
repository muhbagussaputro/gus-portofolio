import type { ReactNode } from 'react';

// Pembungkus halaman admin. ToastProvider dipasang di app/admin/layout.tsx.
export default function Layout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
