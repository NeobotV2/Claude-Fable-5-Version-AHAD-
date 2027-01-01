import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Loader2 } from 'lucide-react';
import ContactFields, { PrivacyNote, useContactErrors } from '@/components/ContactFields';
import { Button } from '@/components/ui/Button';
import { FormError, FormSuccess, Honeypot, SelectField, TextAreaField } from '@/components/ui/Form';
import { SITE } from '@/lib/site';
import { trackEvent } from '@/lib/analytics';
import { forgetForm, recallForm, rememberForm, SHARED_CONTACT, type SharedContact } from '@/lib/form-memory';
import { entryContext, openingMessage } from '@/lib/offer-context';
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

const INITIAL_FORM = {
  contactPerson: '',
  company: '',
  email: '',
  phone: '',
  serviceType: SERVICE_OPEN,
  message: '',
  privacyNoticeAccepted: true,
};

const IDS = { person: 'cf-name', company: 'cf-company', email: 'cf-email', phone: 'cf-phone', message: 'cf-message' };

export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [confirmationSent, setConfirmationSent] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitErrorCode, setSubmitErrorCode] = useState<string | null>(null);
  const fields = useContactErrors(IDS);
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
      contactPerson: read(IDS.person),
      company: read(IDS.company),
      email: read(IDS.email),
      phone: read(IDS.phone),
      message: read(IDS.message),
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
      message: openingMessage(window.location.search, recallForm<{ message: string }>('message').message),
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
    fields.reset();
    setFormData({ ...INITIAL_FORM });
    setHoneypot('');
    idempotencyRef.current = '';
    formStartedAtRef.current = Date.now();
    window.setTimeout(() => document.getElementById(IDS.person)?.focus(), 0);
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (isSubmitting) return;
    setSubmitError(null);
    if (!fields.check({ person: formData.contactPerson, email: formData.email, phone: formData.phone, message: formData.message })) {
      trackEvent('Contact Form Validation Error', { field: formData.email.trim() || formData.phone.trim() ? 'required' : 'contact-channel' });
      return;
    }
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
      // Beanstandete Felder stehen an ihrem Platz; nur der Rest braucht den Kasten.
      const rest = fields.reject(result.fields);
      const detail = describeFieldErrors(rest);
      if (detail || Object.keys(rest).length === Object.keys(result.fields).length) setSubmitError(`${result.message} ${detail}`.trim());
      trackEvent('Contact Form Validation Error', { field: Object.keys(result.fields)[0] ?? 'unknown' });
      return;
    }
    setSubmitError(result.message);
    setSubmitErrorCode(result.code);
    trackEvent('Contact Form Error', { service: formData.serviceType, kind: result.kind });
  };

  if (isSuccess) {
    return (
      <FormSuccess as="h2" title="Nachricht übermittelt" titleRef={successRef}>
        <p className="mt-4 max-w-xl text-lg leading-relaxed text-slate">
          Vielen Dank. {confirmationSent && 'Wir haben Ihnen eine Bestätigung per E-Mail geschickt. '}
          Wir prüfen Ihre Anfrage und melden uns persönlich unter{' '}
          <span className="font-semibold text-navy break-words">
            {[formData.phone.trim(), formData.email.trim()].filter(Boolean).join(' oder ')}
          </span>
          .
        </p>
        <p className="mt-4 text-slate">
          Angabe falsch oder etwas vergessen? Rufen Sie uns an:{' '}
          <a href={SITE.phoneHref} className="inline-link inline-block py-1.5">
            {SITE.phone}
          </a>
        </p>
        <Button variant="outline" size="lg" onClick={resetForm} className="mt-8">
          Weitere Nachricht senden
        </Button>
      </FormSuccess>
    );
  }

  return (
    // method="dialog": Wer absendet, bevor die Seite fertig geladen ist, löst sonst den
    // eingebauten Versand des Browsers aus. Der lädt neu, leert alle Felder und schreibt Name,
    // E-Mail und Nachricht in die Adresse. Ohne umgebenden Dialog passiert so einfach nichts.
    <form ref={formRef} method="dialog" noValidate onSubmit={handleSubmit} aria-busy={isSubmitting} className="relative space-y-5">
      <Honeypot id="cf-website" value={honeypot} onChange={setHoneypot} />

      <ContactFields
        ids={IDS}
        values={{ person: formData.contactPerson, company: formData.company, email: formData.email, phone: formData.phone }}
        onChange={(field, value) => setFormData((current) => ({ ...current, [field === 'person' ? 'contactPerson' : field]: value }))}
        form={fields}
      />

      <SelectField
        id="cf-service"
        label="Gewünschte Leistung"
        optional
        value={formData.serviceType}
        onChange={(serviceType) => setFormData((current) => ({ ...current, serviceType }))}
      >
        <option value={SERVICE_OPEN}>Bitte wählen</option>
        {SERVICES.map((service) => (
          <option key={service}>{service}</option>
        ))}
      </SelectField>

      <TextAreaField
        id={IDS.message}
        label="Ihre Nachricht"
        required
        error={fields.errors.message}
        rows={5}
        placeholder="Stichpunkte zu Objekt, Ort oder Anliegen genügen …"
        value={formData.message}
        onChange={(message) => {
          fields.edited('message');
          setFormData((current) => ({ ...current, message }));
        }}
      />

      <PrivacyNote />

      {submitError && (
        <FormError code={submitErrorCode}>
          {submitError} {!submitErrorCode && 'Oder rufen Sie uns an:'}
        </FormError>
      )}

      <Button type="submit" size="lg" aria-disabled={isSubmitting} className="w-full sm:w-auto sm:min-w-64">
        {isSubmitting ? (
          <>
            <Loader2 size={18} className="animate-spin" aria-hidden="true" /> Wird übermittelt …
          </>
        ) : (
          'Nachricht senden'
        )}
      </Button>
    </form>
  );
}
