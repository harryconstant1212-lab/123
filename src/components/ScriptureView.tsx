import React from 'react';
import { type TextSizeLevel, WEDDING_SCRIPTURE } from '../data/programContent';
import { BlossomAccent, BotanicalCornerSprig, GoldenBrushUnderline } from './BotanicalMotifs';

interface ScriptureViewProps {
  textSizeLevel: TextSizeLevel;
}

const SCRIPTURE_SIZE_CLASSES: Record<TextSizeLevel, string> = {
  0: 'text-[15px] sm:text-xl leading-relaxed',
  1: 'text-[17px] sm:text-2xl leading-relaxed',
  2: 'text-xl sm:text-[26px] leading-loose',
  3: 'text-2xl sm:text-[30px] leading-loose font-medium',
};

export const ScriptureView: React.FC<ScriptureViewProps> = ({ textSizeLevel }) => {
  return (
    <div className="flex-1 min-h-0 overflow-y-auto px-4 py-6 sm:px-8 sm:py-10 flex items-start sm:items-center justify-center">
      <article
        className={`relative overflow-hidden w-full rounded-2xl bg-[#FAF8F3]/92 backdrop-blur-md border border-[#E2DCCE] shadow-[0_18px_48px_-16px_rgba(45,36,20,0.16)] px-5 py-9 sm:px-12 sm:py-12 my-auto ${
          textSizeLevel >= 2 ? 'max-w-3xl' : 'max-w-2xl'
        }`}
      >
        <BotanicalCornerSprig className="absolute top-1 left-1 w-16 h-16 sm:w-20 sm:h-20 pointer-events-none opacity-85" />
        <BotanicalCornerSprig
          mirror
          className="absolute top-1 right-1 w-16 h-16 sm:w-20 sm:h-20 pointer-events-none opacity-85"
        />

        <header className="relative text-center pb-6">
          <div className="flex items-center justify-center gap-3 text-xs sm:text-sm text-[#736858] tracking-wide mb-3 px-10">
            <span className="hidden xs:inline-block h-px w-8 bg-[#E6A31B]/70" aria-hidden="true" />
            <span>{WEDDING_SCRIPTURE.programSection}</span>
            <span className="hidden xs:inline-block h-px w-8 bg-[#E6A31B]/70" aria-hidden="true" />
          </div>

          <div className="relative inline-block px-4">
            <GoldenBrushUnderline className="absolute inset-x-0 bottom-0 h-5 w-full pointer-events-none" />
            <h1 className="relative font-display text-2xl sm:text-3xl font-semibold text-[#2A2620] text-balance">
              {WEDDING_SCRIPTURE.reference}
            </h1>
          </div>

          <div className="flex items-center justify-center gap-3 mt-5">
            <span className="h-px flex-1 max-w-[110px] bg-[#E5DEC9]" aria-hidden="true" />
            <BlossomAccent variant="marigold" className="w-5 h-5 shrink-0" />
            <span className="h-px flex-1 max-w-[110px] bg-[#E5DEC9]" aria-hidden="true" />
          </div>
        </header>

        <blockquote
          className={`pt-3 pb-6 text-center text-[#2A2620] font-display space-y-2.5 sm:space-y-3.5 ${SCRIPTURE_SIZE_CLASSES[textSizeLevel]}`}
        >
          {WEDDING_SCRIPTURE.lines.map((line, idx) => {
            const clauses = line.match(/[^，]+(?:，|$)/g) ?? [line];
            return (
              <p key={idx}>
                {clauses.map((clause, cIdx) => (
                  <span key={cIdx} className="inline-block">
                    {clause}
                  </span>
                ))}
              </p>
            );
          })}
        </blockquote>

        <footer className="text-center text-sm font-medium text-[#B0720D]">
          {WEDDING_SCRIPTURE.shortReference}
        </footer>
      </article>
    </div>
  );
};
