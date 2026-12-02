import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  type TextSizeLevel,
  WEDDING_SONGS,
} from '../data/programContent';
import { BlossomAccent, BotanicalCornerSprig, GoldenBrushUnderline } from './BotanicalMotifs';

interface LyricsViewProps {
  textSizeLevel: TextSizeLevel;
}

const LYRICS_SIZE_CLASSES: Record<TextSizeLevel, string> = {
  0: 'text-base sm:text-lg leading-relaxed',
  1: 'text-lg sm:text-xl leading-relaxed',
  2: 'text-xl sm:text-2xl leading-loose',
  3: 'text-[26px] sm:text-[32px] leading-loose font-medium',
};

export const LyricsView: React.FC<LyricsViewProps> = ({
  textSizeLevel,
}) => {
  const [activeSongIndex, setActiveSongIndex] = useState<number>(0);
  const currentSong = WEDDING_SONGS[activeSongIndex];

  return (
    <div className="flex-1 min-h-0 overflow-y-auto px-3 py-4 sm:px-8 sm:py-7">
      <div className={`mx-auto transition-all ${textSizeLevel >= 2 ? 'max-w-3xl' : 'max-w-2xl'}`}>
        {/* Song Selector Segmented Tabs */}
        <div
          role="tablist"
          aria-label="選擇詩歌"
          className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-[#E8E2D4]/90 backdrop-blur-sm mb-5 sm:mb-7 border border-[#DCD4C3]"
        >
          {WEDDING_SONGS.map((song, idx) => {
            const isSelected = idx === activeSongIndex;
            return (
              <button
                key={song.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveSongIndex(idx)}
                className={`min-h-[44px] px-2 sm:px-4 rounded-lg text-xs sm:text-sm font-medium transition-all duration-150 truncate focus-visible:outline-2 focus-visible:outline-[#C6891B] ${
                  isSelected
                    ? 'bg-white text-[#2A2620] shadow-sm'
                    : 'text-[#6A6052] hover:text-[#2A2620]'
                }`}
              >
                <span className={isSelected ? 'text-[#C27D0E] mr-1 tabular-nums' : 'mr-1 tabular-nums'}>
                  {song.order}.
                </span>
                <span>{song.title}</span>
              </button>
            );
          })}
        </div>

        {/* Watercolor Paper Song Card */}
        <article className="relative overflow-hidden rounded-2xl bg-[#FAF8F3]/92 backdrop-blur-md border border-[#E2DCCE] shadow-[0_18px_48px_-16px_rgba(45,36,20,0.16)] px-4 py-7 sm:px-11 sm:py-11">
          {/* Botanical corner sprigs echoing the printed program */}
          <BotanicalCornerSprig className="absolute top-1 left-1 w-16 h-16 sm:w-20 sm:h-20 pointer-events-none opacity-85" />
          <BotanicalCornerSprig
            mirror
            className="absolute top-1 right-1 w-16 h-16 sm:w-20 sm:h-20 pointer-events-none opacity-85"
          />

          <header className="relative text-center pb-6">
            {/* Program line style matching printed booklet */}
            <div className="flex items-center justify-center gap-3 text-xs sm:text-sm text-[#736858] tracking-wide mb-3 px-10">
              <span className="hidden xs:inline-block h-px w-8 bg-[#E6A31B]/70" aria-hidden="true" />
              <span>{currentSong.programSection}</span>
              <span className="hidden xs:inline-block h-px w-8 bg-[#E6A31B]/70" aria-hidden="true" />
            </div>

            <div className="relative inline-block px-4">
              <GoldenBrushUnderline className="absolute inset-x-0 bottom-0 h-5 w-full pointer-events-none" />
              <h1 className="relative font-display text-2xl sm:text-3xl font-semibold text-[#2A2620] text-balance">
                《{currentSong.title}》
              </h1>
            </div>

            <p className="text-xs sm:text-sm text-[#7B6950] mt-2.5">
              {currentSong.credits}
            </p>

            {/* Floral hairline divider */}
            <div className="flex items-center justify-center gap-3 mt-5">
              <span className="h-px flex-1 max-w-[110px] bg-[#E5DEC9]" aria-hidden="true" />
              <BlossomAccent
                variant={activeSongIndex === 2 ? 'marigold' : 'pink'}
                className="w-5 h-5 shrink-0"
              />
              <span className="h-px flex-1 max-w-[110px] bg-[#E5DEC9]" aria-hidden="true" />
            </div>
          </header>

          <div
            className={`pt-3 space-y-6 sm:space-y-8 text-center text-[#2A2620] ${LYRICS_SIZE_CLASSES[textSizeLevel]}`}
          >
            {currentSong.stanzas.map((stanza, sIdx) => (
              <div key={sIdx} className="space-y-2">
                {stanza.map((line, lIdx) => (
                  <p key={lIdx}>{line}</p>
                ))}
              </div>
            ))}
          </div>

          {activeSongIndex < WEDDING_SONGS.length - 1 && (
            <div className="mt-8 pt-5 border-t border-[#EAE4D6] flex justify-end">
              <button
                type="button"
                onClick={() => setActiveSongIndex((prev) => prev + 1)}
                className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-[#9A6208] hover:bg-[#EFE9D8] transition-colors focus-visible:outline-2 focus-visible:outline-[#C6891B] whitespace-nowrap"
              >
                <span>下一首：《{WEDDING_SONGS[activeSongIndex + 1].title}》</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </article>
      </div>
    </div>
  );
};
