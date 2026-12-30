import { DisplayVideo } from './DisplayVideo';
import { MobileSlider } from './MobileSlider';
import { ProductGallery, ProductLightbox } from './ProductGallery';
import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  ArrowLeft,
  X,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import {
  PRODUCTS,
  BOOKLET_DIMENSIONS,
  ALBUM_DIMENSIONS,
  CENTRE_STRUCTURE_DIMENSIONS,
  FLAG_STRUCTURE_DIMENSIONS,
  type FlapDimensionRow,
} from '../data/royaleData';
import { GALLERIES } from '../data/productGallery';
import { whatsappUrl } from '../lib/contact';
import { setPageMetadata } from '../lib/seo';

const dimensionData: Record<string, FlapDimensionRow[]> = {
  'booklet-display': BOOKLET_DIMENSIONS,
  'album-structure': ALBUM_DIMENSIONS,
  'centre-structure': CENTRE_STRUCTURE_DIMENSIONS,
  'flag-structure': FLAG_STRUCTURE_DIMENSIONS,
};
const sizeOptions = [
  { key: 'size8x2', label: '8 × 2 ft' },
  { key: 'size8x4', label: '8 × 4 ft' },
  { key: 'size10x4', label: '10 × 4 ft' },
] as const;
const drawings: Record<string, { src: string; label: string }[]> = {
  'booklet-display': [
    {
      src: '/product-drawings/booklet-display/elevations.png',
      label: 'Front & side elevations',
    },
    {
      src: '/product-drawings/booklet-display/top-view.png',
      label: 'Top view / opening mechanism',
    },
    {
      src: '/product-drawings/booklet-display/dimensions.png',
      label: 'Original dimension chart',
    },
  ],
};
function DimensionTable({ rows }: { rows: FlapDimensionRow[] }) {
  const [size, setSize] =
    useState<(typeof sizeOptions)[number]['key']>('size8x4');
  const hasOpen = rows.some((r) => r[size].openD !== undefined);
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        {sizeOptions.map((s) => (
          <button
            key={s.key}
            type="button"
            aria-pressed={size === s.key}
            onClick={() => setSize(s.key)}
            className={`border rounded-full px-3 py-1.5 text-xs ${size === s.key ? 'bg-[#181818] text-white' : 'border-neutral-300'}`}
          >
            {s.label}
          </button>
        ))}
      </div>
      <p className="text-xs text-neutral-500">Structure dimensions (mm)</p>
      <div className="overflow-x-auto">
        <table className="w-full text-xs text-left tabular-nums">
          <thead>
            <tr className="border-b border-neutral-400">
              <th className="py-2 pr-2">Flaps</th>
              <th>L</th>
              <th>H</th>
              <th>D</th>
              {hasOpen && <th>Open D</th>}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.flaps} className="border-b border-neutral-200">
                <th className="py-2 pr-2 font-medium">{r.flaps}</th>
                <td>{r[size].l}</td>
                <td>{r[size].h}</td>
                <td>{r[size].d}</td>
                {hasOpen && <td>{r[size].openD ?? '—'}</td>}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
export function ProductPage({ id }: { id: string }) {
  const gallery = GALLERIES.find((g) => g.id === id);
  const legacy = PRODUCTS.find((p) => p.id === id);
  const name = gallery?.name || legacy?.name;
  const images =
    gallery?.images ||
    (legacy
      ? [
          legacy.image,
          ...(legacy.secondaryImage ? [legacy.secondaryImage] : []),
        ]
      : []);
  const [active, setActive] = useState<number | null>(null);
  const [drawing, setDrawing] = useState<{ src: string; label: string } | null>(
    null,
  );
  const [fullChart, setFullChart] = useState(false);
  const rows = dimensionData[id];
  const tabs = [
    'Key Features',
    'Technical Specifications',
    'Drawings & Dimensions',
  ] as const;
  const [tab, setTab] = useState(0);
  const [slide, setSlide] = useState(0);
  const slides = drawings[id] || [];
  const current = slides[slide] || slides[0];
  useEffect(() => {
    setTab(0);
    setSlide(0);
  }, [id]);
  useEffect(() => {
    if (!drawing && !fullChart) return;
    const old = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const close = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDrawing(null);
        setFullChart(false);
      }
    };
    window.addEventListener('keydown', close);
    return () => {
      document.body.style.overflow = old;
      window.removeEventListener('keydown', close);
    };
  }, [drawing, fullChart]);
  useEffect(() => {
    setPageMetadata(
      name ? `${name} | Royale Display` : 'Product not found | Royale Display',
      legacy?.fullDescription ||
        (name
          ? `Explore the ${name} collection and request specifications from Royale Display.`
          : 'Explore Royale Display products.'),
      gallery?.cover || legacy?.image,
      !name,
    );
  }, [name, legacy, gallery]);
  if (!name)
    return (
      <main className="pt-40 pb-24 px-8 text-center">
        <h1 className="font-classic text-5xl">Product not found</h1>
        <a href="/#products" className="underline">
          Explore all products
        </a>
      </main>
    );
  const description =
    legacy?.fullDescription ||
    `Explore the ${name} collection from Royale Display. Browse product photographs and showroom installations, and contact our team to discuss configurations, finishes and dimensions for your space.`;
  const wa = whatsappUrl(
    `Hello Royale Display, please share details and a quotation for ${name}.`,
  );
  return (
    <main className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 pt-28 sm:pt-36 pb-20">
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap gap-3 text-xs text-neutral-500 mb-10"
      >
        <a href="/">Home</a>
        <span>/</span>
        <a href="/#products">Products</a>
        <span>/</span>
        <span className="text-[#181818]">{name}</span>
      </nav>
      <section className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        <div className="relative min-w-0">
          <button
            type="button"
            onClick={() =>
              setActive(
                Math.max(0, images.indexOf(gallery?.cover || images[0])),
              )
            }
            className="w-full block rounded-[32px] overflow-hidden bg-[#e7e2da] aspect-[5/4] cursor-zoom-in"
          >
            <img
              src={gallery?.cover || images[0]}
              alt={name}
              className="block w-full h-full object-cover object-center"
            />
          </button>
          <div className="absolute bottom-4 right-4">
            <DisplayVideo title={name} videos={gallery?.videos} />
          </div>
        </div>
        <div className="space-y-6">
          <p className="text-xs font-mono uppercase tracking-[.22em] text-[#A65439]">
            Royale Display / Product Collection
          </p>
          <h1 className="font-classic font-bold text-4xl sm:text-6xl tracking-tight leading-[1.05]">
            {name}
          </h1>
          <p className="text-base leading-relaxed text-neutral-600">
            {description}
          </p>
          <div className="flex gap-3 flex-wrap">
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#181818] text-white px-6 py-4 rounded-full inline-flex items-center gap-2"
            >
              Request a quotation <ArrowUpRight size={17} />
            </a>
            <a
              href="#gallery"
              className="border border-neutral-400 px-6 py-4 rounded-full"
            >
              View gallery
            </a>
          </div>
        </div>
      </section>
      <section className="border-t border-neutral-300 mt-16 py-10">
        <div
          role="tablist"
          aria-label="Product information"
          className="rd-product-tabs grid grid-cols-1 sm:grid-cols-3 border-b border-neutral-300 gap-2 sm:gap-0"
        >
          {tabs.map((label, i) => (
            <button
              key={label}
              id={`product-tab-${i}`}
              role="tab"
              aria-selected={tab === i}
              aria-controls={`product-panel-${i}`}
              tabIndex={tab === i ? 0 : -1}
              type="button"
              onClick={() => setTab(i)}
              onKeyDown={(e) => {
                let next = i;
                if (e.key === 'ArrowRight') next = (i + 1) % 3;
                else if (e.key === 'ArrowLeft') next = (i + 2) % 3;
                else if (e.key === 'Home') next = 0;
                else if (e.key === 'End') next = 2;
                else return;
                e.preventDefault();
                setTab(next);
                document.getElementById(`product-tab-${next}`)?.focus();
              }}
              className={`font-classic text-xl lg:text-3xl px-4 py-5 text-center border-b-2 transition-colors ${tab === i ? 'border-[#A65439] text-[#A65439] bg-[#A65439]/5' : 'border-transparent text-neutral-600 hover:text-[#181818] hover:bg-black/5'}`}
            >
              {label}
            </button>
          ))}
        </div>
        <div
          key={tab}
          role="tabpanel"
          id={`product-panel-${tab}`}
          aria-labelledby={`product-tab-${tab}`}
          className="pt-8 min-w-0"
        >
          {tab === 0 &&
            (legacy ? (
              <ul className="grid sm:grid-cols-2 gap-x-12 text-neutral-600">
                {legacy.keyFeatures.map((f) => (
                  <li
                    key={f}
                    className="border-b border-neutral-200 py-5 flex gap-3"
                  >
                    <span aria-hidden="true" className="text-[#A65439]">
                      ✓
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-neutral-600">
                Contact our team for product features.
              </p>
            ))}
          {tab === 1 &&
            (legacy ? (
              <dl className="max-w-5xl">
                {Object.entries(legacy.technicalSpecs).map(([k, v]) => (
                  <div
                    key={k}
                    className="grid grid-cols-[0.85fr_1.15fr] gap-4 border-b border-neutral-200 py-4"
                  >
                    <dt className="capitalize text-neutral-500">
                      {k.replace(/([A-Z])/g, ' $1')}
                    </dt>
                    <dd className="break-words">{v}</dd>
                  </div>
                ))}
              </dl>
            ) : (
              <p className="text-neutral-600">
                Product-specific technical specifications are available on
                request.
              </p>
            ))}
          {tab === 2 && (
            <div
              className={`grid gap-8 ${current && rows ? 'lg:grid-cols-2' : ''}`}
            >
              <div className="min-w-0 space-y-4">
                {current ? (
                  <div
                    aria-label="Technical drawing slider"
                    className="space-y-4 max-w-3xl"
                  >
                    <div className="relative bg-white rounded-xl border border-neutral-200 overflow-hidden">
                      <button
                        type="button"
                        onClick={() => setDrawing(current)}
                        className="block w-full cursor-zoom-in"
                      >
                        <img
                          src={current.src}
                          alt={current.label}
                          className="w-full h-[320px] sm:h-[400px] object-contain p-8"
                        />
                      </button>
                      {slides.length > 1 && (
                        <>
                          <button
                            type="button"
                            aria-label="Previous drawing"
                            onClick={() =>
                              setSlide(
                                (slide + slides.length - 1) % slides.length,
                              )
                            }
                            className="absolute top-1/2 -translate-y-1/2 left-2 rounded-full bg-white shadow border border-neutral-200 p-2"
                          >
                            <ChevronLeft />
                          </button>
                          <button
                            type="button"
                            aria-label="Next drawing"
                            onClick={() =>
                              setSlide((slide + 1) % slides.length)
                            }
                            className="absolute top-1/2 -translate-y-1/2 right-2 rounded-full bg-white shadow border border-neutral-200 p-2"
                          >
                            <ChevronRight />
                          </button>
                        </>
                      )}
                    </div>
                    <div className="flex items-center justify-between gap-3 text-sm text-neutral-600">
                      <span>{current.label} · Click to enlarge</span>
                      <span>
                        {slide + 1} / {slides.length}
                      </span>
                    </div>
                    <div className="flex gap-3 justify-center">
                      {slides.map((d, i) => (
                        <button
                          type="button"
                          key={d.src}
                          aria-label={d.label}
                          aria-pressed={slide === i}
                          onClick={() => setSlide(i)}
                          className={`w-20 h-16 rounded-md overflow-hidden border-2 bg-white ${slide === i ? 'border-[#A65439]' : 'border-neutral-200'}`}
                        >
                          <img
                            src={d.src}
                            alt=""
                            className="w-full h-full object-contain"
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <p className="text-sm text-neutral-500">
                    Technical drawings available on request.
                  </p>
                )}
                <a
                  href={wa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex text-sm underline items-center gap-1"
                >
                  Request technical details <ArrowUpRight size={14} />
                </a>
              </div>
              <div className="min-w-0 space-y-4">
                {rows ? (
                  <>
                    <h3 className="font-classic text-2xl">Dimension chart</h3>
                    <DimensionTable rows={rows} />
                    <button
                      type="button"
                      onClick={() => setFullChart(true)}
                      className="underline text-sm"
                    >
                      Expand dimension table
                    </button>
                  </>
                ) : (
                  <p className="text-sm text-neutral-600">
                    Contact our team for detailed dimensions.
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      </section>
      <ProductGallery name={name} images={images} onSelect={setActive} />
      {!!gallery?.videos.length && (
        <section className="mt-14">
          <h2 className="font-classic text-3xl mb-6">Product videos</h2>
          <MobileSlider label="product videos">
            <div className="rd-mobile-track grid sm:grid-cols-2 gap-5">
              {gallery.videos.map((src) => (
                <video
                  key={src}
                  src={src}
                  controls
                  playsInline
                  preload="none"
                  className="w-full max-h-[420px] bg-black rounded-2xl"
                />
              ))}
            </div>
          </MobileSlider>
        </section>
      )}
      <section className="mt-20 border-t border-neutral-300 pt-12">
        <h2 className="font-classic text-3xl mb-8">Explore more products</h2>
        <MobileSlider label="related products">
          <div className="rd-mobile-track grid grid-cols-2 lg:grid-cols-4 gap-5">
            {GALLERIES.filter((g) => g.id !== id)
              .slice(0, 4)
              .map((g) => (
                <a key={g.id} href={`/products/${g.id}`} className="group">
                  <img
                    src={g.cover}
                    alt={g.name}
                    loading="lazy"
                    className="rounded-2xl aspect-[4/5] w-full object-cover"
                  />
                  <h3 className="font-classic text-lg mt-3 group-hover:text-[#A65439]">
                    {g.name} ↗
                  </h3>
                </a>
              ))}
          </div>
        </MobileSlider>
        <a
          href="/#products"
          className="inline-flex items-center gap-2 mt-10 underline"
        >
          <ArrowLeft size={16} /> All products
        </a>
      </section>
      {(drawing || fullChart) && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={drawing?.label || 'Dimension table'}
          className="fixed inset-0 z-[110] bg-black/90 flex items-center justify-center p-4 sm:p-12"
          onClick={() => {
            setDrawing(null);
            setFullChart(false);
          }}
        >
          <button
            autoFocus
            aria-label="Close technical preview"
            className="absolute top-3 right-3 text-white p-3"
            onClick={() => {
              setDrawing(null);
              setFullChart(false);
            }}
          >
            <X />
          </button>
          {drawing ? (
            <img
              src={drawing.src}
              alt={drawing.label}
              className="max-w-full max-h-[85vh] object-contain bg-white"
              onClick={(e) => e.stopPropagation()}
            />
          ) : (
            rows && (
              <div
                className="bg-[#f0ede6] rounded-xl p-6 w-full max-w-3xl max-h-[85vh] overflow-auto"
                onClick={(e) => e.stopPropagation()}
              >
                <h2 className="font-classic text-3xl mb-5">
                  {name} — Dimensions
                </h2>
                <DimensionTable rows={rows} />
              </div>
            )
          )}
        </div>
      )}
      {active !== null && (
        <ProductLightbox
          name={name}
          images={images}
          active={active}
          onChange={setActive}
          onClose={() => setActive(null)}
        />
      )}
    </main>
  );
}
