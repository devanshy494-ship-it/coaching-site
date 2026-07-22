export default function Contact() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-20">
      <p className="font-mono-num text-amber-dark text-sm tracking-widest uppercase mb-3">Contact</p>
      <h1 className="font-display text-3xl md:text-4xl font-800 text-navy mb-10">Get in Touch</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="space-y-6">
          <div>
            <h3 className="font-display font-semibold text-navy mb-1">Phone</h3>
            <p className="text-navy/70 text-sm">+91 98XXX XXXXX</p>
          </div>
          <div>
            <h3 className="font-display font-semibold text-navy mb-1">Email</h3>
            <p className="text-navy/70 text-sm">admissions@jeetacademy.in</p>
          </div>
          <div>
            <h3 className="font-display font-semibold text-navy mb-1">Address</h3>
            <p className="text-navy/70 text-sm">Jeet Academy, Amravati, Maharashtra</p>
          </div>
          <div>
            <h3 className="font-display font-semibold text-navy mb-1">Office Hours</h3>
            <p className="text-navy/70 text-sm">Mon – Sat: 8:00 AM – 8:00 PM</p>
          </div>
        </div>
        <div className="bg-mist rounded-2xl h-72 flex items-center justify-center text-navy/40 text-sm">
          Map embed goes here
        </div>
      </div>
    </div>
  );
}