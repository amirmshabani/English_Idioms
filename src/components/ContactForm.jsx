import { useState } from 'react';

const emptyForm = { name: '', email: '', message: '' };
const CONTACT_EMAIL = 'englishidioms.site@gmail.com';

export default function ContactForm() {
  const [form, setForm] = useState(emptyForm);
  const [sent, setSent] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // No backend: hand the message to the visitor's mail client with the
  // content pre-filled instead of pretending a server received it.
  const handleSubmit = (event) => {
    event.preventDefault();
    const subject = encodeURIComponent(`Message from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    setSent(true);
    setForm(emptyForm);
  };

  return (
    <div className="surface-card surface-lift p-6 sm:p-8">
      <h3 className="text-xl font-bold text-ink mb-5 tracking-tight">Contact Us</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-ink-muted mb-1.5">
            Your name
          </label>
          <input
            id="name"
            type="text"
            name="name"
            required
            value={form.name}
            onChange={handleChange}
            className="field"
            placeholder="Enter your name"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-ink-muted mb-1.5">
            Email address
          </label>
          <input
            id="email"
            type="email"
            name="email"
            required
            value={form.email}
            onChange={handleChange}
            className="field"
            placeholder="you@example.com"
          />
        </div>
        <div>
          <label htmlFor="message" className="block text-sm font-medium text-ink-muted mb-1.5">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows="4"
            required
            value={form.message}
            onChange={handleChange}
            className="field resize-y"
            placeholder="Write your message..."
          ></textarea>
        </div>
        <button type="submit" className="btn-accent w-full py-2.5">
          Send Message
        </button>
      </form>

      {sent && (
        <div
          role="status"
          className="mt-4 p-3 bg-success/10 border border-success/30 text-success rounded-lg text-center font-medium"
        >
          Your mail app has been opened with the message ready to send.
        </div>
      )}
    </div>
  );
}
