'use client';

import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';

interface Props {
  href?: string;
  label?: string;
}

export function BackButton({ href, label }: Props) {
  const router = useRouter();

  const handleBack = () => {
    if (href) router.push(href);
    else router.back();
  };

  return (
    <button
      type="button"
      onClick={handleBack}
      className="flex items-center gap-2 text-sav-text-secondary hover:text-sav-text
                 transition-colors py-1 -ml-1"
    >
      <ArrowLeft size={20} />
      {label && <span className="text-sm font-medium">{label}</span>}
    </button>
  );
}
