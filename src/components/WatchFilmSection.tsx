import { Download, Maximize2, Pause, Play, RotateCcw } from 'lucide-react';
import { useRef, useState } from 'react';
import type { Product } from '../types';

interface WatchFilmSectionProps {
  featuredWatch: Product;
  onQuickAddFeatured: () => void;
  onInspectFeatured: () => void;
}

const CHAPTERS = [
  { id: '01', label: 'Dial Wakeup', time: 0.2 },
  { id: '02', label: 'Live Telemetry', time: 2.8 },
  { id: '03', label: 'Threshold Pace', time: 6.3 },
  { id: '04', label: 'RC-01 Lockup', time: 9.4 },
];

export function WatchFilmSection({
  featuredWatch,
  onQuickAddFeatured,
  onInspectFeatured,
}: WatchFilmSectionProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [activeChapter, setActiveChapter] = useState('01');

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const restartVideo = () => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = 0;
    void video.play();
    setIsPlaying(true);
    setActiveChapter('01');
  };

  const jumpToChapter = (id: string, time: number) => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = time;
    void video.play();
    setIsPlaying(true);
    setActiveChapter(id);
  };

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video) return;
    const t = video.currentTime;
    if (t >= 9.1) setActiveChapter('04');
    else if (t >= 6.1) setActiveChapter('03');
    else if (t >= 2.2) setActiveChapter('02');
    else setActiveChapter('01');
  };

  const handleFullscreen = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.requestFullscreen) {
      void video.requestFullscreen();
    }
  };

  return (
    <section id="film" className="border-t border-black/8 border-b border-white/10 bg-[#121317] text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-[#FF4D00] uppercase">
              Product Film // 00:12
            </p>
            <h2 className="mt-1 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {featuredWatch.name} in motion.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onQuickAddFeatured}
              className="rounded-full bg-[#FF4D00] px-5 py-2.5 text-xs font-semibold tracking-wide text-white transition-colors hover:bg-[#E04300] cursor-pointer"
            >
              Add {featuredWatch.name} &mdash; ${featuredWatch.price}
            </button>
            <button
              type="button"
              onClick={onInspectFeatured}
              className="rounded-full border border-white/18 bg-white/5 px-5 py-2.5 text-xs font-semibold tracking-wide text-white transition-colors hover:border-white/40 cursor-pointer"
            >
              Full Specs
            </button>
          </div>
        </div>

        {/* Video player frame */}
        <div className="relative mt-8 overflow-hidden rounded-3xl border border-white/12 bg-black shadow-2xl">
          <video
            ref={videoRef}
            src="/videos/rc-01-apex-film.mp4"
            poster="/images/hero-apex.jpg"
            autoPlay
            muted
            loop
            playsInline
            onTimeUpdate={handleTimeUpdate}
            onClick={togglePlay}
            className="aspect-video w-full cursor-pointer object-cover"
          />

          {/* Floating top-left badge */}
          <div className="pointer-events-none absolute top-4 left-4 hidden items-center gap-2 rounded-full border border-white/15 bg-[#0B0C0E]/75 px-3 py-1 text-[11px] font-medium tracking-wider text-white/85 uppercase backdrop-blur-md sm:inline-flex">
            <span className="h-2 w-2 rounded-full bg-[#FF4D00]" />
            RC-01 APEX Launch Reel &middot; 720p30
          </div>

          {/* Minimal control bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#111216] px-4 py-3 sm:px-6">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? 'Pause video' : 'Play video'}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#0B0C0E] transition-colors hover:bg-[#FF4D00] hover:text-white cursor-pointer"
              >
                {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 ml-0.5" />}
              </button>
              <button
                type="button"
                onClick={restartVideo}
                aria-label="Restart video"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-white/80 transition-colors hover:border-white/40 hover:text-white cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Chapters */}
            <div className="flex flex-wrap items-center gap-1.5">
              {CHAPTERS.map((chapter) => {
                const active = activeChapter === chapter.id;
                return (
                  <button
                    key={chapter.id}
                    type="button"
                    onClick={() => jumpToChapter(chapter.id, chapter.time)}
                    className={`font-mono-tabular rounded-full px-3 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#FF4D00] text-white'
                        : 'bg-white/6 text-white/65 hover:bg-white/12 hover:text-white'
                    }`}
                  >
                    {chapter.id} &middot; {chapter.label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <a
                href="/videos/rc-01-apex-film.mp4"
                download="RUN-CAPTURES-RC-01-APEX.mp4"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-[11px] font-semibold text-white/80 transition-colors hover:border-white/40 hover:text-white"
              >
                <Download className="h-3.5 w-3.5" />
                <span>MP4</span>
              </a>
              <button
                type="button"
                onClick={handleFullscreen}
                aria-label="Fullscreen video"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-white/80 transition-colors hover:border-white/40 hover:text-white cursor-pointer"
              >
                <Maximize2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
