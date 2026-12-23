import { useState } from 'react';
import { cvData } from '../data/cvData.js';
import hyphenate from '../utils/hyphenate.js';
import Icon from './Icon.jsx';

const { contactForm } = cvData;

const fieldClass =
  'mt-2 block w-full rounded-lg border border-brand/70 bg-transparent px-4 py-3 text-brand transition-colors duration-300 hover:border-brand focus:border-brand focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-brand';

function Field({ label, as: Control = 'input', ...props }) {
  return (
    <label className="block font-medium">
      {label}
      <Control required className={fieldClass} {...props} />
    </label>
  );
}

/**
 * Tanpa backend: form membuka aplikasi email pengunjung dengan pesan terisi.
 * Untuk mengirim langsung, ganti isi handleSubmit dengan layanan seperti
 * Formspree atau EmailJS.
 */
export default function ContactForm() {
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    const { name, email, message } = Object.fromEntries(
      new FormData(event.currentTarget),
    );
    const subject = encodeURIComponent(`${contactForm.subject}: ${name}`);
    const body = encodeURIComponent(`${message}\n\n${name}\n${email}`);
    window.location.href = `mailto:${contactForm.recipient}?subject=${subject}&body=${body}`;
    setIsSent(true);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label={contactForm.nameLabel} name="name" autoComplete="name" />
        <Field
          label={contactForm.emailLabel}
          name="email"
          type="email"
          autoComplete="email"
        />
      </div>
      <Field label={contactForm.messageLabel} name="message" as="textarea" rows={5} />
      <button
        type="submit"
        className="inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-lg bg-brand px-6 font-medium text-white transition-colors duration-300 hover:bg-brand/85 focus-visible:outline-brand sm:w-auto"
      >
        <Icon name="send" />
        {contactForm.submitLabel}
      </button>
      <p role="status" className={isSent ? 'prose-text' : 'sr-only'}>
        {isSent && (
          <>
            {hyphenate(contactForm.sentMessage)}{' '}
            <strong className="font-semibold">{contactForm.recipient}</strong>.
          </>
        )}
      </p>
    </form>
  );
}
