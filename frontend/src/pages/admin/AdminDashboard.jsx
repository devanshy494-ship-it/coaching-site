import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { clearToken } from '../../lib/adminApi';
import ToppersManager from '../../components/admin/ToppersManager';
import FacultyManager from '../../components/admin/FacultyManager';
import BannersManager from '../../components/admin/BannersManager';
import EnquiriesList from '../../components/admin/EnquiriesList';

const SECTIONS = {
  Toppers: ToppersManager,
  Faculty: FacultyManager,
  'Hero Banners': BannersManager,
  Enquiries: EnquiriesList,
};

export default function AdminDashboard() {
  const [active, setActive] = useState('Toppers');
  const navigate = useNavigate();
  const ActiveComponent = SECTIONS[active];

  const handleLogout = () => {
    clearToken();
    navigate('/admin');
  };

  return (
    <div className="min-h-screen bg-mist flex">
      <aside className="w-56 bg-navy-dark text-white/80 p-6 flex flex-col justify-between">
        <div>
          <h2 className="font-display text-white font-700 mb-8">Admin Panel</h2>
          <nav className="space-y-1">
            {Object.keys(SECTIONS).map((s) => (
              <button
                key={s}
                onClick={() => setActive(s)}
                className={`block w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                  active === s ? 'bg-amber text-navy-dark font-semibold' : 'hover:bg-white/10'
                }`}
              >
                {s}
              </button>
            ))}
          </nav>
        </div>
        <button
          onClick={handleLogout}
          className="text-left text-sm text-white/50 hover:text-white px-3 py-2"
        >
          Log out
        </button>
      </aside>

      <main className="flex-1 p-10 overflow-auto">
        <h1 className="font-display text-2xl font-700 text-navy mb-2">{active}</h1>
        <p className="text-navy/50 text-sm mb-8">
          {active === 'Enquiries'
            ? 'Submissions from the Admissions page enquiry form.'
            : `Changes here appear on the live site immediately after saving.`}
        </p>
        <ActiveComponent />
      </main>
    </div>
  );
}
