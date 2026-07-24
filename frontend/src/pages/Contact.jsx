function InstagramIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function Contact() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-20">
      <p className="font-mono-num text-amber-dark text-sm tracking-widest uppercase mb-3">Contact</p>
      <h1 className="font-display text-3xl md:text-4xl font-800 text-navy mb-10">Get in Touch</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="space-y-6">
          <div>
            <h3 className="font-display font-semibold text-navy mb-1">Phone</h3>
            <p className="text-navy/70 text-sm">
              <a href="tel:+919168381781" className="hover:text-amber-dark">+91 91683 81781</a>
              {' \u00b7 '}
              <a href="tel:+919766137265" className="hover:text-amber-dark">+91 97661 37265</a>
            </p>
          </div>
          <div>
            <h3 className="font-display font-semibold text-navy mb-1">Email</h3>
            <p className="text-navy/70 text-sm">admissions@jeetacademy.in</p>
          </div>
          <div>
            <h3 className="font-display font-semibold text-navy mb-1">Address</h3>
            <p className="text-navy/70 text-sm">Arvi Naka, Nalwadi Road, Wardha</p>
          </div>
          <div>
            <h3 className="font-display font-semibold text-navy mb-1">Office Hours</h3>
            <p className="text-navy/70 text-sm">Mon \u2013 Sat: 8:00 AM \u2013 8:00 PM</p>
          </div>
          <div>
            <h3 className="font-display font-semibold text-navy mb-1">Follow Us</h3>
            <a
              href="https://instagram.com/jeet_academy_wardha"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-navy/70 hover:text-amber-dark text-sm"
            >
              <InstagramIcon className="w-4 h-4" />
              @jeet_academy_wardha
            </a>
          </div>
        </div>
        <div className="bg-mist rounded-2xl h-72 flex items-center justify-center text-navy/40 text-sm">
          Map embed goes here
        </div>
      </div>
    </div>
  );
}