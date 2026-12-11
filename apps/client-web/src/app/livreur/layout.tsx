import { BottomNavLivreur } from '@/components/BottomNavLivreur';

export default function LivreurLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-dvh flex flex-col pb-20">
      {children}
      <BottomNavLivreur />
    </div>
  );
}
