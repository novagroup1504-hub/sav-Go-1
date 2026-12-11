'use client';

import { useRef, useState, useCallback, useEffect } from 'react';

interface BottomSheetProps {
  children: React.ReactNode;
  snapPoints?: number[];
  initialSnap?: number;
  onSnapChange?: (index: number) => void;
  headerContent?: React.ReactNode;
  zIndex?: number;
}

export function BottomSheet({
  children,
  snapPoints = [25, 60, 90],
  initialSnap = 0,
  onSnapChange,
  headerContent,
  zIndex = 40,
}: BottomSheetProps) {
  const [snapIndex, setSnapIndex] = useState(initialSnap);
  const [isDragging, setIsDragging] = useState(false);
  const [translateY, setTranslateY] = useState(0);

  const sheetRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const dragState = useRef({
    startY: 0,
    startTranslateY: 0,
    lastY: 0,
    lastTime: 0,
    velocity: 0,
  });

  const getSheetHeight = useCallback((snapIdx: number) => {
    if (typeof window === 'undefined') return 0;
    return (snapPoints[snapIdx] / 100) * window.innerHeight;
  }, [snapPoints]);

  const getTranslateForSnap = useCallback((snapIdx: number) => {
    if (typeof window === 'undefined') return 0;
    const height = window.innerHeight;
    const sheetH = (snapPoints[snapIdx] / 100) * height;
    return height - sheetH;
  }, [snapPoints]);

  useEffect(() => {
    setTranslateY(getTranslateForSnap(initialSnap));
  }, [initialSnap, getTranslateForSnap]);

  const snapTo = useCallback((idx: number) => {
    const clamped = Math.max(0, Math.min(idx, snapPoints.length - 1));
    setSnapIndex(clamped);
    setTranslateY(getTranslateForSnap(clamped));
    onSnapChange?.(clamped);
  }, [snapPoints.length, getTranslateForSnap, onSnapChange]);

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    const touch = e.touches[0];
    dragState.current = {
      startY: touch.clientY,
      startTranslateY: translateY,
      lastY: touch.clientY,
      lastTime: Date.now(),
      velocity: 0,
    };
    setIsDragging(true);
  }, [translateY]);

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    if (!isDragging) return;
    const touch = e.touches[0];
    const now = Date.now();
    const dt = now - dragState.current.lastTime;

    if (dt > 0) {
      dragState.current.velocity = (touch.clientY - dragState.current.lastY) / dt;
    }
    dragState.current.lastY = touch.clientY;
    dragState.current.lastTime = now;

    const delta = touch.clientY - dragState.current.startY;
    let newTranslateY = dragState.current.startTranslateY + delta;

    const minTranslate = getTranslateForSnap(snapPoints.length - 1);
    const maxTranslate = getTranslateForSnap(0);

    if (newTranslateY < minTranslate) {
      const over = minTranslate - newTranslateY;
      newTranslateY = minTranslate - over * 0.3;
    } else if (newTranslateY > maxTranslate) {
      const over = newTranslateY - maxTranslate;
      newTranslateY = maxTranslate + over * 0.3;
    }

    setTranslateY(newTranslateY);
  }, [isDragging, snapPoints.length, getTranslateForSnap]);

  const handleTouchEnd = useCallback(() => {
    if (!isDragging) return;
    setIsDragging(false);

    const velocity = dragState.current.velocity;
    const VELOCITY_THRESHOLD = 0.5;

    if (Math.abs(velocity) > VELOCITY_THRESHOLD) {
      if (velocity > 0) {
        snapTo(Math.max(0, snapIndex - 1));
      } else {
        snapTo(Math.min(snapPoints.length - 1, snapIndex + 1));
      }
      return;
    }

    let closestIdx = 0;
    let closestDist = Infinity;
    for (let i = 0; i < snapPoints.length; i++) {
      const target = getTranslateForSnap(i);
      const dist = Math.abs(translateY - target);
      if (dist < closestDist) {
        closestDist = dist;
        closestIdx = i;
      }
    }
    snapTo(closestIdx);
  }, [isDragging, snapIndex, snapPoints.length, translateY, getTranslateForSnap, snapTo]);

  const isMaxSnap = snapIndex === snapPoints.length - 1;

  return (
    <div
      ref={sheetRef}
      className="fixed left-0 right-0 bottom-sheet-shadow"
      style={{
        top: 0,
        height: '100vh',
        zIndex,
        transform: `translateY(${translateY}px)`,
        transition: isDragging ? 'none' : 'transform 0.35s cubic-bezier(0.32, 0.72, 0, 1)',
        willChange: 'transform',
      }}
    >
      <div className="bg-sav-surface rounded-t-3xl border-t border-white/[0.06] h-full flex flex-col">
        {/* Drag handle */}
        <div
          className="flex items-center justify-center pt-3 pb-2 cursor-grab active:cursor-grabbing touch-none"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <div className="w-10 h-1 rounded-full bg-sav-text-muted/30" />
        </div>

        {/* Header (sticky, always visible) */}
        {headerContent && (
          <div className="px-5 pb-3 border-b border-sav-border/50">
            {headerContent}
          </div>
        )}

        {/* Scrollable content */}
        <div
          ref={contentRef}
          className="flex-1 px-5 pb-8"
          style={{
            overflowY: isMaxSnap && !isDragging ? 'auto' : 'hidden',
            WebkitOverflowScrolling: 'touch',
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
