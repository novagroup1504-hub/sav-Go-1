'use client';

import { useEffect, useState } from 'react';

interface SplashScreenProps {
  children: React.ReactNode;
}

export function SplashScreen({ children }: SplashScreenProps) {
  const [showSplash, setShowSplash] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !sessionStorage.getItem('savgo_splash_shown');
  });
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (!showSplash) return;

    const timer = setTimeout(() => {
      setExiting(true);
      setTimeout(() => {
        sessionStorage.setItem('savgo_splash_shown', '1');
        setShowSplash(false);
      }, 300);
    }, 2000);

    return () => clearTimeout(timer);
  }, [showSplash]);

  return (
    <>
      {children}
      {showSplash && (
        <div
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-sav-bg"
          style={{
            animation: exiting ? 'splash-exit 0.3s ease-out forwards' : undefined,
          }}
        >
          <img
            src="/images/logo.png"
            alt="SAV GO"
            className="w-[120px] h-[120px] object-contain"
            style={{
              mixBlendMode: 'screen',
              animation: 'splash-logo 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) both',
            }}
          />
          <h1
            className="text-3xl font-black text-sav-gold tracking-widest mt-4"
            style={{
              animation: 'splash-fade-in 0.4s ease-out 0.4s both',
            }}
          >
            SAV GO
          </h1>
          <p
            className="text-xs text-sav-text-muted tracking-[3px] uppercase mt-2"
            style={{
              animation: 'splash-fade-in 0.4s ease-out 0.6s both',
            }}
          >
            Livraison Express · Duékoué
          </p>
        </div>
      )}
    </>
  );
}
