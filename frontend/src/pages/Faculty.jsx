import { useEffect, useState } from 'react';
import FacultyVideoCard from '../components/FacultyVideoCard';
import { getFaculty } from '../lib/api';

export default function Faculty() {
  const [faculty, setFaculty] = useState([]);

  useEffect(() => {
    getFaculty().then(setFaculty);
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-6 py-20">
      <p className="font-mono-num text-amber-dark text-sm tracking-widest uppercase mb-3">Faculty</p>
      <h1 className="font-display text-3xl md:text-4xl font-800 text-navy mb-4">
        Meet the Teachers Behind the Results
      </h1>
      <p className="text-navy/60 max-w-2xl mb-10">
        Hover a card (or scroll to it on mobile) to hear a short intro from each teacher.
      </p>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
        {faculty.map((f) => (
          <FacultyVideoCard key={f.id} faculty={f} />
        ))}
      </div>
    </div>
  );
}
