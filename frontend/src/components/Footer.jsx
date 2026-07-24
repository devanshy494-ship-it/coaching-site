import { Link } from 'react-router-dom';

function InstagramIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="bg-navy-dark text-white/70">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <div className="bg-white rounded-lg inline-block p-2 mb-3">
            <img src="/logo.jpg" alt="JEET Engg. & Medical Academy" className="h-12 w-auto object-contain" />
          </div>
          <p className="text-sm">
            Coaching for JEE, NEET, MHT-CET and 11th/12th boards \u2014 built on results, not promises.
          </p>
          <a
            href="https://instagram.com/jeet_academy_wardha"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-4 text-white/70 hover:text-amber text-sm"
          >
            <InstagramIcon className="w-4 h-4" />
            @jeet_academy_wardha
          </a>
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
            <li><a href="tel:+919168381781" className="hover:text-amber">+91 91683 81781</a></li>
            <li><a href="tel:+919766137265" className="hover:text-amber">+91 97661 37265</a></li>
            <li>admissions@jeetacademy.in</li>
            <li>Arvi Naka, Nalwadi Road, Wardha</li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-medium mb-3 text-sm">Office Hours</h4>
          <p className="text-sm">Mon \u2013 Sat: 8:00 AM \u2013 8:00 PM</p>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs flex flex-col items-center gap-2">
        <span>\u00a9 {new Date().getFullYear()} JEET Engg. & Medical Academy. All rights reserved.</span>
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