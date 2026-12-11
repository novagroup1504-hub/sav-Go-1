'use client';

import { BottomNavLivreur } from '@/components/BottomNavLivreur';
import { PageTransition } from '@/components/PageTransition';

export default function LivreurLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PageTransition>{children}</PageTransition>
      <BottomNavLivreur />
    </>
  );
}
