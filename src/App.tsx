import { useCallback, useEffect, useRef, useState } from 'react';
import { BookOpen, ChevronLeft, ChevronRight, Music, Type, Volume2, VolumeX, ZoomIn, ZoomOut } from 'lucide-react';
import { WEDDING_SLIDES } from './data/slides';
import { TEXT_SIZE_LABELS, type TextSizeLevel } from './data/programContent';
import { SlideViewer } from './components/SlideViewer';
import { LyricsView } from './components/LyricsView';
import { ScriptureView } from './components/ScriptureView';
import { PWAInstallButton } from './components/PWAInstallButton';
import { OfflineIndicator } from './components/OfflineIndicator';

type ActiveView = 'slides' | 'lyrics' | 'scripture';

const BACKGROUND_VIDEO_SRC = '/assets/wedding_bg.mp4';

export default function App() {
  const [activeView, setActiveView] = useState<ActiveView>('slides');
  const [currentIndex, setCurrentIndex] = useState<number>(() => {
    const hashMatch = window.location.hash.match(/^#([1-4])$/);
    return hashMatch ? Number(hashMatch[1]) - 1 : 0;
  });
  const [zoom, setZoom] = useState<number>(1);
  const [textSizeLevel, setTextSizeLevel] = useState<TextSizeLevel>(0);
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const [hasInteracted, setHasInteracted] = useState<boolean>(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const currentSlide = WEDDING_SLIDES[currentIndex];

  const goToSlide = useCallback((nextIndex: number) => {
    const bounded = Math.max(0, Math.min(WEDDING_SLIDES.length - 1, nextIndex));
    setActiveView('slides');
    setCurrentIndex(bounded);
    setZoom(1);
    setHasInteracted(true);
    window.history.replaceState(null, '', `#${bounded + 1}`);
  }, []);

  const toggleZoom = useCallback(() => {
    setHasInteracted(true);
    setZoom((prev) => (prev > 1 ? 1 : 2));
  }, []);

  const attemptAutoplay = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    if (isMuted) {
      video.defaultMuted = true;
      video.muted = true;
      video.setAttribute('muted', '');
    }
    video.setAttribute('playsinline', '');
    video.setAttribute('webkit-playsinline', '');
    if (video.paused) {
      video.play().catch(() => {});
    }
  }, [isMuted]);

  const toggleMusic = useCallback(() => {
    const video = videoRef.current;
    setIsMuted((prev) => {
      const nextMuted = !prev;
      if (video) {
        video.defaultMuted = nextMuted;
        video.muted = nextMuted;
        if (nextMuted) {
          video.setAttribute('muted', '');
        } else {
          video.removeAttribute('muted');
        }
        video.play().catch(() => {});
      }
      return nextMuted;
    });
  }, []);

  // Ensure muted autoplay starts reliably on mount, on first interaction (if blocked by Low Power Mode), and on tab return
  useEffect(() => {
    attemptAutoplay();

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        attemptAutoplay();
      }
    };

    const handleFirstGesture = () => {
      const video = videoRef.current;
      if (video && video.paused) {
        attemptAutoplay();
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener('pointerdown', handleFirstGesture, { passive: true });
    window.addEventListener('touchstart', handleFirstGesture, { passive: true });

    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('pointerdown', handleFirstGesture);
      window.removeEventListener('touchstart', handleFirstGesture);
    };
  }, [attemptAutoplay]);

  // Keyboard navigation for desktop convenience
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeView !== 'slides') return;
      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        goToSlide(currentIndex + 1);
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        goToSlide(currentIndex - 1);
      } else if (e.key === 'Home') {
        e.preventDefault();
        goToSlide(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        goToSlide(WEDDING_SLIDES.length - 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeView, currentIndex, goToSlide]);

  const progressRatio = (currentIndex + 1) / WEDDING_SLIDES.length;

  return (
    <div className="relative h-[100dvh] w-full flex flex-col overflow-hidden bg-wedding-canvas text-[#2A2620]">
      {/* Looping Background Wedding Video (Muted by default) */}
      <video
        ref={videoRef}
        src={BACKGROUND_VIDEO_SRC}
        autoPlay
        loop
        muted={isMuted}
        playsInline
        preload="auto"
        onLoadedData={attemptAutoplay}
        onCanPlay={attemptAutoplay}
        aria-hidden="true"
        className="fixed inset-0 w-full h-full object-cover pointer-events-none opacity-85 z-0"
      />

      {/* Soft warm ivory veil so foreground slides, lyrics, and scripture remain effortlessly legible */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none bg-[#F3EFE6]/20 z-0"
      />

      <OfflineIndicator />

      {/* Compact Top Bar (48px) */}
      <header className="relative h-12 shrink-0 flex items-center justify-between gap-2 sm:gap-6 px-3 sm:px-6 border-b border-[#E2DCCE] bg-[#FAF8F3]/85 backdrop-blur-md z-20">
        {/* Zone 1: Single-line title */}
        <a
          href="#1"
          onClick={(e) => {
            e.preventDefault();
            goToSlide(0);
          }}
          className="font-display text-lg sm:text-xl font-semibold tracking-tight text-[#2A2620] whitespace-nowrap shrink-0"
        >
          Harry &amp; Kit Man
        </a>

        {/* Zone 2: Clean unboxed metadata */}
        <div className="flex items-center gap-2 text-xs sm:text-sm text-[#6F6658] min-w-0 truncate">
          {activeView === 'slides' && (
            <>
              <span className="tabular-nums font-medium text-[#2A2620] shrink-0">
                {currentSlide.order} / {WEDDING_SLIDES.length}
              </span>
              <span aria-hidden="true" className="hidden sm:inline">·</span>
              <span className="hidden sm:inline truncate">{currentSlide.title}</span>
            </>
          )}
          {activeView === 'lyrics' && (
            <>
              <span className="font-medium text-[#2A2620] shrink-0">詩歌歌詞</span>
              <span aria-hidden="true" className="hidden sm:inline">·</span>
              <span className="hidden sm:inline truncate">《花》·《神的良善榮美》·《恩主太美》</span>
            </>
          )}
          {activeView === 'scripture' && (
            <>
              <span className="font-medium text-[#2A2620] shrink-0">讀經經文</span>
              <span aria-hidden="true" className="hidden sm:inline">·</span>
              <span className="hidden sm:inline truncate">約翰福音 15:9-12</span>
            </>
          )}
        </div>

        {/* Zone 3: Music toggle + Install + Zoom/Text control */}
        <div className="flex items-center gap-0.5 sm:gap-1 shrink-0">
          <button
            type="button"
            onClick={toggleMusic}
            aria-pressed={!isMuted}
            aria-label={isMuted ? '開啟背景音樂' : '關閉背景音樂'}
            title={isMuted ? '開啟背景音樂' : '關閉背景音樂'}
            className={`min-w-[44px] min-h-[44px] flex items-center justify-center gap-1.5 px-2 sm:px-3 rounded-lg active:scale-95 transition-colors focus-visible:outline-2 focus-visible:outline-[#C6891B] whitespace-nowrap shrink-0 ${
              isMuted
                ? 'text-[#4D463B] hover:bg-[#EAE4D6] hover:text-[#2A2620]'
                : 'bg-[#F3DFB4]/80 text-[#8A5605] hover:bg-[#EED39A]'
            }`}
          >
            {isMuted ? (
              <VolumeX className="w-4 h-4 shrink-0" />
            ) : (
              <Volume2 className="w-4 h-4 shrink-0" />
            )}
            <span className="hidden sm:inline text-xs font-medium">
              {isMuted ? '音樂關' : '音樂開'}
            </span>
          </button>

          <PWAInstallButton />

          {activeView === 'slides' ? (
            <button
              type="button"
              onClick={toggleZoom}
              aria-label={zoom > 1 ? '還原大小' : '放大檢視'}
              title={zoom > 1 ? '還原大小' : '放大檢視'}
              className="min-w-[44px] min-h-[44px] flex items-center justify-center gap-1.5 sm:px-3 rounded-lg text-[#4D463B] hover:bg-[#EAE4D6] hover:text-[#2A2620] active:scale-95 transition-colors focus-visible:outline-2 focus-visible:outline-[#C6891B] whitespace-nowrap shrink-0"
            >
              {zoom > 1 ? <ZoomOut className="w-4 h-4" /> : <ZoomIn className="w-4 h-4" />}
              <span className="hidden sm:inline text-xs font-medium">
                {zoom > 1 ? '還原' : '放大'}
              </span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setTextSizeLevel((prev) => ((prev + 1) % 4) as TextSizeLevel)}
              aria-label={`調整字體大小（目前：${TEXT_SIZE_LABELS[textSizeLevel]}）`}
              title="點擊切換字體大小"
              className={`min-w-[44px] min-h-[44px] flex items-center justify-center gap-1.5 px-2.5 rounded-lg transition-colors focus-visible:outline-2 focus-visible:outline-[#C6891B] whitespace-nowrap shrink-0 ${
                textSizeLevel > 0
                  ? 'bg-[#EAE4D6] text-[#2A2620]'
                  : 'text-[#4D463B] hover:bg-[#EAE4D6] hover:text-[#2A2620]'
              }`}
            >
              <Type className="w-4 h-4" />
              <span className="text-xs font-medium">{TEXT_SIZE_LABELS[textSizeLevel]}</span>
            </button>
          )}
        </div>
      </header>

      {/* Main Content Stage */}
      <main className="relative flex-1 min-h-0 flex flex-col z-10">
        {activeView === 'slides' && (
          <SlideViewer
            slides={WEDDING_SLIDES}
            currentIndex={currentIndex}
            onChangeIndex={goToSlide}
            zoom={zoom}
            onChangeZoom={setZoom}
            hasInteracted={hasInteracted}
            onFirstInteract={() => setHasInteracted(true)}
          />
        )}
        {activeView === 'lyrics' && <LyricsView textSizeLevel={textSizeLevel} />}
        {activeView === 'scripture' && <ScriptureView textSizeLevel={textSizeLevel} />}
      </main>

      {/* Bottom Thumb-Zone Navigation (56px) */}
      <nav
        aria-label="頁面導覽"
        className="relative h-14 shrink-0 flex items-center justify-center gap-2 sm:gap-3 px-2 sm:px-6 border-t border-[#E2DCCE] bg-[#FAF8F3]/90 backdrop-blur-md z-20"
      >
        {/* Subtle marigold progress hairline */}
        <div
          aria-hidden="true"
          className="absolute top-0 left-0 right-0 h-[2px] bg-[#E8E2D4]/60 pointer-events-none"
        >
          <div
            className="h-full bg-[#DF9B1D] origin-left transition-transform duration-300 ease-out"
            style={{
              transform: `scaleX(${activeView === 'slides' ? progressRatio : 1})`,
              opacity: activeView === 'slides' ? 1 : 0.35,
            }}
          />
        </div>

        <button
          type="button"
          onClick={() => goToSlide(currentIndex - 1)}
          disabled={activeView === 'slides' && currentIndex === 0}
          aria-label="上一頁"
          className="hidden sm:flex min-w-[44px] min-h-[44px] items-center justify-center rounded-lg text-[#4D463B] hover:bg-[#EAE4D6] disabled:opacity-30 disabled:pointer-events-none active:scale-95 transition-colors focus-visible:outline-2 focus-visible:outline-[#C6891B] shrink-0"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        {/* Segmented Controls: 4 Slide Pages + Lyrics + Scripture */}
        <div
          role="tablist"
          aria-label="婚禮程序及詩歌經文"
          className="flex items-center gap-0.5 sm:gap-1 p-1 rounded-xl bg-[#E8E2D4]/85 overflow-x-auto max-w-full"
        >
          {WEDDING_SLIDES.map((slide, idx) => {
            const isActive = activeView === 'slides' && idx === currentIndex;
            return (
              <button
                key={slide.filename}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => goToSlide(idx)}
                className={`min-h-[38px] px-2 sm:px-3.5 rounded-lg text-xs font-medium transition-all duration-150 whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-2 focus-visible:outline-[#C6891B] ${
                  isActive
                    ? 'bg-white text-[#2A2620] shadow-sm'
                    : 'text-[#6A6052] hover:text-[#2A2620]'
                }`}
              >
                <span className={isActive ? 'text-[#C27D0E] mr-0.5 sm:mr-1' : 'mr-0.5 sm:mr-1'}>
                  {slide.order}
                </span>
                <span>{slide.shortLabel}</span>
              </button>
            );
          })}

          <span aria-hidden="true" className="w-px h-5 bg-[#CFC7B7] mx-0.5 sm:mx-1 shrink-0" />

          <button
            type="button"
            role="tab"
            aria-selected={activeView === 'lyrics'}
            onClick={() => {
              setHasInteracted(true);
              setActiveView('lyrics');
            }}
            className={`min-h-[38px] px-2 sm:px-3.5 rounded-lg text-xs font-medium transition-all duration-150 whitespace-nowrap shrink-0 inline-flex items-center gap-1 focus-visible:outline-2 focus-visible:outline-[#C6891B] ${
              activeView === 'lyrics'
                ? 'bg-white text-[#2A2620] shadow-sm'
                : 'text-[#6A6052] hover:text-[#2A2620]'
            }`}
          >
            <Music className={`w-3.5 h-3.5 shrink-0 ${activeView === 'lyrics' ? 'text-[#C27D0E]' : ''}`} />
            <span>歌詞</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeView === 'scripture'}
            onClick={() => {
              setHasInteracted(true);
              setActiveView('scripture');
            }}
            className={`min-h-[38px] px-2 sm:px-3.5 rounded-lg text-xs font-medium transition-all duration-150 whitespace-nowrap shrink-0 inline-flex items-center gap-1 focus-visible:outline-2 focus-visible:outline-[#C6891B] ${
              activeView === 'scripture'
                ? 'bg-white text-[#2A2620] shadow-sm'
                : 'text-[#6A6052] hover:text-[#2A2620]'
            }`}
          >
            <BookOpen className={`w-3.5 h-3.5 shrink-0 ${activeView === 'scripture' ? 'text-[#C27D0E]' : ''}`} />
            <span>經文</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => goToSlide(currentIndex + 1)}
          disabled={activeView === 'slides' && currentIndex === WEDDING_SLIDES.length - 1}
          aria-label="下一頁"
          className="hidden sm:flex min-w-[44px] min-h-[44px] items-center justify-center rounded-lg text-[#4D463B] hover:bg-[#EAE4D6] disabled:opacity-30 disabled:pointer-events-none active:scale-95 transition-colors focus-visible:outline-2 focus-visible:outline-[#C6891B] shrink-0"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </nav>
    </div>
  );
}
