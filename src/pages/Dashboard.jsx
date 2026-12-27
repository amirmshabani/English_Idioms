// User dashboard: submit a new idiom and track its moderation status.
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { createIdiom, deleteIdiom, fetchMyIdioms, updateIdiom } from '../api/idioms';
import { categories } from '../data/idioms';

const EMPTY = { idiom: '', persian_meaning: '', example: '', category: categories[0].id };
const STATUS_LABEL = { pending: 'در انتظار تأیید', approved: 'تأییدشده', rejected: 'ردشده' };
const STATUS_CLASS = {
  pending: 'bg-accent/15 text-accent',
  approved: 'bg-success/15 text-success',
  rejected: 'bg-danger/15 text-danger',
};

export default function DashboardPage() {
  const { isLoggedIn, user } = useAuth();
  const [values, setValues] = useState(EMPTY);
  const [items, setItems] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [message, setMessage] = useState('');

  const load = async () => {
    try {
      setItems(await fetchMyIdioms());
    } catch (error) {
      setStatus('error');
      setMessage(error.message);
    }
  };

  useEffect(() => {
    if (isLoggedIn) load();
  }, [isLoggedIn]);

  if (!isLoggedIn) {
    return (
      <section className="max-w-md mx-auto px-4 py-10 text-center">
        <div className="surface-card p-6 text-ink-muted">
          برای ثبت اصطلاح جدید ابتدا وارد حساب خود شوید.
          <div className="mt-4">
            <Link to="/login" className="btn-accent px-4 py-2 text-sm">
              ورود به حساب
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const reset = () => {
    setValues(EMPTY);
    setEditingId(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const payload = {
      idiom: values.idiom.trim(),
      persian_meaning: values.persian_meaning.trim(),
      example: values.example.trim(),
      category: values.category,
    };
    if (!payload.idiom || !payload.persian_meaning || !payload.example) {
      setStatus('error');
      setMessage('لطفاً همهٔ فیلدها را پر کنید.');
      return;
    }
    setStatus('loading');
    setMessage('');
    try {
      if (editingId) await updateIdiom(editingId, payload);
      else await createIdiom(payload);
      reset();
      await load();
      setStatus('success');
      setMessage(editingId ? 'تغییرات ذخیره شد و برای بررسی دوباره ارسال شد.' : 'اصطلاح شما ثبت شد و پس از تأیید ادمین نمایش داده می‌شود.');
    } catch (error) {
      setStatus('error');
      setMessage(error.message);
    }
  };

  const startEdit = (item) => {
    setEditingId(item.id);
    setValues({
      idiom: item.idiom,
      persian_meaning: item.persian_meaning,
      example: item.example,
      category: item.category,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    try {
      await deleteIdiom(id);
      await load();
    } catch (error) {
      setStatus('error');
      setMessage(error.message);
    }
  };

  const submitting = status === 'loading';

  return (
    <section className="max-w-4xl mx-auto px-4 py-10 space-y-8">
      <h2 className="text-2xl font-bold text-ink tracking-tight">داشبورد من</h2>

      <form onSubmit={handleSubmit} noValidate className="surface-card surface-lift p-6 space-y-4">
        <h3 className="text-lg font-bold text-ink">افزودن اصطلاح جدید</h3>

        {status === 'error' && message && (
          <div role="alert" className="p-3 bg-danger/10 border border-danger/30 text-danger rounded-lg text-sm font-medium">
            {message}
          </div>
        )}
        {status === 'success' && message && (
          <div role="status" className="p-3 bg-success/10 border border-success/30 text-success rounded-lg text-sm font-medium">
            {message}
          </div>
        )}

        <div>
          <label htmlFor="idiom" className="block text-sm font-medium text-ink-muted mb-1.5">
            اصطلاح انگلیسی
          </label>
          <input id="idiom" name="idiom" dir="ltr" lang="en" value={values.idiom} onChange={handleChange} className="field !text-left" placeholder="Break the ice" />
        </div>

        <div>
          <label htmlFor="persian_meaning" className="block text-sm font-medium text-ink-muted mb-1.5">
            معنی فارسی
          </label>
          <input id="persian_meaning" name="persian_meaning" value={values.persian_meaning} onChange={handleChange} className="field" placeholder="شروع مکالمه یا ایجاد آشنایی" />
        </div>

        <div>
          <label htmlFor="example" className="block text-sm font-medium text-ink-muted mb-1.5">
            مثال
          </label>
          <input id="example" name="example" dir="ltr" lang="en" value={values.example} onChange={handleChange} className="field !text-left" placeholder="A joke can break the ice." />
        </div>

        <div>
          <label htmlFor="category" className="block text-sm font-medium text-ink-muted mb-1.5">
            دسته‌بندی
          </label>
          <select id="category" name="category" value={values.category} onChange={handleChange} className="field">
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.title}
              </option>
            ))}
          </select>
        </div>

        <div className="flex gap-3">
          <button type="submit" disabled={submitting} className="btn-accent px-6 py-2.5 text-sm disabled:opacity-70 disabled:cursor-not-allowed">
            {submitting ? 'در حال ذخیره…' : editingId ? 'ذخیرهٔ تغییرات' : 'ثبت اصطلاح'}
          </button>
          {editingId && (
            <button type="button" onClick={reset} className="btn-ghost px-6 py-2.5 text-sm">
              انصراف
            </button>
          )}
        </div>
      </form>

      <div className="surface-card p-6">
        <h3 className="text-lg font-bold text-ink mb-4">ارسال‌های من</h3>
        {items.length === 0 ? (
          <p className="text-sm text-ink-muted">هنوز اصطلاحی ثبت نکرده‌اید.</p>
        ) : (
          <ul className="space-y-3">
            {items.map((item) => (
              <li key={item.id} className="p-4 rounded-xl bg-surface-2 border border-line">
                <div className="flex items-start justify-between gap-3 flex-wrap">
                  <div className="min-w-0">
                    <p dir="ltr" lang="en" className="font-semibold text-ink text-left inline-block">
                      {item.idiom}
                    </p>
                    <p className="text-sm text-ink-muted mt-1">{item.persian_meaning}</p>
                    <p dir="ltr" lang="en" className="text-xs text-ink-dim mt-1 text-left">
                      {item.example}
                    </p>
                  </div>
                  <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${STATUS_CLASS[item.status] || ''}`}>
                    {STATUS_LABEL[item.status] || item.status}
                  </span>
                </div>
                {item.status !== 'approved' && (
                  <div className="flex gap-2 mt-3">
                    <button type="button" onClick={() => startEdit(item)} className="btn-ghost px-3 py-1 text-xs">
                      ویرایش
                    </button>
                    <button type="button" onClick={() => handleDelete(item.id)} className="btn-ghost px-3 py-1 text-xs">
                      حذف
                    </button>
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>

      <p className="text-xs text-ink-dim text-center" dir="ltr">
        {user?.email}
      </p>
    </section>
  );
}
