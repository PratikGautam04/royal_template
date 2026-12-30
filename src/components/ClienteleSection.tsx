import React from 'react';
import './ClienteleSection.css';
const brands = [
  'Royale Touché',
  'Century Laminates',
  'Merino',
  'Advance',
  'Le Luxe',
  'Karnav',
  'Dalmia Bharat Group',
  'Labacha Laminates',
  'Delta Laminates',
  'Design Yatra / Dorby',
  'Timex',
  'Ace Mica',
  'Decmore',
  'Real Touch',
  'Danube',
  'Match Graphics',
  'Virgo Group',
  'Rang Laminates',
  'Laminate Plus',
  'Treelam',
  'Mkasa',
];
export const ClienteleSection: React.FC = () => {
  const rows = [
    brands.slice(0, 6),
    brands.slice(6, 11),
    brands.slice(11, 16),
    brands.slice(16),
  ];
  return (
    <section
      id="clients"
      className="rd-client-wall py-16 lg:py-24 bg-[#F8F7F4] text-[#121212] border-b border-black/10 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 mb-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-black/10 pb-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-6 h-[1px] bg-[#9E4F36]" />
              <span className="text-[11px] font-mono uppercase tracking-[0.25em] text-[#9E4F36] font-semibold">
                OUR ESTEEMED CLIENTELE
              </span>
            </div>
            <h2 className="font-classic text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
              Trusted by Leaders.{' '}
              <span className="text-neutral-500">Chosen for Precision.</span>
            </h2>
          </div>
        </div>
      </div>
      {rows.map((row, r) => (
        <div
          className="rd-wall-row"
          key={r}
          style={{ '--row-offset': `${r * 40}px` } as React.CSSProperties}
        >
          <div className={'rd-wall-track ' + (r % 2 ? 'rd-wall-reverse' : '')}>
            {[0, 1].map((copy) => (
              <div
                className="rd-wall-group"
                key={copy}
                aria-hidden={copy === 1 ? true : undefined}
              >
                {row.map((name) => (
                  <div className="rd-wall-tile" key={name}>
                    <img
                      src={
                        '/images/clientele/mono/' +
                        String(brands.indexOf(name) + 1).padStart(2, '0') +
                        '.png'
                      }
                      alt={copy ? '' : name}
                      draggable={false}
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
};
