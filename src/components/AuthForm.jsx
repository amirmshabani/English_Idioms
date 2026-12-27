import { useState } from 'react';
import { Link } from 'react-router-dom';
import { loginUser, signupUser } from '../api/auth';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD_LENGTH = 8;
const REMEMBER_KEY = 'english-idioms:remembered-email';

const EMPTY_VALUES = {
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
  remember: false,
};

// Validate every field at once; returns a field -> message map.
function validateAll(values, mode) {
  const errors = {};
  if (mode === 'signup' && !values.name.trim()) {
    errors.name = 'نام الزامی است.';
  }
  if (!values.email.trim()) {
    errors.email = 'ایمیل الزامی است.';
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'ایمیل معتبر وارد کنید.';
  }
  if (!values.password) {
    errors.password = 'رمز عبور الزامی است.';
  } else if (values.password.length < MIN_PASSWORD_LENGTH) {
    errors.password = `رمز عبور باید حداقل ${MIN_PASSWORD_LENGTH} کاراکتر باشد.`;
  }
  if (mode === 'signup') {
    if (!values.confirmPassword) {
      errors.confirmPassword = 'لطفاً رمز عبور را دوباره وارد کنید.';
    } else if (values.confirmPassword !== values.password) {
      errors.confirmPassword = 'رمزهای عبور یکسان نیستند.';
    }
  }
  return errors;
}

// Validate one field so it can be checked on blur and while typing.
function validateField(field, values, mode) {
  return validateAll(values, mode)[field] || '';
}

// Remove a field from the error map once it becomes valid.
function withoutField(errors, field) {
  if (!(field in errors)) return errors;
  const { [field]: _cleared, ...rest } = errors;
  return rest;
}

// "Remember me" only stores the email for now; the session itself belongs to
// the API layer. TODO: move the token handling to the auth endpoint.
function persistRememberedEmail(email, remember) {
  try {
    if (remember) window.localStorage.setItem(REMEMBER_KEY, email);
    else window.localStorage.removeItem(REMEMBER_KEY);
  } catch {
    // Storage can be unavailable (private mode); remembering is optional.
  }
}

function Field({
  id,
  name,
  label,
  type = 'text',
  autoComplete,
  placeholder,
  value,
  onChange,
  onBlur,
  error,
  hint,
}) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;

  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-ink-muted mb-1.5">
        {label}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        autoComplete={autoComplete}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={[hintId, errorId].filter(Boolean).join(' ') || undefined}
        className={`field ${error ? 'field-invalid' : ''} ${type === 'email' || type === 'password' ? '!text-left' : ''}`}
      />
      {hint && (
        <p id={hintId} className="mt-1.5 text-xs text-ink-dim">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} aria-live="polite" className="mt-1.5 text-xs text-danger">
          {error}
        </p>
      )}
    </div>
  );
}

export default function AuthForm({ mode }) {
  const isSignup = mode === 'signup';
  const [values, setValues] = useState(() => {
    // Prefill the email when the visitor asked to be remembered.
    const initial = { ...EMPTY_VALUES };
    try {
      const saved = window.localStorage.getItem(REMEMBER_KEY);
      if (saved) {
        initial.email = saved;
        initial.remember = true;
      }
    } catch {
      // Ignore storage failures and start with an empty form.
    }
    return initial;
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [message, setMessage] = useState('');

  const handleChange = (event) => {
    const { name, type, checked, value } = event.target;
    const nextValue = type === 'checkbox' ? checked : value;
    const next = { ...values, [name]: nextValue };
    setValues(next);
    // Live-recheck a field that already shows an error so it clears on fix.
    if (errors[name]) {
      const message = validateField(name, next, mode);
      setErrors((prev) => (message ? { ...prev, [name]: message } : withoutField(prev, name)));
    }
  };

  const handleBlur = (event) => {
    const { name } = event.target;
    const message = validateField(name, values, mode);
    setErrors((prev) => (message ? { ...prev, [name]: message } : withoutField(prev, name)));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = validateAll(values, mode);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatus('error');
      setMessage('لطفاً فیلدهای مشخص‌شده را اصلاح کنید.');
      // Send focus to the first field that needs attention.
      const [firstField] = Object.keys(nextErrors);
      document.getElementById(`auth-${firstField}`)?.focus();
      return;
    }

    setStatus('loading');
    setMessage('');
    try {
      if (isSignup) {
        await signupUser({
          name: values.name.trim(),
          email: values.email.trim(),
          password: values.password,
        });
        persistRememberedEmail(values.email.trim(), values.remember);
        setStatus('success');
        setMessage('حساب شما ساخته شد. اکنون می‌توانید وارد شوید.');
      } else {
        await loginUser({ email: values.email.trim(), password: values.password });
        persistRememberedEmail(values.email.trim(), values.remember);
        setStatus('success');
        setMessage('با موفقیت وارد شدید.');
      }
    } catch (error) {
      setStatus('error');
      setMessage(error?.message || 'خطایی رخ داد. لطفاً دوباره تلاش کنید.');
    }
  };

  const submitting = status === 'loading';

  return (
    <div className="surface-card surface-lift p-6 sm:p-8 w-full max-w-md mx-auto">
      <h2 className="text-2xl font-bold text-ink tracking-tight">
        {isSignup ? 'ساخت حساب کاربری' : 'خوش آمدید'}
      </h2>
      <p className="text-sm text-ink-muted mt-2 mb-6">
        {isSignup
          ? 'برای ذخیرهٔ پیشرفت و ثبت اصطلاحات جدید ثبت‌نام کنید.'
          : 'برای ادامه وارد حساب خود شوید.'}
      </p>

      {status === 'error' && message && (
        <div
          role="alert"
          className="mb-4 p-3 bg-danger/10 border border-danger/30 text-danger rounded-lg text-sm font-medium"
        >
          {message}
        </div>
      )}
      {status === 'success' && message && (
        <div
          role="status"
          className="mb-4 p-3 bg-success/10 border border-success/30 text-success rounded-lg text-sm font-medium"
        >
          {message}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate aria-busy={submitting} className="space-y-4">
        {isSignup && (
          <Field
            id="auth-name"
            name="name"
            label="نام کامل"
            autoComplete="name"
            placeholder="نام شما"
            value={values.name}
            onChange={handleChange}
            onBlur={handleBlur}
            error={errors.name}
          />
        )}

        <Field
          id="auth-email"
          name="email"
          label="ایمیل"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={values.email}
          onChange={handleChange}
          onBlur={handleBlur}
          error={errors.email}
        />

        <Field
          id="auth-password"
          name="password"
          label="رمز عبور"
          type="password"
          autoComplete={isSignup ? 'new-password' : 'current-password'}
          placeholder="••••••••"
          value={values.password}
          onChange={handleChange}
          onBlur={handleBlur}
          error={errors.password}
          hint={`حداقل ${MIN_PASSWORD_LENGTH} کاراکتر.`}
        />

        {isSignup && (
          <Field
            id="auth-confirmPassword"
            name="confirmPassword"
            label="تکرار رمز عبور"
            type="password"
            autoComplete="new-password"
            placeholder="••••••••"
            value={values.confirmPassword}
            onChange={handleChange}
            onBlur={handleBlur}
            error={errors.confirmPassword}
            hint="باید با رمز عبور یکسان باشد."
          />
        )}

        {!isSignup && (
          <div className="flex items-center gap-2">
            <input
              id="auth-remember"
              name="remember"
              type="checkbox"
              checked={values.remember}
              onChange={handleChange}
              className="h-4 w-4 rounded border-line-strong bg-surface-2 accent-accent focus:ring-2 focus:ring-accent/40 focus:outline-none"
            />
            <label htmlFor="auth-remember" className="text-sm text-ink-muted select-none">
              مرا به خاطر بسپار
            </label>
          </div>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="btn-accent w-full py-2.5 justify-center disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:shadow-none"
        >
          {submitting && (
            <span
              aria-hidden="true"
              className="w-4 h-4 rounded-full border-2 border-accent-ink/40 border-t-accent-ink animate-spin"
            ></span>
          )}
          {submitting
            ? isSignup
              ? 'در حال ساخت حساب…'
              : 'در حال ورود…'
            : isSignup
              ? 'ثبت‌نام'
              : 'ورود'}
        </button>
      </form>

      <p className="mt-6 text-sm text-ink-muted text-center">
        {isSignup ? (
          <>
            قبلاً حساب دارید؟{' '}
            <Link to="/login" className="text-accent hover:text-accent-strong transition-colors">
              وارد شوید
            </Link>
          </>
        ) : (
          <>
            حساب ندارید؟{' '}
            <Link to="/signup" className="text-accent hover:text-accent-strong transition-colors">
              ثبت‌نام کنید
            </Link>
          </>
        )}
      </p>
    </div>
  );
}
