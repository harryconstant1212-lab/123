import React, { useState } from 'react';
import { Download, Share, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

export const PWAInstallButton: React.FC = () => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        aria-label="安裝離線版"
        title="保存至主畫面以便離線瀏覽"
        className="min-w-[44px] min-h-[44px] flex items-center justify-center gap-1.5 px-2.5 sm:px-3 rounded-lg text-[#4D463B] hover:bg-[#EAE4D6] hover:text-[#2A2620] active:scale-95 transition-colors focus-visible:outline-2 focus-visible:outline-[#C6891B] whitespace-nowrap shrink-0"
      >
        <Download className="w-4 h-4 shrink-0" />
        <span className="hidden md:inline text-xs font-medium">離線安裝</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          aria-label="離線保存"
          title="保存至 iPhone / iPad 離線瀏覽"
          className="min-w-[44px] min-h-[44px] flex items-center justify-center gap-1.5 px-2.5 sm:px-3 rounded-lg text-[#4D463B] hover:bg-[#EAE4D6] hover:text-[#2A2620] active:scale-95 transition-colors focus-visible:outline-2 focus-visible:outline-[#C6891B] whitespace-nowrap shrink-0"
        >
          <Download className="w-4 h-4 shrink-0" />
          <span className="hidden md:inline text-xs font-medium">離線保存</span>
        </button>

        {showIOSGuide && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="iPhone / iPad 離線保存步驟"
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#1F1C17]/55 backdrop-blur-sm p-0 sm:p-4"
            onClick={() => setShowIOSGuide(false)}
          >
            <div
              className="w-full max-w-sm rounded-t-3xl sm:rounded-2xl bg-[#FAF8F3] border border-[#E2DCCE] p-6 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-4 pb-3 border-b border-[#EAE4D6]">
                <h2 className="font-display text-xl font-semibold text-[#2A2620]">
                  加入主畫面離線瀏覽
                </h2>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  aria-label="關閉"
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full text-[#4D463B] hover:bg-[#EAE4D6]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <ol className="mt-4 space-y-3 text-sm text-[#4D463B] leading-relaxed">
                <li className="flex items-start gap-2.5">
                  <span className="tabular-nums font-semibold text-[#B57B14] shrink-0">1.</span>
                  <span>
                    點選 Safari 工具列的「分享」圖示
                    <Share className="inline-block w-4 h-4 mx-1 -mt-0.5 text-[#2A2620]" />
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="tabular-nums font-semibold text-[#B57B14] shrink-0">2.</span>
                  <span>向下滑動並點選「加入主畫面」，即可隨時離線打開婚禮程序。</span>
                </li>
              </ol>

              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-6 w-full min-h-[44px] rounded-xl bg-[#2A2620] text-[#FAF8F3] text-sm font-medium hover:bg-[#3B362E] transition-colors"
              >
                明白了
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};
