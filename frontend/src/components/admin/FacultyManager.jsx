import { useEffect, useState } from 'react';
import { listFaculty, createFaculty, updateFaculty, deleteFaculty } from '../../lib/adminApi';
import ConfirmDeleteButton from './ConfirmDeleteButton';

const EMPTY_FORM = { name: '', subject: '', experience: '' };

export default function FacultyManager() {
  const [faculty, setFaculty] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [form, setForm] = useState(EMPTY_FORM);
  const [photoFile, setPhotoFile] = useState(null);
  const [videoFile, setVideoFile] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const data = await listFaculty();
      setFaculty(data);
      setError('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const resetForm = () => {
    setForm(EMPTY_FORM);
    setPhotoFile(null);
    setVideoFile(null);
    setEditingId(null);
  };

  const startEdit = (f) => {
    setEditingId(f.id);
    setForm({ name: f.name || '', subject: f.subject || '', experience: f.experience || '' });
    setPhotoFile(null);
    setVideoFile(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.subject) {
      setError('Name and subject are required.');
      return;
    }
    setSaving(true);
    setError('');
    try {
      const formData = new FormData();
      Object.entries(form).forEach(([key, value]) => formData.append(key, value));
      if (photoFile) formData.append('photo', photoFile);
      if (videoFile) formData.append('video', videoFile);

      if (editingId) {
        await updateFaculty(editingId, formData);
      } else {
        await createFaculty(formData);
      }
      resetForm();
      await load();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteFaculty(id);
      await load();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit} className="bg-white border border-mist rounded-2xl p-6 mb-8 space-y-4">
        <h3 className="font-display font-semibold text-navy">
          {editingId ? 'Edit Faculty' : 'Add New Faculty'}
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-navy/70 mb-1">Name</label>
            <input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full border border-mist rounded-lg px-3 py-2 text-sm focus:border-navy outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-navy/70 mb-1">Subject</label>
            <input
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
              className="w-full border border-mist rounded-lg px-3 py-2 text-sm focus:border-navy outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-navy/70 mb-1">Experience (e.g. "14 yrs")</label>
            <input
              value={form.experience}
              onChange={(e) => setForm({ ...form, experience: e.target.value })}
              className="w-full border border-mist rounded-lg px-3 py-2 text-sm focus:border-navy outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-navy/70 mb-1">
              Photo {editingId && '(leave empty to keep current)'}
            </label>
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={(e) => setPhotoFile(e.target.files[0] || null)}
              className="w-full text-sm"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-xs font-medium text-navy/70 mb-1">
              Intro Video (mp4/webm, max 50MB) {editingId && '(leave empty to keep current)'}
            </label>
            <input
              type="file"
              accept="video/mp4,video/webm"
              onChange={(e) => setVideoFile(e.target.files[0] || null)}
              className="w-full text-sm"
            />
          </div>
        </div>

        {error && <p className="text-red-500 text-sm">{error}</p>}

        <div className="flex gap-3">
          <button
            type="submit"
            disabled={saving}
            className="bg-amber hover:bg-amber-dark disabled:opacity-60 text-navy-dark font-semibold px-5 py-2 rounded-lg text-sm transition-colors"
          >
            {saving ? 'Saving...' : editingId ? 'Save Changes' : 'Add Faculty'}
          </button>
          {editingId && (
            <button type="button" onClick={resetForm} className="text-sm text-navy/60 hover:text-navy">
              Cancel edit
            </button>
          )}
        </div>
      </form>

      {loading ? (
        <p className="text-navy/50 text-sm">Loading faculty...</p>
      ) : (
        <div className="bg-white border border-mist rounded-2xl overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-mist text-navy/60 text-left">
              <tr>
                <th className="px-4 py-3 font-medium">Name</th>
                <th className="px-4 py-3 font-medium">Subject</th>
                <th className="px-4 py-3 font-medium">Experience</th>
                <th className="px-4 py-3 font-medium">Video</th>
                <th className="px-4 py-3 font-medium"></th>
              </tr>
            </thead>
            <tbody>
              {faculty.map((f) => (
                <tr key={f.id} className="border-t border-mist">
                  <td className="px-4 py-3 text-navy">{f.name}</td>
                  <td className="px-4 py-3 text-navy/70">{f.subject}</td>
                  <td className="px-4 py-3 text-navy/70">{f.experience}</td>
                  <td className="px-4 py-3 text-navy/50">{f.video_url ? 'Uploaded' : '\u2014'}</td>
                  <td className="px-4 py-3 text-right space-x-3">
                    <button onClick={() => startEdit(f)} className="text-xs text-navy hover:underline">
                      Edit
                    </button>
                    <ConfirmDeleteButton onConfirm={() => handleDelete(f.id)} />
                  </td>
                </tr>
              ))}
              {faculty.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-6 text-center text-navy/40">
                    No faculty added yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
