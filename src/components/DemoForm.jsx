import { useState } from 'react';
import { LINKS } from '../config.js';
import { EMPTY_FORM, sendDemoRequest, validate } from '../lib/demoForm.js';
import { Button, Icon } from './ui.jsx';

const FIELDS = [
  { name: 'shop', label: 'Shop or business name', type: 'text', autoComplete: 'organization' },
  { name: 'person', label: 'Contact person', type: 'text', autoComplete: 'name' },
  { name: 'phone', label: 'Phone', type: 'tel', autoComplete: 'tel', hint: 'Give a phone number, an email address or both.' },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
  { name: 'area', label: 'City or college area (optional)', type: 'text', autoComplete: 'address-level2', wide: true },
];

const SEND_LABEL = { idle: 'Request a demo', sending: 'Sending', failed: 'Send again' };

export default function DemoForm() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle, sending, failed or sent

  const update = (e) => {
    const { name, value } = e.target;
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  };

  const submit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;

    const found = validate(form);
    setErrors(found);
    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      setStatus('idle');
      document.getElementById(`demo-${firstInvalid}`)?.focus();
      return;
    }

    setStatus('sending');
    try {
      await sendDemoRequest(form);
      setStatus('sent');
    } catch (error) {
      console.error(error);
      setStatus('failed');
    }
  };

  const reset = () => {
    setForm(EMPTY_FORM);
    setErrors({});
    setStatus('idle');
  };

  return (
    <section className="section section-yellow" id="demo">
      <div className="wrap demo">
        <div>
          <h2>Give your print shop a simpler workflow.</h2>
          <p className="lead demo-lead">
            See how PrintlyAI can help your shop receive, review and manage print orders. Request a demonstration for
            your business.
          </p>
        </div>
        <div className="demo-panel">
          {status === 'sent' ? (
            <div className="demo-sent" role="status">
              <span className="demo-tick" aria-hidden="true"><Icon name="tick" size={38} weight={3} /></span>
              <h3>Request received</h3>
              <p>
                Thanks, {form.person.trim()}. We’ll use {form.phone.trim() || form.email.trim()} to get in touch about
                your demo.
              </p>
              <Button variant="outline" onClick={reset}>Send another request</Button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate>
              <div className="fields">
                {FIELDS.map(({ name, label, hint, wide, ...input }) => (
                  <div key={name} className={wide ? 'field field-wide' : 'field'}>
                    <label htmlFor={`demo-${name}`}>{label}</label>
                    <input
                      id={`demo-${name}`}
                      name={name}
                      value={form[name]}
                      onChange={update}
                      aria-invalid={Boolean(errors[name])}
                      aria-describedby={`demo-${name}-note`}
                      {...input}
                    />
                    <span className="field-note" id={`demo-${name}-note`}>{errors[name] || hint}</span>
                  </div>
                ))}
              </div>
              <div className="field">
                <label htmlFor="demo-message">Message or number of printers (optional)</label>
                <textarea id="demo-message" name="message" rows="3" value={form.message} onChange={update} />
              </div>
              {status === 'failed' && (
                <p className="demo-error" role="alert">
                  Your request didn’t go through. Check your connection and send it again.
                </p>
              )}
              <Button type="submit">{SEND_LABEL[status]}</Button>
              <p className="demo-privacy">
                Read how we handle your details in the <a className="text-link" href={LINKS.privacy}>privacy notice</a>.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
