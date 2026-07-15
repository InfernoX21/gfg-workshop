import React, { useState, useEffect } from 'react';
import { SlideData } from '../types';
import { Play, Pause, RotateCcw, MessageSquare, ArrowRight, Eye, EyeOff, Volume2, Timer } from 'lucide-react';

interface PresenterPanelProps {
  currentSlide: SlideData;
  nextSlide: SlideData | null;
  onNavigate: (index: number) => void;
  onTogglePresenterMode: () => void;
  isPresenterMode: boolean;
  totalSlides: number;
}

export const PresenterPanel: React.FC<PresenterPanelProps> = ({
  currentSlide,
  nextSlide,
  onNavigate,
  onTogglePresenterMode,
  isPresenterMode,
  totalSlides,
}) => {
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isActive) {
      interval = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    } else if (interval) {
      clearInterval(interval);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive]);

  const formatTime = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleResetTimer = () => {
    setSeconds(0);
    setIsActive(false);
  };

  return (
    <div id="presenter-panel-container" className="bg-zinc-950 border-t border-zinc-900 text-slate-100 flex flex-col md:flex-row h-full">
      {/* Speaker Notes Block */}
      <div id="notes-column" className="flex-1 p-6 flex flex-col justify-between border-b md:border-b-0 md:border-r border-zinc-900 overflow-y-auto min-h-[250px] md:min-h-0">
        <div>
          <div className="flex items-center justify-between mb-3 border-b border-zinc-900 pb-2">
            <span className="flex items-center gap-2 text-xs font-mono text-emerald-400 font-semibold uppercase tracking-wider">
              <Volume2 className="w-4 h-4 text-emerald-400 animate-pulse" />
              Presenter Notes — Slide {currentSlide.id}
            </span>
            <button
              id="toggle-mode-btn"
              onClick={onTogglePresenterMode}
              className="flex items-center gap-1 text-xs bg-zinc-900 hover:bg-zinc-800 transition px-2.5 py-1 rounded text-slate-300 font-medium cursor-pointer"
            >
              {isPresenterMode ? (
                <>
                  <EyeOff className="w-3.5 h-3.5" /> Hide Presenter Console
                </>
              ) : (
                <>
                  <Eye className="w-3.5 h-3.5" /> Open Presenter Console
                </>
              )}
            </button>
          </div>
          <p id="speaker-speech-notes" className="text-slate-200 text-base leading-relaxed font-sans mb-4 whitespace-pre-line">
            {currentSlide.speakerNotes}
          </p>
        </div>

        {/* Transition Suggestion */}
        <div id="transition-cue-box" className="mt-4 pt-3 border-t border-zinc-900/60">
          <span className="text-xs font-mono text-slate-400 block mb-1 uppercase tracking-wider font-semibold">
            Transition Cue
          </span>
          <p id="transition-cue-text" className="text-slate-300 text-sm italic font-sans flex items-start gap-2">
            <ArrowRight className="w-4 h-4 mt-0.5 text-emerald-400 shrink-0" />
            {currentSlide.transitionNote}
          </p>
        </div>
      </div>

      {/* Workshop Control Sidebar */}
      <div id="control-sidebar" className="w-full md:w-80 bg-black p-6 flex flex-col justify-between gap-6 shrink-0">
        {/* Timer Box */}
        <div id="timer-box" className="bg-zinc-950 border border-zinc-900 p-4 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-mono text-slate-400 uppercase tracking-wider flex items-center gap-1.5 font-semibold">
              <Timer className="w-4 h-4 text-slate-400" />
              Workshop Clock
            </span>
            <span className="text-xs font-mono text-emerald-500 font-semibold">Target: 60m</span>
          </div>
          <div id="elapsed-time" className="text-3xl font-mono font-bold tracking-wider text-slate-100 flex items-baseline gap-1">
            {formatTime(seconds)}
            <span className="text-xs text-slate-500 font-normal">elapsed</span>
          </div>
          <div className="flex gap-2 mt-3">
            <button
              id="play-pause-timer-btn"
              onClick={() => setIsActive(!isActive)}
              className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 px-3 rounded text-xs font-medium transition cursor-pointer ${
                isActive ? 'bg-amber-600/20 hover:bg-amber-600/30 text-amber-300 border border-amber-600/30' : 'bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-600/30'
              }`}
            >
              {isActive ? (
                <>
                  <Pause className="w-3.5 h-3.5" /> Pause
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5" /> Start Timer
                </>
              )}
            </button>
            <button
              id="reset-timer-btn"
              onClick={handleResetTimer}
              title="Reset Timer"
              className="p-1.5 bg-zinc-900 hover:bg-zinc-800 text-slate-300 rounded border border-zinc-800 transition cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Audience Question Box */}
        {currentSlide.audienceQuestion && (
          <div id="audience-interactive-card" className="bg-emerald-950/20 border border-emerald-900/40 p-4 rounded-lg">
            <div className="flex items-center gap-1.5 mb-1 text-emerald-400">
              <MessageSquare className="w-4 h-4 animate-bounce" />
              <span className="text-xs font-mono uppercase tracking-wider font-bold">
                Audience Q&A Cue
              </span>
            </div>
            <p id="audience-cue-question" className="text-emerald-200 text-sm font-sans font-medium leading-relaxed">
              &ldquo;{currentSlide.audienceQuestion}&rdquo;
            </p>
          </div>
        )}

        {/* Next Slide Preview */}
        <div id="next-preview-box" className="border-t border-zinc-900 pt-4 mt-auto">
          <span className="text-xs font-mono text-slate-400 block mb-1.5 uppercase tracking-wider font-semibold">
            Next Slide Preview
          </span>
          {nextSlide ? (
            <button
              id="trigger-next-slide-btn"
              onClick={() => onNavigate(currentSlide.id)} // next index is currentSlide.id (0-indexed slides, so slide.id maps to next slide)
              className="w-full text-left bg-zinc-950 hover:bg-zinc-900 p-3 rounded border border-zinc-900 hover:border-zinc-800 transition group cursor-pointer"
            >
              <div className="text-xs text-slate-500 font-mono mb-1">Slide {nextSlide.id} of {totalSlides}</div>
              <div className="text-sm font-sans font-medium text-slate-200 group-hover:text-emerald-400 transition truncate">
                {nextSlide.title}
              </div>
            </button>
          ) : (
            <div className="text-xs text-slate-500 font-mono italic p-3 border border-dashed border-zinc-900 rounded">
              End of Workshop
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
