import { useState } from 'react';

export function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setForm({ name: form.name, email: form.email, message: form.message });
    setSubmitted(true);
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg">
      <h3 className="text-xl font-bold text-gray-800 mb-4">Contact Us</h3>
      <form id="contact-form" onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Your name</label>
          <input type="text" name="name" required className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none" placeholder="Enter your name">
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Email address</label>
          <input type="email" name="email" required className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none" placeholder="you@example.com">
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Message</label>
          <textarea name="message" rows="4" required className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none" placeholder="Write your message..."></textarea>
        </div>
        <button type="submit" className="w-full bg-blue-600 text-white font-medium py-2 rounded-lg hover:bg-blue-700 transition-colors">Send Message</button>
      </form>

      {submitted && (
        <div id="form-success" className="mt-4 p-3 bg-green-100 text-green-700 rounded-lg hidden text-center font-medium">
          Thank you! Your message has been sent.
        </div>
      )}
    </div>
  );
}
