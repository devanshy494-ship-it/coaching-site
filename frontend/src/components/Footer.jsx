import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-navy-dark text-white/70">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 className="font-display text-white font-700 text-lg mb-3">
            Jeet<span className="text-amber">Academy</span>
          </h3>
          <p className="text-sm">
            Coaching for JEE, NEET, MHT-CET and 11th/12th boards \u2014 built on results, not promises.
          </p>
        </div>
        <div>
          <h4 className="text-white font-medium mb-3 text-sm">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/courses" className="hover:text-amber">Courses</Link></li>
            <li><Link to="/results" className="hover:text-amber">Results</Link></li>
            <li><Link to="/faculty" className="hover:text-amber">Faculty</Link></li>
            <li><Link to="/admissions" className="hover:text-amber">Admissions</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-medium mb-3 text-sm">Contact</h4>
          <ul className="space-y-2 text-sm">
            <li>+91 98XXX XXXXX</li>
            <li>admissions@jeetacademy.in</li>
            <li>Amravati, Maharashtra</li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-medium mb-3 text-sm">Office Hours</h4>
          <p className="text-sm">Mon \u2013 Sat: 8:00 AM \u2013 8:00 PM</p>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs flex flex-col items-center gap-2">
        <span>\u00a9 {new Date().getFullYear()} Jeet Academy. All rights reserved.</span>
        <a
          href="/admin"
          target="_blank"
          rel="noopener noreferrer"
          className="text-white/30 hover:text-white/50 text-[11px]"
        >
          Admin Login
        </a>
      </div>
    </footer>
  );
}