import EnquiryForm from '../components/EnquiryForm';

export default function Admissions() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-20">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div>
          <p className="font-mono-num text-amber-dark text-sm tracking-widest uppercase mb-3">Admissions</p>
          <h1 className="font-display text-3xl md:text-4xl font-800 text-navy mb-6">
            Start With a Free Demo Class
          </h1>
          <p className="text-navy/70 leading-relaxed mb-6">
            Fill out the form and our academic counsellor will call you within 24 hours to discuss
            batch timings, fees, and the right course for your goals.
          </p>
          <ul className="space-y-3 text-sm text-navy/70">
            <li>\u2713 Morning & evening batches available</li>
            <li>\u2713 Small batch sizes for individual attention</li>
            <li>\u2713 Free first demo class before you commit</li>
          </ul>
        </div>
        <EnquiryForm />
      </div>
    </div>
  );
}
