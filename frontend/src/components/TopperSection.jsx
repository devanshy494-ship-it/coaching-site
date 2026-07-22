import { useMemo, useState } from 'react';

const FILTERS = ['ALL', 'JEE', 'NEET', 'MHT-CET', 'BOARDS'];

const categoryColor = {
  JEE: 'bg-navy',
  NEET: 'bg-green',
  'MHT-CET': 'bg-amber-dark',
  BOARDS: 'bg-navy/70',
};

function TopperCard({ topper }) {
  return (
    <div className="min-w-[220px] max-w-[220px] bg-white rounded-2xl border border-mist overflow-hidden shadow-sm hover:shadow-md transition-shadow">
      <div className="h-40 bg-mist flex items-center justify-center text-navy/30 font-display text-sm">
        {topper.photo ? (
          <img src={topper.photo} alt={topper.name} className="w-full h-full object-cover" />
        ) : (
          'Photo'
        )}
      </div>
      <div
        className={`${categoryColor[topper.category] || 'bg-navy'} text-white text-xs font-semibold px-3 py-1.5`}
      >
        {topper.examTag}
      </div>
      <div className="p-4">
        <h4 className="font-display font-semibold text-navy text-sm mb-1">{topper.name}</h4>
        <p className="text-xs text-navy/50 mb-3">{topper.course}</p>
        <p className="font-mono-num text-lg font-semibold text-amber-dark">{topper.result}</p>
      </div>
    </div>
  );
}

export default function TopperSection({ toppers }) {
  const [filter, setFilter] = useState('ALL');

  const filtered = useMemo(
    () => (filter === 'ALL' ? toppers : toppers.filter((t) => t.category === filter)),
    [filter, toppers]
  );

  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <div className="flex items-center justify-between flex-wrap gap-4 mb-8">
        <h2 className="font-display text-2xl md:text-3xl font-700 text-navy">Meet Our Rank Holders</h2>
      </div>

      <div className="flex gap-3 flex-wrap mb-8">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
              filter === f
                ? 'bg-navy text-white border-navy'
                : 'bg-white text-navy/70 border-mist hover:border-navy/30'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="flex gap-5 overflow-x-auto pb-4 -mx-1 px-1">
        {filtered.map((topper) => (
          <TopperCard key={topper.id} topper={topper} />
        ))}
        {filtered.length === 0 && (
          <p className="text-navy/50 text-sm">No results yet in this category.</p>
        )}
      </div>
    </section>
  );
}
