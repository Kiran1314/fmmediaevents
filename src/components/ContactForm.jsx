'use client';

import { useState } from 'react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    website: '',
    message: '',
  });
  const [status, setStatus] = useState({ loading: false, text: '', error: false });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, text: '', error: false });

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to send message');

      setStatus({
        loading: false,
        text: data.message || 'Your message has been sent successfully.',
        error: false,
      });
      setFormData({ name: '', email: '', website: '', message: '' });
    } catch (err) {
      setStatus({
        loading: false,
        text: err.message || 'Unable to submit form right now.',
        error: true,
      });
    }
  };

  return (
    <div className="contact__form">
      <h3>Tell us about your project</h3>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Name"
          aria-label="Your Name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          aria-label="Your Email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          required
        />
        <input
          type="text"
          name="website"
          placeholder="Company or project website (optional)"
          aria-label="Company or project website (optional)"
          value={formData.website}
          onChange={(e) => setFormData({ ...formData, website: e.target.value })}
        />
        <textarea
          name="message"
          placeholder="What would you like to film? Include the location, date, and intended use."
          aria-label="Project details, including filming location, date, and intended use"
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          required
        />
        <button type="submit" className="site-btn" disabled={status.loading}>
          {status.loading ? 'Sending...' : 'Send Message'}
        </button>
        {status.text && (
          <p
            className="vg-form-status"
            style={{ color: status.error ? '#ff6b6b' : '#00bfe7' }}
            role="status"
          >
            {status.text}
          </p>
        )}
      </form>
    </div>
  );
}
