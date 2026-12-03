'use client';

import { useState, type FormEvent } from 'react';

// A small Google Apps Script in the owner's own Google account; it emails the message straight to the inbox.
const ENDPOINT =
  'https://script.google.com/macros/s/AKfycbzy9apG8lUoBr5yMDQxiZWivbJu2w7L69ISmzk-sHdYLXlzRwwweZlClxsmKnuJgXGaZg/exec';
const EMAIL = 'a.marufhossain619@gmail.com';

type Status = 'idle' | 'sending' | 'sent' | 'error';

/**
 * Sends the message in the background and answers on this page, so the visitor never leaves the
 * site. The message goes to the owner's own mailer (no form service in between).
 */
export default function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === 'sending') return;

    const form = event.currentTarget;
    const data = new FormData(form);
    // Hidden trap field: real visitors never fill it in, many bots do.
    if (data.get('_gotcha')) return;

    setStatus('sending');
    try {
      // No custom headers on purpose: a plain form post needs no cross-origin pre-check.
      const response = await fetch(ENDPOINT, { method: 'POST', body: data });
      const result = (await response.json()) as { ok?: boolean };
      if (!response.ok || !result.ok) throw new Error('The mailer did not accept the message');
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  }

  if (status === 'sent') {
    return (
      <div className="contact-sent" role="status">
        <p className="contact-sent-title">Message sent.</p>
        <p className="contact-sent-text">Thank you. I will reply to the email address you gave.</p>
        <button type="button" className="contact-again" onClick={() => setStatus('idle')}>
          Send another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="contact-form-min" aria-busy={status === 'sending'}>
      <input type="text" name="name" placeholder="Name" aria-label="Your name" autoComplete="name" required />
      <input type="email" name="email" placeholder="Email" aria-label="Your email" autoComplete="email" required />
      <textarea className="full" name="message" placeholder="Message" aria-label="Your message" rows={3} required />
      <input type="text" name="_gotcha" className="contact-trap" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      <div className="full contact-form-footer">
        <button type="submit" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending...' : <>Send &rarr;</>}
        </button>
        <p className="contact-form-error" role="alert" hidden={status !== 'error'}>
          Could not send that just now. Please email me at{' '}
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
        </p>
      </div>
    </form>
  );
}
