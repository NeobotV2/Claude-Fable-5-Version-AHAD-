import { useEffect, useRef, useState, type FormEvent } from 'react';
import { CheckCircle2, Loader2, Phone, Send } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { SITE } from '@/lib/site';
import { trackEvent } from '@/lib/analytics';
import { forgetForm, recallForm, rememberForm, SHARED_CONTACT, type SharedContact } from '@/lib/form-memory';
import { entryContext } from '@/lib/offer-context';
import { currentAttribution, describeFieldErrors, submitLead } from '@/lib/submit-lead';

/** Wert, solange nichts gewählt ist: Eine Leistung darf nie ungefragt voreingestellt sein. */
const SERVICE_OPEN = 'Noch offen';

const SERVICES = [
  'Unterhaltsreinigung',
  'Industrie- & Produktionsreinigung',
  'Glas- & Fassadenreinigung',
  'Baureinigung',
  'Medizintechnik- & Reinraumreinigung',
  'Sonderreinigung & Stillstandsservice',
  'Winterdienst & Hausmeisterservice',
  'Küchenabluftreinigung',
  'Sonstiges',
];

const inputClasses =
  'w-full bg-white border-2 border-field rounded-xl px-4 py-3.5 text-body-sm text-navy font-medium ' +
  'placeholder:text-placeholder focus:outline-none focus:border-brand focus:ring-4 focus:ring-brand/15 transition-colors';

const INITIAL_FORM = {
  contactPerson: '',
  company: '',
  email: '',
  phone: '',
  serviceType: SERVICE_OPEN,
  message: '',
  privacyNoticeAccepted: true,
};

export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [confirmationSent, setConfirmationSent] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitErrorCode, setSubmitErrorCode] = useState<string | null>(null);
  const [contactError, setContactError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<{ email?: string; phone?: string }>({});
  const isRestoredRef = useRef(false);
  const [honeypot, setHoneypot] = useState('');
  const [formData, setFormData] = useState({ ...INITIAL_FORM });
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);
  const idempotencyRef = useRef('');
  const formStartedAtRef = useRef(Date.now());

  // Die Seite ist vorgerendert: Wer tippt, bevor der Routen-Chunk hydriert hat,
  // hätte seine Eingabe beim ersten State-Update verloren. Deshalb werden die
  // bereits im DOM stehenden Werte einmalig in den React-State übernommen.
  useEffect(() => {
    const form = formRef.current;
    if (!form) return;
    const read = (id: string) => {
      const element = form.elements.namedItem(id);
      return element instanceof HTMLInputElement || element instanceof HTMLTextAreaElement || element instanceof HTMLSelectElement
        ? element.value
        : '';
    };
    const typed = {
      contactPerson: read('cf-name'),
      company: read('cf-company'),
      email: read('cf-email'),
      phone: read('cf-phone'),
      message: read('cf-message'),
    };
    const service = read('cf-service');
    const adopted = Object.fromEntries(Object.entries(typed).filter(([, value]) => value.trim() !== ''));
    const contextService = entryContext(window.location.search, currentAttribution()).service;
    if (SERVICES.includes(service)) {
      adopted.serviceType = service;
    } else if (SERVICES.includes(contextService)) {
      adopted.serviceType = contextService;
    }
    // Eingaben von vorhin (nur im Arbeitsspeicher, siehe form-memory.ts); frisch Getipptes geht vor.
    const shared = recallForm<SharedContact>(SHARED_CONTACT);
    const earlier = {
      contactPerson: shared.person ?? '',
      company: shared.company ?? '',
      email: shared.email ?? '',
      phone: shared.phone ?? '',
      message: recallForm<{ message: string }>('message').message ?? '',
    };
    setFormData((current) => ({ ...current, ...earlier, ...adopted }));
    isRestoredRef.current = true;
  }, []);

  useEffect(() => {
    if (!isRestoredRef.current || isSuccess) return;
    rememberForm<SharedContact>(SHARED_CONTACT, {
      person: formData.contactPerson,
      company: formData.company,
      email: formData.email,
      phone: formData.phone,
    });
    rememberForm('message', { message: formData.message });
  }, [formData, isSuccess]);

  useEffect(() => {
    if (isSuccess) window.setTimeout(() => successRef.current?.focus(), 0);
  }, [isSuccess]);

  const resetForm = () => {
    setIsSuccess(false);
    setSubmitError(null);
    setSubmitErrorCode(null);
    setContactError('');
    setFieldErrors({});
    setFormData({ ...INITIAL_FORM });
    setHoneypot('');
    idempotencyRef.current = '';
    formStartedAtRef.current = Date.now();
  };

  const contactProblem = contactError || fieldErrors.email || fieldErrors.phone;
  const focusField = (id: string) => {
    const field = formRef.current?.elements.namedItem(id);
    if (field instanceof HTMLElement) field.focus();
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (isSubmitting) return;
    if (!formData.email.trim() && !formData.phone.trim()) {
      setContactError('Bitte geben Sie eine E-Mail-Adresse oder Telefonnummer an.');
      trackEvent('Contact Form Validation Error', { field: 'contact-channel' });
      focusField('cf-email');
      return;
    }
    setContactError('');
    setFieldErrors({});
    setSubmitError(null);
    setSubmitErrorCode(null);
    setIsSubmitting(true);

    const result = await submitLead({
      type: 'contact',
      data: { ...formData, attribution: currentAttribution() },
      website: honeypot,
      formStartedAt: formStartedAtRef.current,
      idempotency: idempotencyRef,
      keyPrefix: 'contact',
    });
    setIsSubmitting(false);

    if (result.ok) {
      setConfirmationSent(result.confirmationSent);
      forgetForm(SHARED_CONTACT);
      forgetForm('message');
      setIsSuccess(true);
      trackEvent('Contact Form Success', { service: formData.serviceType });
      return;
    }
    if (result.kind === 'validation') {
      // Serverseitige Feldfehler benennen, statt sie als Übertragungsfehler zu tarnen.
      setFieldErrors({ email: result.fields.email, phone: result.fields.phone });
      const invalid = result.fields.email ? 'cf-email' : result.fields.phone ? 'cf-phone' : result.fields.message ? 'cf-message' : '';
      if (invalid) focusField(invalid);
      const detail = describeFieldErrors(result.fields);
      setSubmitError(detail ? `${result.message} ${detail}` : result.message);
      trackEvent('Contact Form Validation Error', { field: Object.keys(result.fields)[0] ?? 'unknown' });
      return;
    }
    setSubmitError(result.message);
    setSubmitErrorCode(result.code);
    trackEvent('Contact Form Error', { service: formData.serviceType, kind: result.kind });
  };

  if (isSuccess) {
    return (
      <div className="bg-white p-10 lg:p-14 rounded-3xl shadow-lifted text-center border border-line" role="status">
        <div className="w-20 h-20 bg-accent/10 text-accent rounded-full grid place-items-center mx-auto mb-6" aria-hidden>
          <CheckCircle2 size={40} aria-hidden="true" />
        </div>
        <h3 ref={successRef} tabIndex={-1} className="font-headline text-2xl font-bold text-navy mb-3 outline-none">
          Nachricht übermittelt
        </h3>
        <p className="text-slate mb-4 max-w-md mx-auto">
          Vielen Dank. {confirmationSent && 'Wir haben Ihnen eine Bestätigung per E-Mail geschickt. '}
          Wir prüfen Ihre Anfrage und melden uns persönlich unter{' '}
          <span className="font-semibold text-navy break-words">
            {[formData.phone.trim(), formData.email.trim()].filter(Boolean).join(' oder ')}
          </span>
          .
        </p>
        <p className="text-sm text-slate mb-8">Angabe falsch oder etwas vergessen? <a href={SITE.phoneHref} className="font-bold text-brand underline">{SITE.phone}</a></p>
        <button type="button" onClick={resetForm} className="text-brand font-bold hover:underline">Weitere Nachricht senden</button>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} aria-busy={isSubmitting} className="relative bg-white p-7 sm:p-10 rounded-3xl border border-line space-y-5">
      <div className="absolute -left-[10000px]" aria-hidden>
        <label htmlFor="cf-website">Firma Webseite</label>
        <input id="cf-website" type="text" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(event) => setHoneypot(event.target.value)} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Field className="sm:col-span-2" id="cf-name" label="Ihr Name" placeholder="z. B. Max Mustermann" required autoComplete="name" value={formData.contactPerson} onChange={(contactPerson) => setFormData((current) => ({ ...current, contactPerson }))} />
        <Field
          id="cf-email"
          label="E-Mail"
          type="email"
          placeholder="name@unternehmen.de"
          autoComplete="email"
          value={formData.email}
          onChange={(email) => {
            if (contactError && email.trim()) setContactError('');
            if (fieldErrors.email) setFieldErrors((current) => ({ ...current, email: undefined }));
            setFormData((current) => ({ ...current, email }));
          }}
          describedBy="cf-contact-help"
          invalid={Boolean(contactError || fieldErrors.email)}
        />
        <Field
          id="cf-phone"
          label="Telefon"
          type="tel"
          placeholder="+49 7721 …"
          autoComplete="tel"
          value={formData.phone}
          onChange={(phone) => {
            if (contactError && phone.trim()) setContactError('');
            if (fieldErrors.phone) setFieldErrors((current) => ({ ...current, phone: undefined }));
            setFormData((current) => ({ ...current, phone }));
          }}
          describedBy="cf-contact-help"
          invalid={Boolean(contactError || fieldErrors.phone)}
        />
      </div>
      <p id="cf-contact-help" role={contactProblem ? 'alert' : undefined} className={contactProblem ? 'text-sm text-danger font-semibold' : 'text-sm text-slate'}>
        {contactProblem || 'E-Mail oder Telefon genügt (mindestens ein Kontaktweg).'}
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Field id="cf-company" label="Unternehmen (optional)" placeholder="z. B. Muster GmbH" autoComplete="organization" value={formData.company} onChange={(company) => setFormData((current) => ({ ...current, company }))} />
        <div>
        <label htmlFor="cf-service" className="block text-caption font-bold text-navy mb-2">Gewünschte Leistung (optional)</label>
        <select id="cf-service" name="service" className={inputClasses} value={formData.serviceType} onChange={(event) => setFormData((current) => ({ ...current, serviceType: event.target.value }))}>
          <option value={SERVICE_OPEN}>Bitte wählen</option>
          {SERVICES.map((service) => <option key={service}>{service}</option>)}
        </select>
        </div>
      </div>

      <div>
        <label htmlFor="cf-message" className="block text-caption font-bold text-navy mb-2">Ihre Nachricht *</label>
        <textarea id="cf-message" name="message" required rows={5} placeholder="Kurze Stichpunkte zu Ihrem Objekt, Ort oder Anliegen genügen …" className={`${inputClasses} resize-y min-h-32`} value={formData.message} onChange={(event) => setFormData((current) => ({ ...current, message: event.target.value }))} />
      </div>

      <p className="text-caption text-slate leading-relaxed">
        Wir verwenden Ihre Angaben ausschließlich zur Bearbeitung der Anfrage. Details finden Sie in der{' '}
        <Link to="/datenschutz" target="_blank" rel="noopener noreferrer" className="text-brand font-semibold underline">
          Datenschutzerklärung (öffnet neuen Tab)
        </Link>.
      </p>

      {submitError && <div role="alert" className="flex items-start gap-3 bg-danger-surface border border-danger-line text-danger text-sm font-medium rounded-xl p-4"><Phone size={16} className="shrink-0 mt-0.5" aria-hidden="true" /><span>{submitError} {!submitErrorCode && 'Oder rufen Sie uns an: '}<a href={SITE.phoneHref} className="font-bold underline">{SITE.phone}</a>{submitErrorCode && <span className="block mt-1 text-xs">Fehlercode: {submitErrorCode}</span>}</span></div>}

      <Button type="submit" size="lg" aria-disabled={isSubmitting} className="w-full aria-disabled:opacity-60 aria-disabled:cursor-progress">
        {isSubmitting ? <><Loader2 size={18} className="animate-spin" aria-hidden="true" /> Wird übermittelt…</> : <>Nachricht senden <Send size={17} aria-hidden="true" /></>}
      </Button>
    </form>
  );
}

function Field({ id, label, value, onChange, type = 'text', required = false, autoComplete, placeholder, describedBy, invalid = false, className }: { className?: string; id: string; label: string; value: string; onChange: (value: string) => void; type?: string; required?: boolean; autoComplete?: string; placeholder?: string; describedBy?: string; invalid?: boolean }) {
  return <div className={className}><label htmlFor={id} className="block text-caption font-bold text-navy mb-2">{label}{required && ' *'}</label><input id={id} name={autoComplete ?? id} type={type} required={required} autoComplete={autoComplete} placeholder={placeholder} spellCheck={type === 'email' ? false : undefined} className={inputClasses} value={value} onChange={(event) => onChange(event.target.value)} aria-describedby={describedBy} aria-errormessage={invalid ? describedBy : undefined} aria-invalid={invalid || undefined} /></div>;
}
