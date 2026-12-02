import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Hand, ImageOff, ZoomOut } from 'lucide-react';
import type { WeddingSlide } from '../data/slides';

interface SlideViewerProps {
  slides: WeddingSlide[];
  currentIndex: number;
  onChangeIndex: (nextIndex: number) => void;
  zoom: number;
  onChangeZoom: (nextZoom: number) => void;
  hasInteracted: boolean;
  onFirstInteract: () => void;
}

interface PointerPoint {
  x: number;
  y: number;
}

export const SlideViewer: React.FC<SlideViewerProps> = ({
  slides,
  currentIndex,
  onChangeIndex,
  zoom,
  onChangeZoom,
  hasInteracted,
  onFirstInteract,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState<number>(0);
  const [dragOffsetX, setDragOffsetX] = useState<number>(0);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const pointersRef = useRef<Map<number, PointerPoint>>(new Map());
  const gestureRef = useRef<{
    mode: 'none' | 'swipe' | 'pan' | 'pinch';
    startX: number;
    startY: number;
    lastX: number;
    lastY: number;
    startTime: number;
    startPanX: number;
    startPanY: number;
    startPinchDist: number;
    startZoom: number;
    moved: boolean;
  }>({
    mode: 'none',
    startX: 0,
    startY: 0,
    lastX: 0,
    lastY: 0,
    startTime: 0,
    startPanX: 0,
    startPanY: 0,
    startPinchDist: 0,
    startZoom: 1,
    moved: false,
  });

  const lastTapRef = useRef<{ time: number; x: number; y: number }>({
    time: 0,
    x: 0,
    y: 0,
  });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateSize = () => {
      setContainerWidth(el.clientWidth);
    };
    updateSize();

    const observer = new ResizeObserver(updateSize);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    slides.forEach((slide) => {
      const img = new Image();
      img.src = slide.src;
    });
  }, [slides]);

  useEffect(() => {
    if (zoom <= 1) {
      setPan({ x: 0, y: 0 });
    }
  }, [zoom]);

  useEffect(() => {
    setPan({ x: 0, y: 0 });
    setDragOffsetX(0);
  }, [currentIndex]);

  const clampPan = useCallback(
    (nextX: number, nextY: number, activeZoom: number) => {
      const el = containerRef.current;
      if (!el || activeZoom <= 1) return { x: 0, y: 0 };
      const maxX = ((activeZoom - 1) * el.clientWidth) / 2;
      const maxY = ((activeZoom - 1) * el.clientHeight) / 2;
      return {
        x: Math.max(-maxX, Math.min(maxX, nextX)),
        y: Math.max(-maxY, Math.min(maxY, nextY)),
      };
    },
    []
  );

  const getDistance = (p1: PointerPoint, p2: PointerPoint) =>
    Math.hypot(p2.x - p1.x, p2.y - p1.y);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;

    (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId);
    pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    const points = Array.from(pointersRef.current.values());
    if (points.length === 2) {
      gestureRef.current = {
        ...gestureRef.current,
        mode: 'pinch',
        startPinchDist: getDistance(points[0], points[1]),
        startZoom: zoom,
        moved: true,
      };
      setIsDragging(true);
      setDragOffsetX(0);
      return;
    }

    if (points.length === 1) {
      gestureRef.current = {
        mode: zoom > 1 ? 'pan' : 'swipe',
        startX: e.clientX,
        startY: e.clientY,
        lastX: e.clientX,
        lastY: e.clientY,
        startTime: performance.now(),
        startPanX: pan.x,
        startPanY: pan.y,
        startPinchDist: 0,
        startZoom: zoom,
        moved: false,
      };
      setIsDragging(true);
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!pointersRef.current.has(e.pointerId)) return;
    pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    const points = Array.from(pointersRef.current.values());
    const g = gestureRef.current;

    if (g.mode === 'pinch' && points.length === 2 && g.startPinchDist > 0) {
      const dist = getDistance(points[0], points[1]);
      const nextZoom = Math.max(1, Math.min(2.8, g.startZoom * (dist / g.startPinchDist)));
      onChangeZoom(Number(nextZoom.toFixed(2)));
      setPan((prev) => clampPan(prev.x, prev.y, nextZoom));
      return;
    }

    if (points.length !== 1) return;

    const dx = e.clientX - g.startX;
    const dy = e.clientY - g.startY;
    if (Math.hypot(dx, dy) > 6) {
      g.moved = true;
    }

    g.lastX = e.clientX;
    g.lastY = e.clientY;

    if (g.mode === 'pan') {
      const next = clampPan(g.startPanX + dx, g.startPanY + dy, zoom);
      setPan(next);
      return;
    }

    if (g.mode === 'swipe') {
      const atStartEdge = currentIndex === 0 && dx > 0;
      const atEndEdge = currentIndex === slides.length - 1 && dx < 0;
      const dampedDx = atStartEdge || atEndEdge ? dx * 0.26 : dx;
      setDragOffsetX(dampedDx);
    }
  };

  const finishPointer = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    pointersRef.current.delete(e.pointerId);

    const g = gestureRef.current;
    if (pointersRef.current.size > 0) {
      return;
    }

    setIsDragging(false);

    if (g.mode === 'pinch') {
      if (zoom < 1.08) {
        onChangeZoom(1);
        setPan({ x: 0, y: 0 });
      }
      g.mode = 'none';
      return;
    }

    if (!g.moved) {
      const now = performance.now();
      const dt = now - lastTapRef.current.time;
      const tapDist = Math.hypot(
        e.clientX - lastTapRef.current.x,
        e.clientY - lastTapRef.current.y
      );
      if (dt < 280 && tapDist < 28) {
        onFirstInteract();
        if (zoom > 1) {
          onChangeZoom(1);
          setPan({ x: 0, y: 0 });
        } else {
          const rect = containerRef.current?.getBoundingClientRect();
          const targetZoom = 2;
          if (rect) {
            const offsetX = rect.left + rect.width / 2 - e.clientX;
            const offsetY = rect.top + rect.height / 2 - e.clientY;
            setPan(clampPan(offsetX, offsetY, targetZoom));
          }
          onChangeZoom(targetZoom);
        }
        lastTapRef.current = { time: 0, x: 0, y: 0 };
      } else {
        lastTapRef.current = { time: now, x: e.clientX, y: e.clientY };
      }
      setDragOffsetX(0);
      g.mode = 'none';
      return;
    }

    if (g.mode === 'swipe') {
      const dx = g.lastX - g.startX;
      const elapsed = Math.max(16, performance.now() - g.startTime);
      const velocity = dx / elapsed;
      const width = containerWidth || window.innerWidth;
      const distanceThreshold = Math.min(110, width * 0.18);
      const isFlick = Math.abs(velocity) > 0.35 && Math.abs(dx) > 24;

      if ((dx < -distanceThreshold || (isFlick && dx < 0)) && currentIndex < slides.length - 1) {
        onFirstInteract();
        onChangeIndex(currentIndex + 1);
      } else if ((dx > distanceThreshold || (isFlick && dx > 0)) && currentIndex > 0) {
        onFirstInteract();
        onChangeIndex(currentIndex - 1);
      }
    }

    setDragOffsetX(0);
    g.mode = 'none';
  };

  // On desktop (>= 768px), allow adjacent cards to softly peek from left & right
  const isWideStage = containerWidth >= 768;
  const slideWidth =
    containerWidth > 0
      ? isWideStage
        ? Math.min(containerWidth * 0.62, 620)
        : containerWidth
      : 0;
  const sidePadding = isWideStage && containerWidth > 0 ? (containerWidth - slideWidth) / 2 : 0;
  const trackTranslateX = sidePadding - currentIndex * slideWidth + dragOffsetX;

  return (
    <div
      ref={containerRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={finishPointer}
      onPointerCancel={finishPointer}
      role="region"
      aria-roledescription="carousel"
      aria-label="婚禮程序幻燈片"
      className="relative flex-1 w-full overflow-hidden select-none touch-none cursor-grab active:cursor-grabbing"
    >
      {/* Horizontal Sliding Track */}
      <div
        className="flex h-full will-change-transform"
        style={{
          width:
            slideWidth > 0
              ? `${slides.length * slideWidth}px`
              : `${slides.length * 100}%`,
          transform:
            slideWidth > 0
              ? `translate3d(${trackTranslateX}px, 0, 0)`
              : `translate3d(-${currentIndex * 100}%, 0, 0)`,
          transition: isDragging
            ? 'none'
            : 'transform 360ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        {slides.map((slide, idx) => {
          const isCurrent = idx === currentIndex;
          const isAdjacent = Math.abs(idx - currentIndex) === 1;
          const isFailed = failedImages[slide.filename];
          const activeScale = isCurrent ? zoom : 1;
          const activePan = isCurrent ? pan : { x: 0, y: 0 };

          const slideVisibilityClass = isCurrent
            ? 'opacity-100 scale-100 z-10'
            : zoom > 1
              ? 'opacity-0 pointer-events-none scale-90'
              : isWideStage && isAdjacent
                ? 'opacity-45 hover:opacity-70 scale-[0.88]'
                : 'opacity-0 pointer-events-none scale-90';

          return (
            <div
              key={slide.filename}
              aria-hidden={!isCurrent}
              style={{
                width: slideWidth > 0 ? `${slideWidth}px` : `${100 / slides.length}%`,
              }}
              className={`h-full shrink-0 flex items-center justify-center px-3 py-2.5 sm:px-6 sm:py-4 md:px-4 md:py-5 transition-all duration-300 ${slideVisibilityClass}`}
            >
              <div
                onClick={() => {
                  if (!isCurrent && isWideStage && zoom === 1) {
                    onFirstInteract();
                    onChangeIndex(idx);
                  }
                }}
                className={`relative flex items-center justify-center w-full h-full will-change-transform ${
                  !isCurrent && isWideStage ? 'cursor-pointer' : ''
                }`}
                style={{
                  transform: `translate3d(${activePan.x}px, ${activePan.y}px, 0) scale(${activeScale})`,
                  transition: isDragging
                    ? 'none'
                    : 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              >
                {isFailed ? (
                  <div className="w-full max-w-md aspect-[3/4] rounded-2xl bg-[#FAF8F3] border border-[#E2DDD2] flex flex-col items-center justify-center p-8 text-center shadow-[0_14px_40px_-14px_rgba(45,38,24,0.16)]">
                    <ImageOff className="w-8 h-8 text-[#9E9382] mb-3" />
                    <p className="font-display text-xl text-[#2A2620] mb-1">
                      {slide.title}
                    </p>
                    <p className="text-sm text-[#6F6658]">{slide.subtitle}</p>
                  </div>
                ) : (
                  <img
                    src={slide.src}
                    alt={slide.alt}
                    draggable={false}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [slide.filename]: true }))
                    }
                    className={`max-h-full max-w-full w-auto h-auto object-contain rounded-xl sm:rounded-2xl bg-[#FAF8F3] ring-1 ring-[#D8CFBE] transition-shadow duration-300 ${
                      isCurrent
                        ? 'shadow-[0_20px_54px_-14px_rgba(48,38,20,0.24)]'
                        : 'shadow-[0_10px_30px_-12px_rgba(48,38,20,0.14)]'
                    }`}
                  />
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Desktop Previous / Next Floating Controls */}
      {zoom === 1 && (
        <>
          <button
            type="button"
            onClick={() => {
              onFirstInteract();
              if (currentIndex > 0) onChangeIndex(currentIndex - 1);
            }}
            disabled={currentIndex === 0}
            aria-label="上一頁"
            className={`hidden md:flex items-center justify-center absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-[#FAF8F3]/90 backdrop-blur-md border border-[#DFD7C6] text-[#2A2620] shadow-md transition-all duration-150 focus-visible:outline-2 focus-visible:outline-[#C6891B] ${
              currentIndex === 0
                ? 'opacity-0 pointer-events-none'
                : 'opacity-90 hover:opacity-100 hover:bg-white hover:scale-105 active:scale-95'
            }`}
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={() => {
              onFirstInteract();
              if (currentIndex < slides.length - 1) onChangeIndex(currentIndex + 1);
            }}
            disabled={currentIndex === slides.length - 1}
            aria-label="下一頁"
            className={`hidden md:flex items-center justify-center absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-[#FAF8F3]/90 backdrop-blur-md border border-[#DFD7C6] text-[#2A2620] shadow-md transition-all duration-150 focus-visible:outline-2 focus-visible:outline-[#C6891B] ${
              currentIndex === slides.length - 1
                ? 'opacity-0 pointer-events-none'
                : 'opacity-90 hover:opacity-100 hover:bg-white hover:scale-105 active:scale-95'
            }`}
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </>
      )}

      {/* Zoom reset floating chip when zoomed in */}
      {zoom > 1 && (
        <button
          type="button"
          onClick={() => {
            onChangeZoom(1);
            setPan({ x: 0, y: 0 });
          }}
          className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-full bg-[#2A2620]/85 text-[#FAF8F3] text-xs font-medium backdrop-blur-md shadow-md hover:bg-[#2A2620] active:scale-95 transition-all whitespace-nowrap"
        >
          <ZoomOut className="w-4 h-4" />
          <span>還原縮放 ({Math.round(zoom * 100)}%)</span>
        </button>
      )}

      {/* Subtle initial swipe hint on first load */}
      {!hasInteracted && currentIndex === 0 && zoom === 1 && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#2A2620]/75 text-[#FAF8F3] text-xs tracking-wide backdrop-blur-md shadow-sm whitespace-nowrap animate-pulse"
        >
          <Hand className="w-3.5 h-3.5" />
          <span>左右滑動翻頁 · 雙擊放大</span>
        </div>
      )}
    </div>
  );
};
