import React, { useState, useEffect } from 'react';
import { CheckCircle2, AlertCircle, Loader2, ArrowUpRight } from 'lucide-react';
import { CONTACT_INTERESTS, SITE } from '../content/site.ts';
import { Link } from '../router.tsx';

interface FormState {
  name: string;
  email: string;
  company: string;
  role: string;
  interest: string;
  message: string;
  hp_field: string;
  form_started_at: number;
}

export function ContactForm({ defaultInterest = '' }: { defaultInterest?: string }) {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    company: '',
    role: '',
    interest: defaultInterest || CONTACT_INTERESTS[0],
    message: '',
    hp_field: '',
    form_started_at: 0,
  });

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    setForm((prev) => ({ ...prev, form_started_at: Math.floor(Date.now() / 1000) }));
  }, []);

  const validate = (): boolean => {
    const errs: Record<string, string> = {};
    const name = form.name.trim();
    const email = form.email.trim();
    const company = form.company.trim();
    const message = form.message.trim();

    if (name.length < 2 || name.length > 120) {
      errs.name = 'Please enter your full name (2 to 120 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 180) {
      errs.email = 'Please enter a valid business email address.';
    }
    if (company.length < 2 || company.length > 150) {
      errs.company = 'Please enter your organisation name.';
    }
    if (message.length < 15 || message.length > 4000) {
      errs.message = 'Please share at least a brief outline of your challenge (minimum 15 characters).';
    }

    setFieldErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (form.hp_field) {
      setStatus('success');
      setSuccessMessage('Thank you. Your enquiry has been received.');
      return;
    }

    if (!validate()) {
      return;
    }

    setStatus('submitting');

    try {
      const response = await fetch('/contact.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(form),
      });

      const data = await response.json().catch(() => null);

      if (response.ok && data?.success) {
        setStatus('success');
        setSuccessMessage(
          data.message ||
            'Thank you for reaching out to Syntellum Systems. We have received your enquiry and will respond directly.'
        );
        setFieldErrors({});
        setForm({
          name: '',
          email: '',
          company: '',
          role: '',
          interest: CONTACT_INTERESTS[0],
          message: '',
          hp_field: '',
          form_started_at: Math.floor(Date.now() / 1000),
        });
      } else {
        if (data?.errors && typeof data.errors === 'object') {
          setFieldErrors(data.errors as Record<string, string>);
        }
        setStatus('error');
        setErrorMessage(
          data?.message ||
            `We could not submit your enquiry right now. Please email ${SITE.email} directly.`
        );
      }
    } catch {
      setStatus('error');
      setErrorMessage(
        `A network error prevented submission. Please email ${SITE.email} directly.`
      );
    }
  };

  const inputBase =
    'w-full bg-[#080E18] border rounded-sm px-3.5 py-2.5 text-sm text-[#F1F4F7] placeholder-[#6B8096] focus:outline-none focus:ring-2 focus:ring-[#4DD5E5] focus:border-[#4DD5E5] transition-colors';

  return (
    <div className="bg-[#101B2A] border border-[#9BAEC1]/16 rounded-md p-7 sm:p-10">
      <div className="mb-8 space-y-2">
        <h2 className="text-xl font-semibold text-[#F1F4F7]">Send an enquiry</h2>
        <p className="text-sm text-[#9BAEC1] leading-relaxed">
          Please avoid submitting confidential client records or regulated personal data via this initial form. If an NDA is required first, mention it in your message.
        </p>
      </div>

      {status === 'success' ? (
        <div
          role="status"
          aria-live="polite"
          className="p-8 bg-[#080E18] border border-[#4DD5E5]/35 rounded-sm space-y-4"
        >
          <CheckCircle2 className="w-8 h-8 text-[#4DD5E5]" aria-hidden="true" />
          <h3 className="text-lg font-semibold text-[#F1F4F7]">Enquiry received</h3>
          <p className="text-sm text-[#9BAEC1] leading-relaxed max-w-lg">{successMessage}</p>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => setStatus('idle')}
              className="text-sm font-semibold text-[#4DD5E5] hover:text-[#7DE2EE] underline underline-offset-4 cursor-pointer"
            >
              Send another enquiry
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-6">
          {/* Honeypot */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="hp_field">Leave empty</label>
            <input
              id="hp_field"
              name="hp_field"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={form.hp_field}
              onChange={(e) => setForm({ ...form, hp_field: e.target.value })}
            />
          </div>

          {status === 'error' && (
            <div
              role="alert"
              aria-live="assertive"
              className="p-4 bg-[#2A1419] border border-[#F87171]/40 rounded-sm flex items-start gap-3 text-sm text-[#FECACA]"
            >
              <AlertCircle className="w-5 h-5 text-[#F87171] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-1">
                <p className="font-medium">{errorMessage}</p>
                <p className="text-xs text-[#FCA5A5]">
                  Direct email:{' '}
                  <a href={`mailto:${SITE.email}`} className="underline font-mono">
                    {SITE.email}
                  </a>
                </p>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label htmlFor="contact-name" className="block text-xs font-medium text-[#F1F4F7] mb-2">
                Full name <span className="text-[#4DD5E5]" aria-hidden="true">*</span>
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                maxLength={120}
                value={form.name}
                aria-invalid={Boolean(fieldErrors.name)}
                aria-describedby={fieldErrors.name ? 'error-name' : undefined}
                onChange={(e) => {
                  setForm({ ...form, name: e.target.value });
                  if (fieldErrors.name) setFieldErrors({ ...fieldErrors, name: '' });
                }}
                placeholder="Elena Vance"
                className={`${inputBase} ${fieldErrors.name ? 'border-[#F87171]' : 'border-[#9BAEC1]/22'}`}
              />
              {fieldErrors.name && (
                <p id="error-name" className="mt-1.5 text-xs text-[#FCA5A5]">
                  {fieldErrors.name}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="contact-email" className="block text-xs font-medium text-[#F1F4F7] mb-2">
                Business email <span className="text-[#4DD5E5]" aria-hidden="true">*</span>
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                maxLength={180}
                value={form.email}
                aria-invalid={Boolean(fieldErrors.email)}
                aria-describedby={fieldErrors.email ? 'error-email' : undefined}
                onChange={(e) => {
                  setForm({ ...form, email: e.target.value });
                  if (fieldErrors.email) setFieldErrors({ ...fieldErrors, email: '' });
                }}
                placeholder="name@organisation.com"
                className={`${inputBase} ${fieldErrors.email ? 'border-[#F87171]' : 'border-[#9BAEC1]/22'}`}
              />
              {fieldErrors.email && (
                <p id="error-email" className="mt-1.5 text-xs text-[#FCA5A5]">
                  {fieldErrors.email}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label htmlFor="contact-company" className="block text-xs font-medium text-[#F1F4F7] mb-2">
                Organisation <span className="text-[#4DD5E5]" aria-hidden="true">*</span>
              </label>
              <input
                id="contact-company"
                name="company"
                type="text"
                autoComplete="organization"
                required
                maxLength={150}
                value={form.company}
                aria-invalid={Boolean(fieldErrors.company)}
                aria-describedby={fieldErrors.company ? 'error-company' : undefined}
                onChange={(e) => {
                  setForm({ ...form, company: e.target.value });
                  if (fieldErrors.company) setFieldErrors({ ...fieldErrors, company: '' });
                }}
                placeholder="Organisation name"
                className={`${inputBase} ${fieldErrors.company ? 'border-[#F87171]' : 'border-[#9BAEC1]/22'}`}
              />
              {fieldErrors.company && (
                <p id="error-company" className="mt-1.5 text-xs text-[#FCA5A5]">
                  {fieldErrors.company}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="contact-role" className="block text-xs font-medium text-[#F1F4F7] mb-2">
                Role / position <span className="text-[#7C92A8] font-normal">(optional)</span>
              </label>
              <input
                id="contact-role"
                name="role"
                type="text"
                autoComplete="organization-title"
                maxLength={120}
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
                placeholder="CTO, Head of Operations, Director"
                className={`${inputBase} border-[#9BAEC1]/22`}
              />
            </div>
          </div>

          <div>
            <label htmlFor="contact-interest" className="block text-xs font-medium text-[#F1F4F7] mb-2">
              Area of interest
            </label>
            <select
              id="contact-interest"
              name="interest"
              value={form.interest}
              onChange={(e) => setForm({ ...form, interest: e.target.value })}
              className={`${inputBase} border-[#9BAEC1]/22`}
            >
              {CONTACT_INTERESTS.map((opt) => (
                <option key={opt} value={opt} className="bg-[#080E18] text-[#F1F4F7]">
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="contact-message" className="block text-xs font-medium text-[#F1F4F7] mb-2">
              Project overview / challenge <span className="text-[#4DD5E5]" aria-hidden="true">*</span>
            </label>
            <textarea
              id="contact-message"
              name="message"
              required
              rows={5}
              maxLength={4000}
              value={form.message}
              aria-invalid={Boolean(fieldErrors.message)}
              aria-describedby={fieldErrors.message ? 'error-message' : undefined}
              onChange={(e) => {
                setForm({ ...form, message: e.target.value });
                if (fieldErrors.message) setFieldErrors({ ...fieldErrors, message: '' });
              }}
              placeholder="Outline the business problem, relevant systems or data context, and what a useful first step would look like..."
              className={`${inputBase} leading-relaxed ${
                fieldErrors.message ? 'border-[#F87171]' : 'border-[#9BAEC1]/22'
              }`}
            />
            {fieldErrors.message && (
              <p id="error-message" className="mt-1.5 text-xs text-[#FCA5A5]">
                {fieldErrors.message}
              </p>
            )}
          </div>

          <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <button
              type="submit"
              disabled={status === 'submitting'}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-[#080E18] bg-[#4DD5E5] rounded-sm hover:bg-[#7DE2EE] disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap"
            >
              {status === 'submitting' ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  <span>Sending enquiry...</span>
                </>
              ) : (
                <>
                  <span>Submit enquiry</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </>
              )}
            </button>

            <p className="text-xs text-[#7C92A8]">
              Submitted details are handled per our{' '}
              <Link href="/privacy" className="text-[#9BAEC1] hover:text-[#4DD5E5] underline underline-offset-2">
                privacy notice
              </Link>
              .
            </p>
          </div>
        </form>
      )}
    </div>
  );
}
