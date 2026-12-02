import { useState, type FormEvent } from 'react';
import { AlertCircle, Check, Copy, Mail, Send } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getPortfolioData } from '../data/portfolio';
import { UI_TRANSLATIONS, type UiTranslations } from '../data/translations';
import { useCopyToClipboard } from '../hooks/useCopyToClipboard';

interface ContactFormValues {
  name: string;
  email: string;
  message: string;
}

type FormErrors = Partial<Record<keyof ContactFormValues, string>>;

const INITIAL_VALUES: ContactFormValues = {
  name: '',
  email: '',
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateContactForm(
  values: ContactFormValues,
  messages: UiTranslations['contact']['errors']
): FormErrors {
  const errors: FormErrors = {};

  if (!values.name.trim()) {
    errors.name = messages.nameRequired;
  }
  if (!values.email.trim()) {
    errors.email = messages.emailRequired;
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = messages.emailInvalid;
  }
  if (!values.message.trim()) {
    errors.message = messages.messageRequired;
  } else if (values.message.trim().length < 10) {
    errors.message = messages.messageMinLength;
  }

  return errors;
}

function buildMailtoHref(
  recipientEmail: string,
  payload: ContactFormValues
): string {
  const name = payload.name.trim();
  const senderEmail = payload.email.trim();
  const message = payload.message.trim();

  if (!name && !senderEmail && !message) {
    return `mailto:${recipientEmail}`;
  }

  const subject = encodeURIComponent(
    `[Portofolio] Pesan dari ${name || senderEmail}`
  );
  const body = encodeURIComponent(
    `Nama: ${name}\nEmail: ${senderEmail}\n\nPesan:\n${message}`
  );
  return `mailto:${recipientEmail}?subject=${subject}&body=${body}`;
}

interface FormFieldProps {
  id: string;
  label: string;
  error?: string;
  children: JSX.Element;
}

function FormField({ id, label, error, children }: FormFieldProps) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block text-xs font-medium text-secondary mb-1.5"
      >
        {label}
      </label>
      {children}
      {error && (
        <p
          role="alert"
          className="mt-1.5 flex items-center gap-1.5 text-xs text-negative"
        >
          <AlertCircle className="w-4 h-4 shrink-0" strokeWidth={1.5} />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}

const INPUT_CLASS =
  'w-full rounded-lg bg-deep border border-line focus:border-line-strong focus:ring-1 focus:ring-accent px-4 py-3 text-sm text-primary placeholder:text-muted focus:outline-none transition-colors duration-150 ease-smooth';

export function Contact() {
  const { locale } = useLanguage();
  const { ownerProfile } = getPortfolioData(locale);
  const t = UI_TRANSLATIONS[locale].contact;

  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [lastPayload, setLastPayload] =
    useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'success'>('idle');
  const { copied, copy } = useCopyToClipboard(2500);

  const updateField = (field: keyof ContactFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const nextErrors = validateContactForm(values, t.errors);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) return;

    const submission: ContactFormValues = {
      name: values.name.trim(),
      email: values.email.trim(),
      message: values.message.trim(),
    };

    const nextMailtoHref = buildMailtoHref(ownerProfile.email, submission);
    setLastPayload(submission);
    setStatus('success');
    setValues(INITIAL_VALUES);
    setErrors({});

    if (!navigator.userAgent.toLowerCase().includes('jsdom')) {
      window.location.assign(nextMailtoHref);
    }
  };

  const mailtoHref = buildMailtoHref(ownerProfile.email, lastPayload);

  return (
    <section id="contact" className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-[600px] mx-auto space-y-8">
          <div className="text-center space-y-3">
            <p className="text-xs font-mono font-medium text-cool">
              {t.terminalLabel}
            </p>
            <h2 className="text-3xl font-medium tracking-[-0.02em] text-primary">
              {t.heading}
            </h2>
            <p className="text-[15px] text-secondary leading-relaxed">
              {t.subtitle}
            </p>

            <div className="pt-2 flex justify-center">
              <button
                type="button"
                onClick={() => copy(ownerProfile.email)}
                aria-label={`${t.copyEmailAriaPrefix} ${ownerProfile.email}`}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-surface border border-line hover:border-line-strong text-xs font-mono text-secondary hover:text-primary transition-colors duration-150 ease-smooth focus:outline-none focus:ring-1 focus:ring-accent"
              >
                <Mail className="w-4 h-4 text-muted" strokeWidth={1.5} />
                <span>{ownerProfile.email}</span>
                {copied ? (
                  <Check
                    className="w-4 h-4 text-cool"
                    strokeWidth={1.5}
                  />
                ) : (
                  <Copy className="w-4 h-4 text-muted" strokeWidth={1.5} />
                )}
              </button>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="space-y-4 rounded-2xl bg-surface border border-line p-6 sm:p-8"
          >
            <FormField id="contact-name" label={t.nameLabel} error={errors.name}>
              <input
                id="contact-name"
                name="name"
                type="text"
                placeholder={t.namePlaceholder}
                value={values.name}
                onChange={(e) => updateField('name', e.target.value)}
                className={INPUT_CLASS}
              />
            </FormField>

            <FormField
              id="contact-email"
              label={t.emailLabel}
              error={errors.email}
            >
              <input
                id="contact-email"
                name="email"
                type="email"
                placeholder={t.emailPlaceholder}
                value={values.email}
                onChange={(e) => updateField('email', e.target.value)}
                className={INPUT_CLASS}
              />
            </FormField>

            <FormField
              id="contact-message"
              label={t.messageLabel}
              error={errors.message}
            >
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                placeholder={t.messagePlaceholder}
                value={values.message}
                onChange={(e) => updateField('message', e.target.value)}
                className={`${INPUT_CLASS} resize-y`}
              />
            </FormField>

            <button
              type="submit"
              className="w-full bg-accent text-ink hover:bg-accent-hover font-medium text-sm h-11 rounded-lg transition-colors duration-150 ease-smooth flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-surface"
            >
              <Send className="w-4 h-4 text-ink" strokeWidth={1.75} />
              <span>{t.sendButton}</span>
            </button>

            {status === 'success' && (
              <div
                role="status"
                className="mt-3 rounded-lg bg-deep border border-positive/40 px-4 py-3 flex items-center justify-between gap-3 text-xs text-secondary"
              >
                <div className="flex items-center gap-2">
                  <Check
                    className="w-4 h-4 text-positive shrink-0"
                    strokeWidth={1.5}
                  />
                  <span>{t.successMessage}</span>
                </div>
                <a
                  href={mailtoHref}
                  className="underline text-primary hover:text-accent transition-colors duration-150 ease-smooth shrink-0"
                >
                  {t.openMail}
                </a>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
