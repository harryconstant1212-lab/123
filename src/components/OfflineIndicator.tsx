import React from 'react';
import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed top-14 left-1/2 -translate-x-1/2 z-40 flex items-center gap-2 rounded-lg bg-[#2A2620]/90 text-[#FAF8F3] px-3.5 py-1.5 text-xs font-medium shadow-lg backdrop-blur-md whitespace-nowrap"
    >
      <WifiOff className="w-3.5 h-3.5 text-[#F4BD33] shrink-0" />
      <span>離線模式 · 已使用離線快取內容</span>
    </div>
  );
};
