'use client';

import { Check, CheckCircle2, Copy, Mail, Send } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import {
  validateContactDraft,
  type ContactDraft,
  type ContactValidationErrorKey,
} from '@/domain/entities/contact';
import type { DeveloperProfile } from '@/domain/entities/profile';
import { SocialIcon } from '@/presentation/components/common/SocialIcon';
import { usePreferences } from '@/presentation/context/preferences-context';

interface ContactSectionProps {
  profile: DeveloperProfile;
}

const INITIAL_DRAFT: ContactDraft = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function ContactSection({ profile }: ContactSectionProps) {
  const { t } = usePreferences();
  const [draft, setDraft] = useState<ContactDraft>(INITIAL_DRAFT);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactDraft, ContactValidationErrorKey>>>(
    {},
  );
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateContactDraft(draft);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setSubmitted(true);

    // Note: Static-friendly mailto compose by default.
    // To wire a backend endpoint later, replace with fetch('/api/contact', { signal: AbortSignal.timeout(5000), ... }).
    const mailtoBody = `${draft.message.trim()}\n\n---\nFrom: ${draft.name.trim()} (${draft.email.trim()})`;
    const mailtoHref = `mailto:${profile.email}?subject=${encodeURIComponent(
      draft.subject.trim(),
    )}&body=${encodeURIComponent(mailtoBody)}`;
    window.location.href = mailtoHref;
  };

  const updateField = (field: keyof ContactDraft, value: string) => {
    setDraft((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <section id="contact" className="scroll-mt-20 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="font-mono text-xs font-semibold tracking-wider text-emerald-600 uppercase dark:text-emerald-400">
          {t.contact.eyebrow}
        </p>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-zinc-50">
          {t.contact.title}
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
          {t.contact.subtitle}
        </p>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-white/8 dark:bg-[#111114]">
              <h3 className="font-mono text-xs font-semibold tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
                {t.contact.directTitle}
              </h3>

              <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-zinc-200 bg-zinc-50 p-3.5 dark:border-white/10 dark:bg-zinc-900">
                <div className="flex min-w-0 items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-emerald-500" />
                  <span className="truncate font-mono text-sm text-zinc-900 dark:text-zinc-100">
                    {profile.email}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 dark:border-white/10 dark:bg-zinc-800 dark:text-zinc-200"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
                      {t.contact.emailCopied}
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      {t.contact.copyEmail}
                    </>
                  )}
                </button>
              </div>

              <h4 className="mt-6 font-mono text-xs font-semibold tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
                {t.contact.socialTitle}
              </h4>
              <div className="mt-3 space-y-2.5">
                {profile.socialLinks.map((social) => (
                  <a
                    key={social.platform}
                    href={social.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between rounded-xl border border-zinc-200/80 bg-zinc-50/70 px-4 py-3 text-sm transition-colors hover:border-zinc-300 hover:bg-zinc-100 dark:border-white/8 dark:bg-zinc-900/60 dark:hover:border-white/20 dark:hover:bg-zinc-900"
                  >
                    <span className="flex items-center gap-2.5 font-medium text-zinc-900 dark:text-zinc-100">
                      <SocialIcon platform={social.platform} className="h-4 w-4 text-zinc-500" />
                      {social.label}
                    </span>
                    <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                      {social.handle}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8 dark:border-white/8 dark:bg-[#111114]">
              <h3 className="text-lg font-bold text-zinc-950 dark:text-zinc-100">
                {t.contact.formTitle}
              </h3>

              {submitted ? (
                <div className="mt-6 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" />
                    <div>
                      <h4 className="text-base font-semibold text-zinc-950 dark:text-zinc-100">
                        {t.contact.submittedTitle}
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                        {t.contact.submittedDescription}
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setDraft(INITIAL_DRAFT);
                        }}
                        className="mt-4 inline-flex items-center rounded-lg border border-zinc-300 bg-white px-3.5 py-2 text-xs font-medium text-zinc-800 hover:bg-zinc-50 dark:border-white/15 dark:bg-zinc-900 dark:text-zinc-200"
                      >
                        {t.contact.sendAnother}
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                      >
                        {t.contact.nameLabel}
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={draft.name}
                        onChange={(e) => updateField('name', e.target.value)}
                        placeholder={t.contact.namePlaceholder}
                        className="mt-1.5 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-emerald-500 focus:bg-white focus:outline-none dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-emerald-400"
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                          {t.contact.errors[errors.name]}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                      >
                        {t.contact.emailLabel}
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={draft.email}
                        onChange={(e) => updateField('email', e.target.value)}
                        placeholder={t.contact.emailPlaceholder}
                        className="mt-1.5 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-emerald-500 focus:bg-white focus:outline-none dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-emerald-400"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                          {t.contact.errors[errors.email]}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                    >
                      {t.contact.subjectLabel}
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={draft.subject}
                      onChange={(e) => updateField('subject', e.target.value)}
                      placeholder={t.contact.subjectPlaceholder}
                      className="mt-1.5 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-emerald-500 focus:bg-white focus:outline-none dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-emerald-400"
                    />
                    {errors.subject && (
                      <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                        {t.contact.errors[errors.subject]}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                    >
                      {t.contact.messageLabel}
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={draft.message}
                      onChange={(e) => updateField('message', e.target.value)}
                      placeholder={t.contact.messagePlaceholder}
                      className="mt-1.5 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-emerald-500 focus:bg-white focus:outline-none dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-emerald-400"
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                        {t.contact.errors[errors.message]}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-xl bg-zinc-950 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
                  >
                    <Send className="h-4 w-4" />
                    {t.contact.submitButton}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
