import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

type GalleryProps = {
  name: string;
  images: string[];
  onSelect: (index: number) => void;
  title?: string;
  sectionId?: string;
};

export function ProductGallery({
  name,
  images,
  onSelect,
  title = 'Product gallery',
  sectionId = 'gallery',
}: GalleryProps) {
  const track = useRef<HTMLDivElement>(null);
  const [range, setRange] = useState({
    start: 0,
    end: Math.min(3, images.length),
    atEnd: images.length <= 3,
  });

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const update = () => {
      const items = Array.from(el.children) as HTMLElement[];
      const left = el.getBoundingClientRect().left;
      const right = left + el.clientWidth;
      const visible = items
        .map((item, i) => ({ i, rect: item.getBoundingClientRect() }))
        .filter(({ rect }) => rect.left >= left - 2 && rect.right <= right + 2);
      const start =
        visible[0]?.i ??
        Math.max(
          0,
          items.findIndex(
            (item) => item.getBoundingClientRect().right > left + 2,
          ),
        );
      const end = (visible[visible.length - 1]?.i ?? start) + 1;
      setRange({
        start,
        end,
        atEnd: el.scrollLeft >= el.scrollWidth - el.clientWidth - 2,
      });
    };
    const observer = new ResizeObserver(update);
    observer.observe(el);
    el.addEventListener('scroll', update, { passive: true });
    update();
    return () => {
      observer.disconnect();
      el.removeEventListener('scroll', update);
    };
  }, [images]);

  const move = (direction: number) => {
    const el = track.current;
    if (!el) return;
    const target = el.children[
      Math.max(0, Math.min(images.length - 1, range.start + direction))
    ] as HTMLElement | undefined;
    if (!target) return;
    el.scrollTo({
      left:
        el.scrollLeft +
        target.getBoundingClientRect().left -
        el.getBoundingClientRect().left,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'auto'
        : 'smooth',
    });
  };

  return (
    <section
      id={sectionId}
      className="scroll-mt-28 mt-16 border-t border-neutral-300 pt-12"
    >
      <div className="flex flex-wrap justify-between items-end gap-4 mb-8">
        <div>
          <p className="text-xs tracking-[.2em] uppercase text-[#A65439] mb-3">
            Explore the details
          </p>
          <h2 className="font-classic text-4xl sm:text-5xl">{title}</h2>
        </div>
        <div
          className="rd-product-gallery-nav"
          aria-label="Product gallery navigation"
        >
          <span
            className="text-sm text-neutral-500 tabular-nums"
            aria-live="polite"
          >
            {images.length
              ? `${range.start + 1}–${range.end} / ${images.length}`
              : '0 images'}
          </span>
          {images.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous gallery images"
                onClick={() => move(-1)}
                disabled={range.start === 0}
              >
                <ChevronLeft size={22} />
              </button>
              <button
                type="button"
                aria-label="Next gallery images"
                onClick={() => move(1)}
                disabled={range.atEnd}
              >
                <ChevronRight size={22} />
              </button>
            </>
          )}
        </div>
      </div>
      <div
        ref={track}
        className="rd-product-gallery-track"
        aria-label={name + ' images'}
      >
        {images.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => onSelect(i)}
            aria-label={`Enlarge ${name} – view ${i + 1}`}
            className="group relative rounded-2xl bg-[#e7e2da] overflow-hidden aspect-[4/3] cursor-zoom-in"
          >
            <img
              loading="lazy"
              src={src}
              alt={`${name} – view ${i + 1}`}
              className="block w-full h-full object-cover object-center group-hover:scale-[1.025] transition-transform"
            />
          </button>
        ))}
      </div>
    </section>
  );
}

export function ProductLightbox({
  name,
  images,
  active,
  onChange,
  onClose,
}: {
  name: string;
  images: string[];
  active: number;
  onChange: (index: number) => void;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    const opener = document.activeElement as HTMLElement | null;
    const previous = document.body.style.overflow;
    el.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      el.close();
      document.body.style.overflow = previous;
      opener?.focus({ preventScroll: true });
    };
  }, []);
  const move = (direction: number) =>
    onChange((active + direction + images.length) % images.length);
  return (
    <dialog
      ref={dialog}
      aria-label={name + ' image viewer'}
      className="rd-product-lightbox"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          move(-1);
        }
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          move(1);
        }
      }}
    >
      <button
        autoFocus
        type="button"
        className="rd-lightbox-close"
        aria-label="Close image viewer"
        onClick={onClose}
      >
        <X size={26} />
      </button>
      <div className="rd-lightbox-stage">
        {images.length > 1 && (
          <button
            type="button"
            className="rd-lightbox-prev"
            aria-label="Previous image"
            onClick={() => move(-1)}
          >
            <ChevronLeft size={28} />
          </button>
        )}
        <img src={images[active]} alt={`${name} – view ${active + 1}`} />
        {images.length > 1 && (
          <button
            type="button"
            className="rd-lightbox-next"
            aria-label="Next image"
            onClick={() => move(1)}
          >
            <ChevronRight size={28} />
          </button>
        )}
      </div>
      <div className="rd-lightbox-counter" aria-live="polite">
        {active + 1} / {images.length}
      </div>
    </dialog>
  );
}
