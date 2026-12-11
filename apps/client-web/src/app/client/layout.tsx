import { BottomNavClient } from '@/components/BottomNavClient';

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-dvh flex flex-col pb-20">
      {children}
      <BottomNavClient />
    </div>
  );
}
