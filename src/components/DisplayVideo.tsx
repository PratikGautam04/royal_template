import { useEffect, useState, useRef } from 'react';
import { Play, X } from 'lucide-react';
import { createPortal } from 'react-dom';

export function DisplayVideo({
  videos = [],
  title,
}: {
  videos?: string[];
  title: string;
}) {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const [error, setError] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const close = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', close);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', close);
      trigger.current?.focus();
    };
  }, [open]);
  if (!videos.length) return null;
  return (
    <>
      <button
        ref={trigger}
        type="button"
        onClick={() => {
          setIndex(0);
          setError(false);
          setOpen(true);
        }}
        className="inline-flex items-center gap-2 rounded-full bg-[#181818] text-white px-5 py-3 text-sm shadow-lg hover:bg-[#A65439] transition-colors"
      >
        <Play size={16} fill="currentColor" /> Product Display Video
      </button>
      {open &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${title} video`}
            className="fixed inset-0 z-[200] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
            onClick={() => setOpen(false)}
          >
            <div
              className="w-full max-w-4xl rounded-2xl bg-[#F2EFE9] p-4 sm:p-6 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-4 mb-4">
                <h2 className="font-classic text-xl sm:text-2xl">
                  {title} — Product Display Video
                </h2>
                <button
                  autoFocus
                  type="button"
                  aria-label="Close video"
                  onClick={() => setOpen(false)}
                  className="p-2 rounded-full hover:bg-neutral-200"
                >
                  <X />
                </button>
              </div>
              {videos.length && !error ? (
                <video
                  key={videos[index]}
                  src={videos[index]}
                  autoPlay
                  controls
                  playsInline
                  onError={() => setError(true)}
                  className="w-full max-h-[65vh] bg-black rounded-xl"
                />
              ) : (
                <p className="py-16 text-center text-neutral-600">
                  This video could not be loaded.
                </p>
              )}
              {videos.length > 1 && (
                <div className="flex flex-wrap gap-2 mt-4">
                  {videos.map((src, i) => (
                    <button
                      key={src}
                      type="button"
                      onClick={() => {
                        setIndex(i);
                        setError(false);
                      }}
                      className={`rounded-full px-4 py-2 text-sm border ${index === i ? 'bg-[#181818] text-white' : 'border-neutral-400'}`}
                    >
                      Video {i + 1}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
