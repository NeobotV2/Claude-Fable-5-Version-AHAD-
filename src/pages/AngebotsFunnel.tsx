import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { ArrowRight, Check, ChevronDown, Loader2, MessageCircle, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useDoubleTapGuard, useEarlyChoice, useHistoryStep, useSuccessReset } from '@/lib/funnel-step';
import { Button, buttonClasses } from '@/components/ui/Button';
import { ChoiceMark, choiceClasses, ErrorText, FormError, FormProgress, FormSuccess, Honeypot, Question, TextAreaField, TextField } from '@/components/ui/Form';
import ContactFields, { PrivacyNote, useContactErrors } from '@/components/ContactFields';
import EarlyChoiceLink from '@/components/ui/EarlyChoiceLink';
import SEO from '@/components/SEO';
import { cn } from '@/lib/utils';
import HeadlineText from '@/components/ui/HeadlineText';
import { GOOGLE_RATING, SITE, WHATSAPP_FOLLOW_UP_HREF } from '@/lib/site';
import { entryContext, NO_PRESET, resolvePreset, type AppliedPreset } from '@/lib/offer-context';
import {
  readAttribution,
  rememberAttribution,
  trackEvent,
  useFunnelAbandonment,
  type AttributionContext,
} from '@/lib/analytics';
import { describeFieldErrors, submitLead } from '@/lib/submit-lead';
import { forgetForm, recallForm, rememberForm, SHARED_CONTACT, type SharedContact } from '@/lib/form-memory';

type Step = 1 | 2 | 3 | 4;

interface ServiceDetails {
  glassAccess: string;
  productionMode: string;
  constructionPhase: string;
  winterAreaType: string;
  specialRequirements: string;
  desiredStart: string;
}

interface FormData {
  objectType: string;
  services: string[];
  areaSize: string;
  frequency: string;
  anforderungen: string[];
  serviceDetails: ServiceDetails;
  companyName: string;
  contactPerson: string;
  email: string;
  phone: string;
  location: string;
  preferredTime: string;
  privacyNoticeAccepted: boolean;
  attribution: AttributionContext;
}

const EMPTY_ATTRIBUTION: AttributionContext = {
  landingPath: '',
  entryPath: '',
  entryService: '',
  entryIndustry: '',
  entryRegion: '',
  utmSource: '',
  utmMedium: '',
  utmCampaign: '',
  referrerHost: '',
};

const EMPTY_DETAILS: ServiceDetails = {
  glassAccess: '',
  productionMode: '',
  constructionPhase: '',
  winterAreaType: '',
  specialRequirements: '',
  desiredStart: '',
};

const EMPTY_FORM: FormData = {
  objectType: '',
  services: [],
  areaSize: '',
  frequency: '',
  anforderungen: [],
  serviceDetails: EMPTY_DETAILS,
  companyName: '',
  contactPerson: '',
  email: '',
  phone: '',
  location: '',
  preferredTime: '',
  privacyNoticeAccepted: true,
  attribution: EMPTY_ATTRIBUTION,
};

/** `id` ist die Kurzform in der Adresse (#objekt=…), `title` der gespeicherte Wert. */
const OBJECT_TYPES = [
  { id: 'buero', title: 'Büro & Verwaltung' },
  { id: 'industrie', title: 'Industrie & Produktion' },
  { id: 'medizin', title: 'Medizintechnik & sensible Bereiche' },
  { id: 'logistik', title: 'Gewerbe & Logistik' },
  { id: 'hotel', title: 'Hotellerie & Objektbetrieb' },
  { id: 'oeffentlich', title: 'Öffentliche Einrichtung' },
  { id: 'sonstiges', title: 'Anderes Objekt' },
];

/** Der Zusatz nennt, was dazugehört: Die Fachbegriffe allein kennt nicht jeder. */
const SERVICES = [
  { title: 'Unterhaltsreinigung', hint: 'Laufende Reinigung nach festem Plan' },
  { title: 'Industrie- & Produktionsreinigung', hint: 'Maschinen, Anlagen und Hallen' },
  { title: 'Glas- & Fassadenreinigung', hint: 'Fenster, Glasfronten und Fassaden' },
  { title: 'Baureinigung', hint: 'Grob-, Fein- und Endreinigung' },
  { title: 'Medizintechnik- & Reinraumreinigung', hint: 'Labore, Reinräume und medizinische Bereiche' },
  { title: 'Sonderreinigung & Stillstandsservice', hint: 'Grundreinigung, Teppiche und Polster' },
  { title: 'Winterdienst & Hausmeisterservice', hint: 'Räumen, Streuen, Objektbetreuung' },
  { title: 'Küchenabluftreinigung', hint: 'Hauben, Kanäle und Ventilatoren' },
  { title: 'Sonstige Leistung', hint: 'Klären wir gemeinsam' },
];

const AREA_SIZES = ['Unter 500 m²', '500–2.000 m²', 'Über 2.000 m²', 'Noch unbekannt'];
const FREQUENCIES = ['Täglich', 'Mehrmals wöchentlich', 'Wöchentlich', 'Einmalig / nach Bedarf', 'Noch offen'];
const REQUIREMENTS = [
  'Auditfähige Nachweise',
  'Reinigung im laufenden Betrieb',
  'Hygieneplan / Desinfektion',
  'Umweltmanagement nach ISO 14001',
  'Bestehendes Leistungsverzeichnis (LV)',
];
const STEP_LABELS = ['Objekt', 'Leistungen', 'Umfang', 'Kontakt'];
const CONTACT_IDS = { person: 'offer-person', company: 'offer-company', email: 'offer-email', phone: 'offer-phone' };
/** Freiwillige Angaben in Schritt 3; mit `services` nur, wenn eine dieser Leistungen gewählt ist. */
const DETAIL_FIELDS: { key: keyof ServiceDetails; id: string; label: string; example: string; services?: string[] }[] = [
  { key: 'glassAccess', id: 'offer-glass', label: 'Zugang zu den Glasflächen', example: 'z. B. ebenerdig, Innenhof …', services: ['Glas-'] },
  { key: 'productionMode', id: 'offer-production', label: 'Anlagen und Schichtbetrieb', example: 'z. B. Fräsen, zwei Schichten …', services: ['Industrie'] },
  { key: 'constructionPhase', id: 'offer-construction', label: 'Bauphase und Übergabetermin', example: 'z. B. kurz vor der Abnahme …', services: ['Baureinigung'] },
  { key: 'winterAreaType', id: 'offer-winter', label: 'Flächen und Zeitraum', example: 'z. B. Parkplatz, bis März …', services: ['Winterdienst'] },
  { key: 'specialRequirements', id: 'offer-special', label: 'Besondere Anforderungen', example: 'z. B. Hygieneplan, Kanallänge …', services: ['Medizintechnik', 'Küchenabluft'] },
  { key: 'desiredStart', id: 'offer-start', label: 'Gewünschter Start', example: 'z. B. zum Monatsanfang …' },
];
const DRAFT_KEY = 'ahad-angebot-entwurf-v2';
const DRAFT_TTL_MS = 2 * 60 * 60 * 1000;

function readSafeDraft(): { form: Partial<FormData>; step: Step; applied: AppliedPreset } | null {
  try {
    const raw = sessionStorage.getItem(DRAFT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed?.savedAt || Date.now() - parsed.savedAt > DRAFT_TTL_MS) {
      sessionStorage.removeItem(DRAFT_KEY);
      return null;
    }
    if (!parsed.form || typeof parsed.form !== 'object') return null;
    const text = (value: unknown) => typeof value === 'string' ? value.slice(0, 500) : '';
    const list = (value: unknown, max: number) => Array.isArray(value)
      ? value.filter((item): item is string => typeof item === 'string').slice(0, max)
      : [];
    const form: Partial<FormData> = {
      objectType: text(parsed.form.objectType),
      services: list(parsed.form.services, 9),
      areaSize: text(parsed.form.areaSize),
      frequency: text(parsed.form.frequency),
      anforderungen: list(parsed.form.anforderungen, 8).filter((item) => REQUIREMENTS.includes(item)),
    };
    const rawApplied = parsed.applied && typeof parsed.applied === 'object' ? parsed.applied as Record<string, unknown> : {};
    return {
      form,
      step: Math.min(3, Math.max(1, Number(parsed.step) || 1)) as Step,
      applied: {
        service: text(rawApplied.service),
        objectType: text(rawApplied.objectType),
        servicesConfirmed: rawApplied.servicesConfirmed === true,
      },
    };
  } catch {
    return null;
  }
}

function safeDraft(form: FormData) {
  return {
    objectType: form.objectType,
    services: form.services,
    areaSize: form.areaSize,
    frequency: form.frequency,
    anforderungen: form.anforderungen,
  };
}

export default function AngebotsFunnel() {
  const [formData, setFormData] = useState<FormData>(EMPTY_FORM);
  const [isReady, setIsReady] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitErrorCode, setSubmitErrorCode] = useState<string | null>(null);
  const fields = useContactErrors(CONTACT_IDS);
  /** Was auf diesem Schritt noch fehlt; erscheint erst nach dem Klick auf „Weiter“. */
  const [missing, setMissing] = useState<'' | 'services' | 'areaSize' | 'frequency'>('');
  const [honeypot, setHoneypot] = useState('');
  const [applied, setApplied] = useState<AppliedPreset>(NO_PRESET);
  const [showExtras, setShowExtras] = useState(false);
  const [confirmationSent, setConfirmationSent] = useState(false);
  /** Kontaktweg für die Dankeseite; das Formular selbst ist dann schon geleert. */
  const [sentContact, setSentContact] = useState('');
  const cardRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);
  const idempotencyRef = useRef('');
  const formStartedAtRef = useRef(Date.now());
  const isFirstStepRenderRef = useRef(true);

  // Höchster Schritt, für den die Angaben vorliegen: Ein Sprung per Verlauf oder
  // Neuladen landet nie auf einem Schritt, dem die Grundlage fehlt.
  const reachable: Step = !formData.objectType ? 1 : formData.services.length === 0 ? 2 : !formData.areaSize || !formData.frequency ? 3 : 4;
  const { step: currentStep, next, back, goTo, hasStoredStep } = useHistoryStep(4, isReady ? reachable : 1);
  const step = currentStep as Step;
  const chooseObjectType = (objectType: string) => setFormData((current) => ({ ...current, objectType }));

  // Klick auf eine Kachel, bevor das Formular bereit war.
  const earlyChoiceAt = useEarlyChoice('objekt', isReady, (id) => {
    const type = OBJECT_TYPES.find((item) => item.id === id);
    if (!type) return null;
    chooseObjectType(type.title);
    return 2;
  });
  const doubleTapGuard = useDoubleTapGuard(step, earlyChoiceAt);
  // Nur für die einmalige Wiederherstellung des Entwurfs beim Laden.
  const restoreStepRef = useRef({ goTo, hasStoredStep });
  restoreStepRef.current = { goTo, hasStoredStep };

  useFunnelAbandonment('Offer Funnel', step, isSuccess, {
    entryService: formData.attribution.entryService,
    entryIndustry: formData.attribution.entryIndustry,
    entryRegion: formData.attribution.entryRegion,
  });

  useEffect(() => {
    const draft = readSafeDraft();
    const attribution = readAttribution() || rememberAttribution(window.location.href);
    const contact = recallForm<SharedContact>(SHARED_CONTACT);
    const extra = recallForm<Pick<FormData, 'location' | 'preferredTime' | 'serviceDetails'>>('offer');
    // Leistung, Objektart und Region der Seite, von der der Besucher kommt.
    const context = entryContext(window.location.search, attribution);
    const preset = resolvePreset(
      draft && {
        objectType: draft.form.objectType ?? '',
        services: draft.form.services ?? [],
        step: draft.step,
        applied: draft.applied,
      },
      context,
    );
    setFormData({
      ...EMPTY_FORM,
      ...(draft?.form || {}),
      serviceDetails: { ...EMPTY_DETAILS, ...extra.serviceDetails },
      objectType: preset.objectType,
      services: preset.services,
      companyName: contact.company ?? '',
      contactPerson: contact.person ?? '',
      email: contact.email ?? '',
      phone: contact.phone ?? '',
      location: extra.location || context.region,
      preferredTime: extra.preferredTime ?? '',
      attribution,
    });
    setApplied(preset.applied);
    setShowExtras(Boolean(draft?.form.anforderungen?.length || Object.values(extra.serviceDetails ?? {}).some(Boolean)));
    if (preset.step > 1 && !restoreStepRef.current.hasStoredStep) {
      restoreStepRef.current.goTo(preset.step, { replace: true });
    }
    setIsReady(true);
    trackEvent('Offer Funnel Start', {
      entryPath: attribution.entryPath,
      entryService: attribution.entryService,
      entryIndustry: attribution.entryIndustry,
      entryRegion: attribution.entryRegion,
    });
  }, []);

  useEffect(() => {
    if (!isReady || isSuccess) return;
    try {
      sessionStorage.setItem(DRAFT_KEY, JSON.stringify({ form: safeDraft(formData), step: Math.min(step, 3), applied, savedAt: Date.now() }));
    } catch {
      // Drafting is optional.
    }
  }, [applied, formData, isReady, isSuccess, step]);

  // Kontaktdaten und Freitexte nur im Arbeitsspeicher, siehe form-memory.ts und Datenschutzerklärung.
  useEffect(() => {
    if (!isReady || isSuccess) return;
    rememberForm<SharedContact>(SHARED_CONTACT, {
      person: formData.contactPerson,
      company: formData.companyName,
      email: formData.email,
      phone: formData.phone,
    });
    rememberForm('offer', { location: formData.location, preferredTime: formData.preferredTime, serviceDetails: formData.serviceDetails });
  }, [formData.companyName, formData.contactPerson, formData.email, formData.location, formData.phone, formData.preferredTime, formData.serviceDetails, isReady, isSuccess]);

  useSuccessReset(isSuccess, () => {
    setIsSuccess(false);
    setConfirmationSent(false);
    idempotencyRef.current = '';
    formStartedAtRef.current = Date.now();
  });

  useEffect(() => {
    if (!isReady || isSuccess) return;
    trackEvent('Offer Funnel Step', { step, label: STEP_LABELS[step - 1] });
    if (isFirstStepRenderRef.current) {
      isFirstStepRenderRef.current = false;
      return;
    }
    setMissing('');
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    const timer = window.setTimeout(() => cardRef.current?.focus({ preventScroll: true }), 40);
    return () => window.clearTimeout(timer);
  }, [step, isReady, isSuccess]);

  useEffect(() => {
    if (isSuccess) window.setTimeout(() => successRef.current?.focus(), 0);
  }, [isSuccess]);

  const updateDetails = (key: keyof ServiceDetails, value: string) =>
    setFormData((current) => ({ ...current, serviceDetails: { ...current.serviceDetails, [key]: value } }));

  const toggleService = (title: string) =>
    setFormData((current) => ({
      ...current,
      services: current.services.includes(title)
        ? current.services.filter((service) => service !== title)
        : [...current.services, title],
    }));

  const toggleRequirement = (label: string) =>
    setFormData((current) => ({
      ...current,
      anforderungen: current.anforderungen.includes(label)
        ? current.anforderungen.filter((item) => item !== label)
        : [...current.anforderungen, label],
    }));

  /** Weiter nur mit vollständigen Angaben. Fehlt etwas, sagt die Seite, was, und springt dorthin. */
  const proceed = (gap: typeof missing) => {
    setMissing(gap);
    if (gap) document.getElementById(`offer-${gap}`)?.querySelector<HTMLElement>('button')?.focus();
    else next();
  };
  const has = (needle: string) => formData.services.some((service) => service.includes(needle));
  const needsDescription = formData.objectType === 'Anderes Objekt' || has('Sonstige Leistung') || has('Sonderreinigung');
  const detailFields = DETAIL_FIELDS.filter(
    (field) => !field.services || (field.services.some(has) && !(field.key === 'specialRequirements' && needsDescription)),
  );

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (isSubmitting) return;
    setSubmitError(null);
    if (!fields.check({ person: formData.contactPerson, email: formData.email, phone: formData.phone })) {
      trackEvent('Offer Funnel Validation Error', { field: formData.email.trim() || formData.phone.trim() ? 'required' : 'contact-channel' });
      return;
    }

    setSubmitErrorCode(null);
    setIsSubmitting(true);

    const result = await submitLead({
      type: 'offer_lead',
      data: formData,
      website: honeypot,
      formStartedAt: formStartedAtRef.current,
      idempotency: idempotencyRef,
      keyPrefix: 'offer',
    });
    setIsSubmitting(false);

    if (result.ok) {
      try {
        sessionStorage.removeItem(DRAFT_KEY);
      } catch {
        // noop
      }
      setConfirmationSent(result.confirmationSent);
      setSentContact([formData.phone.trim(), formData.email.trim()].filter(Boolean).join(' oder '));
      forgetForm(SHARED_CONTACT);
      forgetForm('offer');
      setIsSuccess(true);
      setFormData({ ...EMPTY_FORM, attribution: formData.attribution });
      setApplied(NO_PRESET);
      setShowExtras(false);
      trackEvent('Offer Funnel Success', {
        entryService: formData.attribution.entryService,
        services: formData.services.length,
      });
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      return;
    }
    if (result.kind === 'validation') {
      // Beanstandete Felder stehen an ihrem Platz; nur der Rest braucht den Kasten.
      const rest = fields.reject(result.fields);
      const detail = describeFieldErrors(rest);
      if (detail || Object.keys(rest).length === Object.keys(result.fields).length) setSubmitError(`${result.message} ${detail}`.trim());
      trackEvent('Offer Funnel Validation Error', { field: Object.keys(result.fields)[0] ?? 'unknown' });
      return;
    }
    setSubmitError(result.message);
    setSubmitErrorCode(result.code);
    trackEvent('Offer Funnel Error', { step: 4, kind: result.kind });
  };

  const shell = (content: ReactNode) => (
    <div className="bg-white pt-16">
      <SEO
        title="Kostenlose Objektbesichtigung anfragen | AHAD Cleaning"
        description="In vier Schritten zur kostenlosen Vor-Ort-Besichtigung. Das Angebot erstellen wir, nachdem wir Ihr Objekt gemeinsam aufgenommen haben."
        noindex
      />
      <div className="container-page pt-8 pb-10 lg:pt-5">{content}</div>
    </div>
  );

  if (isSuccess) {
    return shell(
      <div className="max-w-2xl pb-6">
        <FormSuccess title="Anfrage übermittelt" titleRef={successRef}>
          <p className="mt-4 text-lg text-slate">
            Vielen Dank. {confirmationSent && 'Wir haben Ihnen eine Bestätigung per E-Mail geschickt. '}So geht es weiter:
          </p>
          <ol className="mt-6 border-t border-navy">
            {[
              'Wir prüfen Ihre Angaben.',
              <>
                Wir melden uns persönlich unter <span className="font-semibold text-navy break-words">{sentContact}</span> und
                stimmen den Termin ab.
              </>,
              'Wir besichtigen Ihr Objekt, kostenlos und unverbindlich.',
              'Danach erstellen wir Ihr Angebot.',
            ].map((content, index) => (
              <li key={index} className="flex gap-4 border-b border-line py-3.5 leading-relaxed text-slate">
                <span className="font-semibold tabular-nums text-accent" aria-hidden="true">{index + 1}</span>
                <span className="min-w-0">{content}</span>
              </li>
            ))}
          </ol>
        </FormSuccess>
        <p className="mt-8 text-slate">Möchten Sie etwas ergänzen, zum Beispiel Fotos, oder stimmt eine Angabe nicht?</p>
        <div className="mt-3 flex flex-col gap-3 sm:flex-row">
          <a href={SITE.phoneHref} className={buttonClasses('outline', 'lg')}>
            <Phone size={17} aria-hidden="true" /> {SITE.phone}
          </a>
          <a href={WHATSAPP_FOLLOW_UP_HREF} target="_blank" rel="noopener noreferrer" className={buttonClasses('outline', 'lg')}>
            <MessageCircle size={17} aria-hidden="true" /> Per WhatsApp schreiben
          </a>
        </div>
        <Link to="/" className="text-link mt-8">Zurück zur Startseite</Link>
      </div>,
    );
  }

  return shell(
    <div className="grid gap-y-12 lg:grid-cols-12 lg:gap-x-14">
      <div className="lg:col-span-8">
        {/* Klein gesetzt: Das Wichtigste auf der Seite ist die aktuelle Frage darunter. */}
        <h1 className="text-lg font-bold text-navy">
          <HeadlineText text="Kostenlose Vor-Ort-Besichtigung" />
        </h1>
        <FormProgress step={step} total={4} label="Fortschritt der Anfrage" valueText={`Schritt ${step} von 4: ${STEP_LABELS[step - 1]}`}>
          <ol className="flex flex-1 items-center justify-between gap-2 text-caption sm:text-sm">
            {STEP_LABELS.map((label, index) => {
              const targetStep = (index + 1) as Step;
              const current = targetStep === step;
              return (
                <li key={label} aria-current={current ? 'step' : undefined} className={current ? 'font-semibold text-navy' : 'text-slate'}>
                  {!current && targetStep <= reachable ? (
                    <button
                      type="button"
                      onClick={() => goTo(targetStep)}
                      className="inline-link -my-1 min-h-11"
                    >
                      {targetStep}. {label}
                    </button>
                  ) : (
                    <span>
                      {targetStep}. {label}
                    </span>
                  )}
                </li>
              );
            })}
          </ol>
        </FormProgress>

        <p className="sr-only" role="status">Schritt {step} von 4: {STEP_LABELS[step - 1]}</p>
        <div ref={cardRef} tabIndex={-1} onClickCapture={doubleTapGuard} className="mt-7 outline-none lg:mt-5">
          {step === 1 && (
            <section key="step-1" aria-labelledby="offer-step-1">
              <StepTitle id="offer-step-1">Um welches Objekt geht es?</StepTitle>
              <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
                {OBJECT_TYPES.map((type) => {
                  const active = formData.objectType === type.title;
                  return (
                    <EarlyChoiceLink
                      key={type.id}
                      name="objekt"
                      value={type.id}
                      ready={isReady}
                      pressed={active}
                      onChoose={() => {
                        chooseObjectType(type.title);
                        next();
                      }}
                      className={choiceClasses(active, 'font-semibold text-navy')}
                    >
                      {type.title}
                      <ChoiceMark kind="next" active={active} />
                    </EarlyChoiceLink>
                  );
                })}
              </div>
              {formData.objectType && (
                <Button size="lg" onClick={next} className="mt-8 w-full sm:w-auto sm:min-w-48">
                  Weiter <ArrowRight size={18} aria-hidden="true" />
                </Button>
              )}
            </section>
          )}

          {step === 2 && (
            <section key="step-2" aria-labelledby="offer-step-2">
              <StepTitle id="offer-step-2">Welche Leistungen benötigen Sie?</StepTitle>
              <p className="mt-2 text-slate">
                Sie können mehrere wählen.
                {applied.objectType && applied.objectType === formData.objectType && (
                  <>
                    {' '}Objekt: <span className="font-semibold text-navy">{formData.objectType}</span>{' '}
                    <button type="button" onClick={() => goTo(1)} className="inline-link -my-2.5 inline-block px-1 py-2.5">
                      Ändern
                    </button>
                  </>
                )}
              </p>
              {missing === 'services' && <ErrorText>Bitte wählen Sie mindestens eine Leistung.</ErrorText>}
              <div id="offer-services" className="mt-6 grid gap-2.5 sm:grid-cols-2">
                {SERVICES.map((service) => {
                  const active = formData.services.includes(service.title);
                  return (
                    <button
                      key={service.title}
                      type="button"
                      aria-pressed={active}
                      onClick={() => {
                        setMissing('');
                        toggleService(service.title);
                      }}
                      className={choiceClasses(active)}
                    >
                      <ChoiceMark kind="many" active={active} />
                      <span className="min-w-0">
                        <span className="block font-semibold text-navy">{service.title}</span>
                        <span className="block text-sm text-slate">{service.hint}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
              <Navigation
                back={back}
                next={() => {
                  if (formData.services.length > 0) setApplied((current) => ({ ...current, servicesConfirmed: true }));
                  proceed(formData.services.length === 0 ? 'services' : '');
                }}
              />
            </section>
          )}

          {step === 3 && (
            <section key="step-3" aria-labelledby="offer-step-3">
              <StepTitle id="offer-step-3">Wie groß ist der Umfang?</StepTitle>
              <p className="mt-2 text-slate">Eine grobe Einschätzung genügt.</p>
              <form
                noValidate
                onSubmit={(event) => {
                  event.preventDefault();
                  proceed(!formData.areaSize ? 'areaSize' : !formData.frequency ? 'frequency' : '');
                }}
                className="mt-6 space-y-7"
              >
                <ChoiceGroup
                  id="offer-areaSize"
                  legend="Ungefähre Fläche"
                  options={AREA_SIZES}
                  value={formData.areaSize}
                  onChange={(areaSize) => {
                    setMissing('');
                    setFormData((current) => ({ ...current, areaSize }));
                  }}
                  error={missing === 'areaSize' ? 'Bitte wählen Sie die ungefähre Fläche.' : undefined}
                />
                <ChoiceGroup
                  id="offer-frequency"
                  legend="Wie oft brauchen Sie uns?"
                  options={FREQUENCIES}
                  value={formData.frequency}
                  onChange={(frequency) => {
                    setMissing('');
                    setFormData((current) => ({ ...current, frequency }));
                  }}
                  error={missing === 'frequency' ? 'Bitte wählen Sie, wie oft Sie uns brauchen.' : undefined}
                />

                {/* Sonst käme die Anfrage ohne die eine Angabe an, auf die es ankommt. */}
                {needsDescription && (
                  <TextAreaField
                    id="offer-special"
                    label="Worum geht es?"
                    optional
                    maxLength={500}
                    rows={3}
                    value={formData.serviceDetails.specialRequirements}
                    onChange={(value) => updateDetails('specialRequirements', value)}
                    placeholder="z. B. Art des Objekts oder gewünschte Arbeiten …"
                  />
                )}

                <Extras
                  open={showExtras}
                  onToggle={() => setShowExtras((open) => !open)}
                  filled={[...detailFields.map((field) => formData.serviceDetails[field.key]), ...formData.anforderungen].filter((value) => value.trim()).length}
                >
                  <div className="grid gap-5 sm:grid-cols-2">
                    {detailFields.map((field) => (
                      <TextField
                        key={field.key}
                        id={field.id}
                        label={field.label}
                        value={formData.serviceDetails[field.key]}
                        onChange={(value) => updateDetails(field.key, value)}
                        placeholder={field.example}
                      />
                    ))}
                  </div>
                  <div className="mt-6">
                    <Question id="offer-wishes" legend="Was sollen wir beachten?">
                      <div className="grid gap-2.5 sm:grid-cols-2">
                      {REQUIREMENTS.map((requirement) => {
                        const active = formData.anforderungen.includes(requirement);
                        return (
                          <button key={requirement} type="button" aria-pressed={active} onClick={() => toggleRequirement(requirement)} className={choiceClasses(active, 'text-body-sm text-navy')}>
                            <ChoiceMark kind="many" active={active} />
                            {requirement}
                          </button>
                        );
                      })}
                      </div>
                    </Question>
                  </div>
                </Extras>
                <Navigation back={back} />
              </form>
            </section>
          )}

          {step === 4 && (
            <section key="step-4" aria-labelledby="offer-step-4">
              <StepTitle id="offer-step-4">Wie dürfen wir Sie erreichen?</StepTitle>
              <p className="mt-2 text-body-sm text-slate">
                {[formData.objectType, formData.services.join(', '), formData.areaSize, formData.frequency].filter(Boolean).join(' · ')}{' '}
                <button type="button" onClick={() => goTo(1)} className="inline-link -my-2.5 inline-block py-2.5">
                  Auswahl ändern
                </button>
              </p>

              <form noValidate onSubmit={handleSubmit} className="relative mt-6 space-y-5" aria-busy={isSubmitting}>
                <Honeypot id="offer-website" value={honeypot} onChange={setHoneypot} />
                <ContactFields
                  ids={CONTACT_IDS}
                  values={{ person: formData.contactPerson, company: formData.companyName, email: formData.email, phone: formData.phone }}
                  onChange={(field, value) =>
                    setFormData((current) => ({
                      ...current,
                      [field === 'person' ? 'contactPerson' : field === 'company' ? 'companyName' : field]: value,
                    }))
                  }
                  form={fields}
                />
                <div className="grid gap-5 sm:grid-cols-2">
                  <TextField id="offer-location" label="PLZ / Ort des Objekts" optional value={formData.location} onChange={(location) => setFormData((current) => ({ ...current, location }))} />
                  <TextField id="offer-preferred" label="Wann passt die Besichtigung?" optional placeholder="z. B. vormittags …" value={formData.preferredTime} onChange={(preferredTime) => setFormData((current) => ({ ...current, preferredTime }))} />
                </div>
                <PrivacyNote />
                {submitError && (
                  <FormError code={submitErrorCode}>
                    {submitError} {!submitErrorCode && 'Oder rufen Sie uns an:'}
                  </FormError>
                )}
                <StepButtons back={back}>
                  <Button type="submit" size="lg" aria-disabled={isSubmitting} className="sm:min-w-64">
                    {isSubmitting ? (
                      <>
                        <Loader2 className="animate-spin" size={18} aria-hidden="true" /> Wird übermittelt …
                      </>
                    ) : (
                      'Besichtigung anfragen'
                    )}
                  </Button>
                </StepButtons>
              </form>
            </section>
          )}
        </div>
      </div>

      {/* Belege und der Weg ohne Formular: am Desktop neben den Fragen, am Handy darunter. */}
      <aside className="border-t border-line pt-8 lg:col-span-4 lg:border-s lg:border-t-0 lg:ps-10 lg:pt-1" aria-label="Gut zu wissen">
        {/* Am Handy genügt es, sie am Anfang und vor dem Absenden zu lesen. */}
        <ul className={cn('mb-7 space-y-3 border-b border-line pb-6 text-body-sm text-navy', (step === 2 || step === 3) && 'max-lg:hidden')}>
          {TRUST_POINTS.map((point) => (
            <li key={point} className="flex gap-3">
              <Check size={18} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
              {point}
            </li>
          ))}
        </ul>
        <p className="text-body-sm leading-relaxed text-slate">
          Lieber telefonisch?
          <a href={SITE.phoneHref} className="block py-2 text-lg font-semibold text-navy hover:text-accent">
            {SITE.phone}
          </a>
          {SITE.hours}
        </p>
        <p className="mt-4 text-body-sm text-slate">
          Oder{' '}
          <Link to="/kontakt" className="inline-link inline-block py-2.5">
            kurze Nachricht senden
          </Link>
        </p>
      </aside>
    </div>,
  );
}

/** Nur freigegebene Aussagen, ohne Fristen. */
const TRUST_POINTS = [
  'Kostenlos und unverbindlich',
  'Angebot nach der Besichtigung',
  'Feste Objektleitung als Ansprechpartner',
  ...(GOOGLE_RATING ? [`${GOOGLE_RATING.value.toFixed(1).replace('.', ',')} von 5 bei ${GOOGLE_RATING.count} Google-Bewertungen`] : []),
];

function StepTitle({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2 id={id} className="display-md text-navy">
      {children}
    </h2>
  );
}

/** Der wichtige Knopf steht am Handy oben und am Desktop links, wie überall auf der Website. */
function StepButtons({ back, children }: { back: () => void; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3 pt-3 sm:flex-row">
      {children}
      <Button variant="outline" size="lg" onClick={back}>
        Zurück
      </Button>
    </div>
  );
}

/** Ohne `next` sendet „Weiter“ das umgebende Formular ab; dann geht es auch mit der Eingabetaste weiter. */
function Navigation({ back, next }: { back: () => void; next?: () => void }) {
  return (
    <div className="mt-2">
      <StepButtons back={back}>
        <Button type={next ? 'button' : 'submit'} size="lg" onClick={next} className="sm:min-w-48">
          Weiter <ArrowRight size={18} aria-hidden="true" />
        </Button>
      </StepButtons>
    </div>
  );
}

interface ChoiceGroupProps {
  id: string;
  legend: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
  error?: string;
}

function ChoiceGroup({ id, legend, options, value, onChange, error }: ChoiceGroupProps) {
  return (
    <Question id={id} legend={legend} error={error}>
      <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={value === option}
            onClick={() => onChange(option)}
            className={choiceClasses(value === option, 'text-body-sm font-medium text-navy')}
          >
            {option}
          </button>
        ))}
      </div>
    </Question>
  );
}

/** Alles Freiwillige an einer Stelle, eingeklappt: Zwischen den zwei Fragen und „Weiter“ steht so nichts im Weg. */
function Extras({ open, onToggle, filled, children }: { open: boolean; onToggle: () => void; filled: number; children: ReactNode }) {
  return (
    <div className="border-y border-line">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls="offer-extras"
          onClick={onToggle}
          className="flex w-full items-center justify-between gap-4 py-4 text-start text-body-sm font-semibold text-navy transition-colors hover:text-accent"
        >
          <span>
            Zusätzliche Angaben <span className="font-normal text-slate">({filled > 0 ? `${filled} ausgefüllt` : 'optional'})</span>
          </span>
          <ChevronDown size={18} className={cn('shrink-0 transition-transform', open && 'rotate-180')} aria-hidden="true" />
        </button>
      </h3>
      <div id="offer-extras" hidden={!open} className="pt-2 pb-6">
        {children}
      </div>
    </div>
  );
}
