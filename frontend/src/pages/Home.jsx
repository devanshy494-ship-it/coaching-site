import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import HeroSlider from '../components/HeroSlider';
import StatsStrip from '../components/StatsStrip';
import TopperSection from '../components/TopperSection';
import FacultyVideoCard from '../components/FacultyVideoCard';
import { getHeroBanners, getStats, getToppers, getFaculty } from '../lib/api';

export default function Home() {
  const [banners, setBanners] = useState([]);
  const [stats, setStats] = useState([]);
  const [toppers, setToppers] = useState([]);
  const [faculty, setFaculty] = useState([]);

  useEffect(() => {
    getHeroBanners().then(setBanners);
    getStats().then(setStats);
    getToppers().then(setToppers);
    getFaculty().then(setFaculty);
  }, []);

  return (
    <>
      <HeroSlider banners={banners} />
      <StatsStrip stats={stats} />
      <TopperSection toppers={toppers} />

      <section className="bg-mist py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="font-display text-2xl md:text-3xl font-700 text-navy mb-2">
            Learn From Faculty Who've Done It Before
          </h2>
          <p className="text-navy/60 mb-8 max-w-2xl">
            Hover over a card (or scroll to it on mobile) to hear directly from our teachers.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {faculty.map((f) => (
              <FacultyVideoCard key={f.id} faculty={f} />
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16 text-center">
        <h2 className="font-display text-2xl md:text-3xl font-700 text-navy mb-4">
          Seats Are Limited for the Next Batch
        </h2>
        <p className="text-navy/60 mb-8 max-w-xl mx-auto">
          Talk to our academic counsellor and find the right course for your goals.
        </p>
        <Link
          to="/admissions"
          className="inline-block bg-navy hover:bg-navy-dark text-white font-semibold px-8 py-3.5 rounded-full transition-colors"
        >
          Enquire Now
        </Link>
      </section>
    </>
  );
}
