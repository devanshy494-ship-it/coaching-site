import { useState } from 'react';
import { submitEnquiry } from '../lib/api';

const COURSES = ['JEE', 'NEET', 'MHT-CET', '11th/12th Boards'];

export default function EnquiryForm() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', course: COURSES[0], message: '' });
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    if (!/^[0-9]{10}$/.test(form.phone.trim())) errs.phone = 'Enter a valid 10-digit phone number';
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Enter a valid email';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setStatus('submitting');
    try {
      await submitEnquiry(form);
      setStatus('success');
      setForm({ name: '', phone: '', email: '', course: COURSES[0], message: '' });
    } catch {
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div className="bg-green/10 border border-green/30 rounded-2xl p-8 text-center">
        <h3 className="font-display text-xl font-semibold text-navy mb-2">Enquiry received</h3>
        <p className="text-navy/70 text-sm">
          Our admissions team will call you within 24 hours. You can also reach us directly if it's urgent.
        </p>
        <button
          onClick={() => setStatus('idle')}
          className="mt-4 text-sm font-medium text-amber-dark underline"
        >
          Submit another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-mist p-8 space-y-5">
      <div>
        <label className="block text-sm font-medium text-navy mb-1.5" htmlFor="name">
          Full name
        </label>
        <input
          id="name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="w-full border border-mist rounded-lg px-4 py-2.5 text-sm focus:border-navy outline-none"
        />
        {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-navy mb-1.5" htmlFor="phone">
          Phone number
        </label>
        <input
          id="phone"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          className="w-full border border-mist rounded-lg px-4 py-2.5 text-sm focus:border-navy outline-none"
          placeholder="10-digit mobile number"
        />
        {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-navy mb-1.5" htmlFor="email">
          Email (optional)
        </label>
        <input
          id="email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="w-full border border-mist rounded-lg px-4 py-2.5 text-sm focus:border-navy outline-none"
        />
        {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-navy mb-1.5" htmlFor="course">
          Interested in
        </label>
        <select
          id="course"
          value={form.course}
          onChange={(e) => setForm({ ...form, course: e.target.value })}
          className="w-full border border-mist rounded-lg px-4 py-2.5 text-sm focus:border-navy outline-none"
        >
          {COURSES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-navy mb-1.5" htmlFor="message">
          Message (optional)
        </label>
        <textarea
          id="message"
          rows={3}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="w-full border border-mist rounded-lg px-4 py-2.5 text-sm focus:border-navy outline-none"
        />
      </div>

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="w-full bg-amber hover:bg-amber-dark disabled:opacity-60 text-navy-dark font-semibold py-3 rounded-full transition-colors"
      >
        {status === 'submitting' ? 'Submitting...' : 'Submit Enquiry'}
      </button>
      {status === 'error' && (
        <p className="text-red-500 text-sm">Something went wrong. Please try again.</p>
      )}
    </form>
  );
}
