// This file mirrors the shape of data that will eventually come from the
// backend API (Supabase-backed). Swapping mock data for real API calls later
// should not require changing any component — see src/lib/api.js.

export const toppers = [
  { id: 1, name: 'Aarav Deshmukh', examTag: 'JEE Adv. \u201925', course: 'Online Classroom Course', result: 'AIR 342', category: 'JEE', photo: null },
  { id: 2, name: 'Sanika Kulkarni', examTag: 'NEET-UG \u201925', course: 'Classroom Course', result: 'AIR 891', category: 'NEET', photo: null },
  { id: 3, name: 'Om Patil', examTag: 'MHT-CET \u201925', course: 'Integrated Course', result: '99.6 %ile', category: 'MHT-CET', photo: null },
  { id: 4, name: 'Rhea Joshi', examTag: 'CBSE 12th \u201925', course: 'Board Foundation', result: '97.2 %', category: 'BOARDS', photo: null },
  { id: 5, name: 'Kunal Shah', examTag: 'JEE Main \u201925', course: 'Classroom Course', result: 'AIR 1204', category: 'JEE', photo: null },
  { id: 6, name: 'Ishita Rao', examTag: 'NEET-UG \u201925', course: 'Online Course', result: 'AIR 455', category: 'NEET', photo: null },
];

export const facultyMembers = [
  { id: 1, name: 'Dr. Meera Kulkarni', subject: 'Physics', experience: '14 yrs', videoUrl: null, photo: null },
  { id: 2, name: 'Prof. Anand Rao', subject: 'Chemistry', experience: '11 yrs', videoUrl: null, photo: null },
  { id: 3, name: 'Dr. Sneha Iyer', subject: 'Biology', experience: '9 yrs', videoUrl: null, photo: null },
  { id: 4, name: 'Prof. Rahul Deshpande', subject: 'Mathematics', experience: '16 yrs', videoUrl: null, photo: null },
];

export const heroBanners = [
  {
    id: 1,
    heading: "India's Next Rank Holders Start Here",
    subheading: 'JEE \u00b7 NEET \u00b7 MHT-CET \u00b7 11th & 12th Boards',
    ctaLabel: 'Book a Free Demo Class',
  },
  {
    id: 2,
    heading: '2025 Results: 340+ Selections',
    subheading: 'Across JEE, NEET and MHT-CET this year',
    ctaLabel: 'See Full Results',
  },
  {
    id: 3,
    heading: 'New Batches Starting Soon',
    subheading: 'Limited seats \u2014 morning & evening batches available',
    ctaLabel: 'Enquire Now',
  },
];

export const stats = [
  { label: 'Years of Teaching', value: 18, suffix: '+' },
  { label: 'Students Mentored', value: 12000, suffix: '+' },
  { label: 'Selections in 2025', value: 340, suffix: '+' },
  { label: 'Expert Faculty', value: 22, suffix: '' },
];
