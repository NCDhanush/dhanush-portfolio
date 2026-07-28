import { useState } from 'react';
import profile from '../data/profile.json';
import { openExternalLink } from '../utils/openExternalLink';
import { OpenLinkDialog } from '../components/shared/OpenLinkDialog';

const TO_ADDRESS = `${profile.name} <${profile.email}>`;

function LinkedInToolbarIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden>
      <rect width="22" height="22" rx="3" fill="#0a66c2" />
      <path
        fill="#fff"
        d="M5.2 8.6h2.5v8.4H5.2V8.6zm1.25-4a1.45 1.45 0 1 1 0 2.9 1.45 1.45 0 0 1 0-2.9zM9.4 8.6h2.4v1.15h.03c.34-.64 1.16-1.32 2.39-1.32 2.56 0 3.03 1.68 3.03 3.87v4.74H14.4v-4.2c0-1-.02-2.28-1.39-2.28-1.39 0-1.6 1.09-1.6 2.21v4.27H9.4V8.6z"
      />
    </svg>
  );
}

export function ContactApp() {
  const [form, setForm] = useState({ from: '', subject: '', message: '' });
  const [status, setStatus] = useState('Ready');
  const [showLinkedInDialog, setShowLinkedInDialog] = useState(false);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setStatus('Sending...');

    const subject = encodeURIComponent(form.subject || 'Portfolio contact');
    const body = encodeURIComponent(
      `From: ${form.from}\n\n${form.message}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setStatus('Message prepared — opening your email client...');
  };

  return (
    <div className="contact-compose">
      <div className="contact-menubar">
        <span>File</span>
        <span>Edit</span>
        <span>View</span>
        <span>Tools</span>
        <span>Help</span>
      </div>

      <div className="contact-toolbar">
        <button type="submit" form="contact-form" className="contact-toolbar-btn contact-send-btn">
          <span className="contact-send-icon" aria-hidden>
            ✉
          </span>
          Send Message
        </button>
        <div className="contact-toolbar-sep" />
        <button type="button" className="contact-toolbar-btn contact-toolbar-icon" disabled aria-label="Cut">
          ✂
        </button>
        <button type="button" className="contact-toolbar-btn contact-toolbar-icon" disabled aria-label="Copy">
          ⧉
        </button>
        <button type="button" className="contact-toolbar-btn contact-toolbar-icon" disabled aria-label="Paste">
          📋
        </button>
        <div className="contact-toolbar-sep" />
        <button
          type="button"
          className="contact-toolbar-btn contact-linkedin-btn"
          aria-label="Open LinkedIn profile"
          title="Open LinkedIn profile"
          onClick={() => setShowLinkedInDialog(true)}
        >
          <LinkedInToolbarIcon />
        </button>
      </div>

      <OpenLinkDialog
        open={showLinkedInDialog}
        linkLabel={`${profile.brand}'s LinkedIn`}
        url={profile.linkedin}
        onCancel={() => setShowLinkedInDialog(false)}
        onConfirm={() => openExternalLink(profile.linkedin)}
      />

      <form id="contact-form" className="contact-form" onSubmit={handleSubmit}>
        <div className="contact-field-row">
          <label className="contact-field-label" htmlFor="contact-to">
            To:
          </label>
          <input
            id="contact-to"
            type="text"
            className="contact-field-input contact-field-readonly"
            value={TO_ADDRESS}
            readOnly
            tabIndex={-1}
          />
        </div>
        <div className="contact-field-row">
          <label className="contact-field-label" htmlFor="contact-from">
            From:
          </label>
          <input
            id="contact-from"
            type="email"
            className="contact-field-input"
            value={form.from}
            onChange={(event) => setForm({ ...form, from: event.target.value })}
            placeholder="Your email address"
            required
          />
        </div>
        <div className="contact-field-row">
          <label className="contact-field-label" htmlFor="contact-subject">
            Subject:
          </label>
          <input
            id="contact-subject"
            type="text"
            className="contact-field-input"
            value={form.subject}
            onChange={(event) => setForm({ ...form, subject: event.target.value })}
            placeholder="Subject of your message"
          />
        </div>
        <textarea
          id="contact-message"
          className="contact-message"
          value={form.message}
          onChange={(event) => setForm({ ...form, message: event.target.value })}
          placeholder="Write your message here"
          required
        />
      </form>

      <div className="contact-statusbar">{status}</div>
    </div>
  );
}
