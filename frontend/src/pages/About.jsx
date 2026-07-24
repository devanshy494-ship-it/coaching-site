export default function About() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-20">
      <p className="font-mono-num text-amber-dark text-sm tracking-widest uppercase mb-3">About Us</p>
      <h1 className="font-display text-3xl md:text-4xl font-800 text-navy mb-6">
        Built on Results, Not Promises
      </h1>
      <p className="text-navy/70 leading-relaxed mb-6">
        JEET Engg. & Medical Academy has spent over 18 years preparing students for JEE, NEET, MHT-CET and the
        11th/12th board exams. What started as a single classroom has grown into a full-time
        institution, but the focus hasn't changed: rigorous teaching, small batch sizes, and
        faculty who are actually invested in each student's progress.
      </p>
      <p className="text-navy/70 leading-relaxed mb-6">
        We don't believe in one-size-fits-all coaching. Our foundation batches build fundamentals
        early, our board-exam track keeps school performance strong, and our JEE/NEET/MHT-CET
        tracks are built around the specific exam pattern each student is targeting.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
        <div className="bg-mist rounded-2xl p-6">
          <h3 className="font-display font-semibold text-navy mb-2">Our Mission</h3>
          <p className="text-sm text-navy/60">
            To make top-tier exam preparation genuinely understandable, not just fast-paced.
          </p>
        </div>
        <div className="bg-mist rounded-2xl p-6">
          <h3 className="font-display font-semibold text-navy mb-2">Our Approach</h3>
          <p className="text-sm text-navy/60">
            Concept-first teaching, regular testing, and one-on-one doubt-solving sessions.
          </p>
        </div>
        <div className="bg-mist rounded-2xl p-6">
          <h3 className="font-display font-semibold text-navy mb-2">Our Faculty</h3>
          <p className="text-sm text-navy/60">
            Subject experts with years of classroom experience, not just exam-crackers themselves.
          </p>
        </div>
      </div>
    </div>
  );
}