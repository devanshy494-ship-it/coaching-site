import { useEffect, useState } from 'react';
import { listBanners, createBanner, updateBanner, deleteBanner } from '../../lib/adminApi';
import ConfirmDeleteButton from './ConfirmDeleteButton';

const EMPTY_FORM = { heading: '', subheading: '', ctaLabel: '', sortOrder: 0 };

export default function BannersManager() {
  const [banners, setBanners] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const data = await listBanners();
      setBanners(data);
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
    setEditingId(null);
  };

  const startEdit = (b) => {
    setEditingId(b.id);
    setForm({
      heading: b.heading || '',
      subheading: b.subheading || '',
      ctaLabel: b.cta_label || '',
      sortOrder: b.sort_order || 0,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.heading) {
      setError('Heading is required.');
      return;
    }
    setSaving(true);
    setError('');
    try {
      if (editingId) {
        await updateBanner(editingId, form);
      } else {
        await createBanner(form);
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
      await deleteBanner(id);
      await load();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit} className="bg-white border border-mist rounded-2xl p-6 mb-8 space-y-4">
        <h3 className="font-display font-semibold text-navy">
          {editingId ? 'Edit Banner' : 'Add New Banner'}
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <label className="block text-xs font-medium text-navy/70 mb-1">Heading</label>
            <input
              value={form.heading}
              onChange={(e) => setForm({ ...form, heading: e.target.value })}
              className="w-full border border-mist rounded-lg px-3 py-2 text-sm focus:border-navy outline-none"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-xs font-medium text-navy/70 mb-1">Subheading</label>
            <input
              value={form.subheading}
              onChange={(e) => setForm({ ...form, subheading: e.target.value })}
              className="w-full border border-mist rounded-lg px-3 py-2 text-sm focus:border-navy outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-navy/70 mb-1">Button Label</label>
            <input
              value={form.ctaLabel}
              onChange={(e) => setForm({ ...form, ctaLabel: e.target.value })}
              className="w-full border border-mist rounded-lg px-3 py-2 text-sm focus:border-navy outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-navy/70 mb-1">Sort Order (lower = first)</label>
            <input
              type="number"
              value={form.sortOrder}
              onChange={(e) => setForm({ ...form, sortOrder: Number(e.target.value) })}
              className="w-full border border-mist rounded-lg px-3 py-2 text-sm focus:border-navy outline-none"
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
            {saving ? 'Saving...' : editingId ? 'Save Changes' : 'Add Banner'}
          </button>
          {editingId && (
            <button type="button" onClick={resetForm} className="text-sm text-navy/60 hover:text-navy">
              Cancel edit
            </button>
          )}
        </div>
      </form>

      {loading ? (
        <p className="text-navy/50 text-sm">Loading banners...</p>
      ) : (
        <div className="bg-white border border-mist rounded-2xl overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-mist text-navy/60 text-left">
              <tr>
                <th className="px-4 py-3 font-medium">Heading</th>
                <th className="px-4 py-3 font-medium">Subheading</th>
                <th className="px-4 py-3 font-medium">Order</th>
                <th className="px-4 py-3 font-medium"></th>
              </tr>
            </thead>
            <tbody>
              {banners.map((b) => (
                <tr key={b.id} className="border-t border-mist">
                  <td className="px-4 py-3 text-navy">{b.heading}</td>
                  <td className="px-4 py-3 text-navy/70">{b.subheading}</td>
                  <td className="px-4 py-3 text-navy/50 font-mono-num">{b.sort_order}</td>
                  <td className="px-4 py-3 text-right space-x-3">
                    <button onClick={() => startEdit(b)} className="text-xs text-navy hover:underline">
                      Edit
                    </button>
                    <ConfirmDeleteButton onConfirm={() => handleDelete(b.id)} />
                  </td>
                </tr>
              ))}
              {banners.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-4 py-6 text-center text-navy/40">
                    No banners added yet.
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
