const COURSES = [
  {
    title: 'JEE (Main + Advanced)',
    duration: '1 / 2 year track',
    desc: 'Physics, Chemistry & Mathematics built around JEE\u2019s problem-solving pattern, with weekly mock tests.',
  },
  {
    title: 'NEET-UG',
    duration: '1 / 2 year track',
    desc: 'Biology-heavy curriculum with NCERT-first teaching and NEET-pattern test series.',
  },
  {
    title: 'MHT-CET',
    duration: '1 year track',
    desc: 'State-board aligned prep for engineering & pharmacy aspirants, in sync with school syllabus.',
  },
  {
    title: '11th & 12th Boards',
    duration: 'Foundation track',
    desc: 'Strengthens fundamentals while keeping school exam performance a priority \u2014 pairs well with any of the above.',
  },
];

export default function Courses() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-20">
      <p className="font-mono-num text-amber-dark text-sm tracking-widest uppercase mb-3">Programs</p>
      <h1 className="font-display text-3xl md:text-4xl font-800 text-navy mb-4">Our Courses</h1>
      <p className="text-navy/60 max-w-2xl mb-12">
        Every track is designed around the actual exam pattern it targets \u2014 not a generic syllabus
        walkthrough.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {COURSES.map((course) => (
          <div key={course.title} className="bg-white border border-mist rounded-2xl p-7 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-display text-xl font-700 text-navy">{course.title}</h3>
              <span className="font-mono-num text-xs text-amber-dark bg-amber/10 px-2.5 py-1 rounded-full">
                {course.duration}
              </span>
            </div>
            <p className="text-navy/60 text-sm mb-5">{course.desc}</p>
            <a href="/admissions" className="text-sm font-semibold text-navy hover:text-amber-dark">
              Enquire about this course \u2192
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
