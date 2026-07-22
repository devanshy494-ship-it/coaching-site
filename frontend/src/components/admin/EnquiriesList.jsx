import { useEffect, useState } from 'react';
import { listEnquiries } from '../../lib/adminApi';

export default function EnquiriesList() {
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    listEnquiries()
      .then(setEnquiries)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="text-navy/50 text-sm">Loading enquiries...</p>;
  if (error) return <p className="text-red-500 text-sm">{error}</p>;

  return (
    <div className="bg-white border border-mist rounded-2xl overflow-hidden">
      <table className="w-full text-sm">
        <thead className="bg-mist text-navy/60 text-left">
          <tr>
            <th className="px-4 py-3 font-medium">Name</th>
            <th className="px-4 py-3 font-medium">Phone</th>
            <th className="px-4 py-3 font-medium">Email</th>
            <th className="px-4 py-3 font-medium">Course</th>
            <th className="px-4 py-3 font-medium">Message</th>
            <th className="px-4 py-3 font-medium">Received</th>
          </tr>
        </thead>
        <tbody>
          {enquiries.map((e) => (
            <tr key={e.id} className="border-t border-mist align-top">
              <td className="px-4 py-3 text-navy">{e.name}</td>
              <td className="px-4 py-3 text-navy/70 font-mono-num">{e.phone}</td>
              <td className="px-4 py-3 text-navy/70">{e.email || '\u2014'}</td>
              <td className="px-4 py-3 text-navy/70">{e.course}</td>
              <td className="px-4 py-3 text-navy/70 max-w-xs">{e.message || '\u2014'}</td>
              <td className="px-4 py-3 text-navy/50 text-xs">
                {new Date(e.created_at).toLocaleString('en-IN')}
              </td>
            </tr>
          ))}
          {enquiries.length === 0 && (
            <tr>
              <td colSpan={6} className="px-4 py-6 text-center text-navy/40">
                No enquiries yet.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
