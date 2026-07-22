import { useEffect, useState } from 'react';
import TopperSection from '../components/TopperSection';
import { getToppers } from '../lib/api';

export default function Results() {
  const [toppers, setToppers] = useState([]);

  useEffect(() => {
    getToppers().then(setToppers);
  }, []);

  return (
    <div className="pt-8">
      <div className="max-w-7xl mx-auto px-6 pt-12">
        <p className="font-mono-num text-amber-dark text-sm tracking-widest uppercase mb-3">Results</p>
        <h1 className="font-display text-3xl md:text-4xl font-800 text-navy mb-4">
          Every Result Here Is a Real Student
        </h1>
        <p className="text-navy/60 max-w-2xl">
          Filter by exam to see rank holders across JEE, NEET, MHT-CET and board exams.
        </p>
      </div>
      <TopperSection toppers={toppers} />
    </div>
  );
}
