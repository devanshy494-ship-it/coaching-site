import { useEffect, useState } from 'react';
import { listToppers, createTopper, updateTopper, deleteTopper } from '../../lib/adminApi';
import ConfirmDeleteButton from './ConfirmDeleteButton';

const CATEGORIES = ['JEE', 'NEET', 'MHT-CET', 'BOARDS'];
const EMPTY_FORM = { name: '', examTag: '', course: '', result: '', category: 'JEE' };

export default function ToppersManager() {
  const [toppers, setToppers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [form, setForm] = useState(EMPTY_FORM);
  const [photoFile, setPhotoFile] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const data = await listToppers();
      setToppers(data);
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
    setEditingId(null);
  };

  const startEdit = (topper) => {
    setEditingId(topper.id);
    setForm({
      name: topper.name || '',
      examTag: topper.exam_tag || '',
      course: topper.course || '',
      result: topper.result || '',
      category: topper.category || 'JEE',
    });
    setPhotoFile(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.examTag || !form.result) {
      setError('Name, exam tag, and result are required.');
      return;
    }
    setSaving(true);
    setError('');
    try {
      const formData = new FormData();
      Object.entries(form).forEach(([key, value]) => formData.append(key, value));
      if (photoFile) formData.append('photo', photoFile);

      if (editingId) {
        await updateTopper(editingId, formData);
      } else {
        await createTopper(formData);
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
      await deleteTopper(id);
      await load();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit} className="bg-white border border-mist rounded-2xl p-6 mb-8 space-y-4">
        <h3 className="font-display font-semibold text-navy">
          {editingId ? 'Edit Topper' : 'Add New Topper'}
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
            <label className="block text-xs font-medium text-navy/70 mb-1">Exam Tag (e.g. "JEE Adv. '25")</label>
            <input
              value={form.examTag}
              onChange={(e) => setForm({ ...form, examTag: e.target.value })}
              className="w-full border border-mist rounded-lg px-3 py-2 text-sm focus:border-navy outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-navy/70 mb-1">Course</label>
            <input
              value={form.course}
              onChange={(e) => setForm({ ...form, course: e.target.value })}
              className="w-full border border-mist rounded-lg px-3 py-2 text-sm focus:border-navy outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-navy/70 mb-1">Result (e.g. "AIR 342")</label>
            <input
              value={form.result}
              onChange={(e) => setForm({ ...form, result: e.target.value })}
              className="w-full border border-mist rounded-lg px-3 py-2 text-sm focus:border-navy outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-navy/70 mb-1">Category</label>
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="w-full border border-mist rounded-lg px-3 py-2 text-sm focus:border-navy outline-none"
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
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
        </div>

        {error && <p className="text-red-500 text-sm">{error}</p>}

        <div className="flex gap-3">
          <button
            type="submit"
            disabled={saving}
            className="bg-amber hover:bg-amber-dark disabled:opacity-60 text-navy-dark font-semibold px-5 py-2 rounded-lg text-sm transition-colors"
          >
            {saving ? 'Saving...' : editingId ? 'Save Changes' : 'Add Topper'}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="text-sm text-navy/60 hover:text-navy"
            >
              Cancel edit
            </button>
          )}
        </div>
      </form>

      {loading ? (
        <p className="text-navy/50 text-sm">Loading toppers...</p>
      ) : (
        <div className="bg-white border border-mist rounded-2xl overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-mist text-navy/60 text-left">
              <tr>
                <th className="px-4 py-3 font-medium">Name</th>
                <th className="px-4 py-3 font-medium">Exam</th>
                <th className="px-4 py-3 font-medium">Category</th>
                <th className="px-4 py-3 font-medium">Result</th>
                <th className="px-4 py-3 font-medium"></th>
              </tr>
            </thead>
            <tbody>
              {toppers.map((t) => (
                <tr key={t.id} className="border-t border-mist">
                  <td className="px-4 py-3 text-navy">{t.name}</td>
                  <td className="px-4 py-3 text-navy/70">{t.exam_tag}</td>
                  <td className="px-4 py-3 text-navy/70">{t.category}</td>
                  <td className="px-4 py-3 font-mono-num text-amber-dark">{t.result}</td>
                  <td className="px-4 py-3 text-right space-x-3">
                    <button
                      onClick={() => startEdit(t)}
                      className="text-xs text-navy hover:underline"
                    >
                      Edit
                    </button>
                    <ConfirmDeleteButton onConfirm={() => handleDelete(t.id)} />
                  </td>
                </tr>
              ))}
              {toppers.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-6 text-center text-navy/40">
                    No toppers added yet.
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
