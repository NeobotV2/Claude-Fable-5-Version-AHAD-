import { useEffect, useRef, useState, type FormEvent, type ReactNode, type Ref } from 'react';
import {
  ArrowRight,
  Building,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Factory,
  HardHat,
  Hotel,
  Loader2,
  MessageCircle,
  Phone,
  Snowflake,
  Sparkles,
  Stethoscope,
  Truck,
  Wind,
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useEarlyTap } from '@/lib/early-tap';
import { useDoubleTapGuard, useHistoryStep } from '@/lib/funnel-step';
import { buttonClasses } from '@/components/ui/Button';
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

const OBJECT_TYPES = [
  { id: 'buero', title: 'Büro & Verwaltung', icon: Building, desc: 'Büroflächen und Verwaltungsgebäude.' },
  { id: 'industrie', title: 'Industrie & Produktion', icon: Factory, desc: 'Produktionshallen und technische Anlagen.' },
  { id: 'medizin', title: 'Medizintechnik & sensible Bereiche', icon: Stethoscope, desc: 'Labore, Reinräume und medizinische Bereiche.' },
  { id: 'logistik', title: 'Gewerbe & Logistik', icon: Truck, desc: 'Lager, Handel und großflächige Objekte.' },
  { id: 'hotel', title: 'Hotellerie & Objektbetrieb', icon: Hotel, desc: 'Beherbergung, Gastronomie und Gästebereiche.' },
  { id: 'oeffentlich', title: 'Öffentliche Einrichtung', icon: Building, desc: 'Kommunale und öffentlich genutzte Gebäude.' },
  { id: 'sonstiges', title: 'Anderes Objekt', icon: Sparkles, desc: 'Wir klären die Anforderungen persönlich.' },
];

const SERVICES = [
  { id: 'unterhaltsreinigung', title: 'Unterhaltsreinigung', subtitle: 'Laufende Reinigung nach festem Plan', icon: Building },
  { id: 'industrie-produktionsreinigung', title: 'Industrie- & Produktionsreinigung', subtitle: 'Maschinen, Anlagen und Hallen', icon: Factory },
  { id: 'glas-fassadenreinigung', title: 'Glas- & Fassadenreinigung', subtitle: 'Fenster und Gebäudehüllen', icon: Sparkles },
  { id: 'baureinigung', title: 'Baureinigung', subtitle: 'Grob-, Fein- und Endreinigung', icon: HardHat },
  { id: 'medizintechnik-reinigung', title: 'Medizintechnik- & Reinraumreinigung', subtitle: 'Sensible und dokumentierte Bereiche', icon: Stethoscope },
  { id: 'sonderreinigung-stillstandsservice', title: 'Sonderreinigung & Stillstandsservice', subtitle: 'Einmalig oder intensiv', icon: Sparkles },
  { id: 'winterdienst-hausmeisterservice', title: 'Winterdienst & Hausmeisterservice', subtitle: 'Verkehrssicherung und Objektbetreuung', icon: Snowflake },
  { id: 'kuechenabluftreinigung-vdi-2052', title: 'Küchenabluftreinigung', subtitle: 'Hauben, Kanäle und Ventilatoren', icon: Wind },
  { id: 'sonstiges', title: 'Sonstige Leistung', subtitle: 'Anforderung gemeinsam klären', icon: MessageCircle },
];

const AREA_SIZES = ['Unter 500 m²', '500–2.000 m²', 'Über 2.000 m²', 'Noch unbekannt'];
const FREQUENCIES = ['Täglich', 'Mehrmals wöchentlich', 'Wöchentlich', 'Einmalig / nach Bedarf', 'Noch offen'];
const REQUIREMENTS = [
  'Feste Objektleitung',
  'Dokumentierte Qualitätskontrollen',
  'Auditfähige Nachweise',
  'Reinigung im laufenden Betrieb',
  'Hygieneplan / Desinfektion',
  'Umweltmanagement nach ISO 14001',
  'Bestehendes Leistungsverzeichnis (LV)',
];
const STEP_LABELS = ['Objekt', 'Leistungen', 'Umfang', 'Kontakt'];
const DRAFT_KEY = 'ahad-angebot-entwurf-v2';
const DRAFT_TTL_MS = 2 * 60 * 60 * 1000;

const inputClasses =
  'w-full px-4 py-3.5 rounded-xl border-2 border-field bg-white text-body-sm font-medium text-navy ' +
  'placeholder:text-placeholder focus:border-accent focus:ring-4 focus:ring-accent/15 transition-[border-color,box-shadow] outline-none';

const selectableCard = (active: boolean) =>
  cn(
    'rounded-2xl border-2 text-left transition-colors duration-150',
    active
      ? 'border-accent bg-accent/5 shadow-[0_0_0_4px_rgb(13_107_56/0.12)]'
      : 'border-line bg-white hover:border-brand/50 hover:bg-paper',
  );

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
    const rawDetails = parsed.form.serviceDetails && typeof parsed.form.serviceDetails === 'object'
      ? parsed.form.serviceDetails as Record<string, unknown>
      : {};
    const form: Partial<FormData> = {
      objectType: text(parsed.form.objectType),
      services: list(parsed.form.services, 9),
      areaSize: text(parsed.form.areaSize),
      frequency: text(parsed.form.frequency),
      anforderungen: list(parsed.form.anforderungen, 8).filter((item) => REQUIREMENTS.includes(item)),
      serviceDetails: {
        glassAccess: text(rawDetails.glassAccess),
        productionMode: text(rawDetails.productionMode),
        constructionPhase: text(rawDetails.constructionPhase),
        winterAreaType: text(rawDetails.winterAreaType),
        specialRequirements: '',
        desiredStart: text(rawDetails.desiredStart),
      },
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
    serviceDetails: { ...form.serviceDetails, specialRequirements: '' },
  };
}

export default function AngebotsFunnel() {
  const [formData, setFormData] = useState<FormData>(EMPTY_FORM);
  const [isReady, setIsReady] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitErrorCode, setSubmitErrorCode] = useState<string | null>(null);
  const [contactError, setContactError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<{ email?: string; phone?: string }>({});
  const [honeypot, setHoneypot] = useState('');
  const [applied, setApplied] = useState<AppliedPreset>(NO_PRESET);
  const [showExtras, setShowExtras] = useState(false);
  const [confirmationSent, setConfirmationSent] = useState(false);
  const emailRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  /** Kontaktweg für die Dankeseite; das Formular selbst ist dann schon geleert. */
  const [sentContact, setSentContact] = useState('');
  const { key: locationKey } = useLocation();
  const successLocationRef = useRef('');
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
  const doubleTapGuard = useDoubleTapGuard(step);
  const earlyTap = useEarlyTap();
  /** Kachel, die angeklickt wurde, bevor die Startwerte geladen waren. */
  const choiceBeforeReadyRef = useRef('');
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
    const extra = recallForm<Pick<FormData, 'location' | 'preferredTime'>>('offer');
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
    // Eine Wahl, die schon vor den Startwerten getroffen wurde, geht vor: angetippt,
    // bevor das Formular da war, oder angeklickt, während es startete.
    const tapped = OBJECT_TYPES.find((type) => type.id === earlyTap.current)?.title;
    const chosen = tapped || choiceBeforeReadyRef.current;
    setFormData({
      ...EMPTY_FORM,
      ...(draft?.form || {}),
      serviceDetails: { ...EMPTY_DETAILS, ...(draft?.form.serviceDetails || {}) },
      objectType: chosen || preset.objectType,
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
    setShowExtras(Boolean(draft?.form.anforderungen?.length));
    if (tapped) {
      restoreStepRef.current.goTo(2);
    } else if (!chosen && preset.step > 1 && !restoreStepRef.current.hasStoredStep) {
      restoreStepRef.current.goTo(preset.step, { replace: true });
    }
    setIsReady(true);
    trackEvent('Offer Funnel Start', {
      entryPath: attribution.entryPath,
      entryService: attribution.entryService,
      entryIndustry: attribution.entryIndustry,
      entryRegion: attribution.entryRegion,
    });
  }, [earlyTap]);

  useEffect(() => {
    if (!isReady || isSuccess) return;
    try {
      sessionStorage.setItem(DRAFT_KEY, JSON.stringify({ form: safeDraft(formData), step: Math.min(step, 3), applied, savedAt: Date.now() }));
    } catch {
      // Drafting is optional.
    }
  }, [applied, formData, isReady, isSuccess, step]);

  // Kontaktdaten nur im Arbeitsspeicher, siehe form-memory.ts.
  useEffect(() => {
    if (!isReady || isSuccess) return;
    rememberForm<SharedContact>(SHARED_CONTACT, {
      person: formData.contactPerson,
      company: formData.companyName,
      email: formData.email,
      phone: formData.phone,
    });
    rememberForm('offer', { location: formData.location, preferredTime: formData.preferredTime });
  }, [formData.companyName, formData.contactPerson, formData.email, formData.location, formData.phone, formData.preferredTime, isReady, isSuccess]);

  // Wer nach dem Absenden zurückgeht oder erneut „Besichtigung anfragen“ wählt,
  // bekommt ein leeres Formular statt derselben Dankeseite.
  useEffect(() => {
    if (!isSuccess || locationKey === successLocationRef.current) return;
    setIsSuccess(false);
    setConfirmationSent(false);
    idempotencyRef.current = '';
    formStartedAtRef.current = Date.now();
  }, [isSuccess, locationKey]);

  useEffect(() => {
    if (!isReady || isSuccess) return;
    trackEvent('Offer Funnel Step', { step, label: STEP_LABELS[step - 1] });
    if (isFirstStepRenderRef.current) {
      isFirstStepRenderRef.current = false;
      return;
    }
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

  const contactProblem = contactError || fieldErrors.email || fieldErrors.phone;
  const has = (needle: string) => formData.services.some((service) => service.includes(needle));

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (isSubmitting) return;
    if (!formData.email.trim() && !formData.phone.trim()) {
      setContactError('Bitte geben Sie eine E-Mail-Adresse oder Telefonnummer an.');
      trackEvent('Offer Funnel Validation Error', { field: 'contact-channel' });
      // Zum Feld springen: Am Handy liegt es oft über dem sichtbaren Ausschnitt.
      emailRef.current?.focus();
      return;
    }

    setContactError('');
    setFieldErrors({});
    setSubmitError(null);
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
      successLocationRef.current = locationKey;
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
      // Serverseitige Feldfehler benennen, statt sie als Übertragungsfehler zu tarnen.
      setFieldErrors({ email: result.fields.email, phone: result.fields.phone });
      if (result.fields.email) emailRef.current?.focus();
      else if (result.fields.phone) phoneRef.current?.focus();
      const detail = describeFieldErrors(result.fields);
      setSubmitError(detail ? `${result.message} ${detail}` : result.message);
      trackEvent('Offer Funnel Validation Error', { field: Object.keys(result.fields)[0] ?? 'unknown' });
      return;
    }
    setSubmitError(result.message);
    setSubmitErrorCode(result.code);
    trackEvent('Offer Funnel Error', { step: 4, kind: result.kind });
  };

  const shell = (content: ReactNode) => (
    <div className="relative min-h-screen bg-navy overflow-hidden">
      <SEO
        title="Kostenlose Objektbesichtigung anfragen | AHAD Cleaning"
        description="In vier Schritten zur kostenlosen Vor-Ort-Besichtigung. Das Angebot erstellen wir, nachdem wir Ihr Objekt gemeinsam aufgenommen haben."
        noindex
      />
      <div className="absolute inset-0" aria-hidden />
      <div className="relative z-10 max-w-3xl mx-auto px-4 pt-24 pb-16 sm:pt-28 lg:pt-36 lg:pb-24">{content}</div>
    </div>
  );

  if (isSuccess) {
    return shell(
      <div className="bg-white shadow-lifted p-8 md:p-14 text-center" role="status">
        <div className="w-20 h-20 bg-accent/10 rounded-full grid place-items-center mx-auto mb-6" aria-hidden>
          <Check className="w-10 h-10 text-accent" aria-hidden="true" />
        </div>
        <h1 ref={successRef} tabIndex={-1} className="font-headline text-3xl font-bold text-navy mb-4 outline-none">
          Anfrage übermittelt
        </h1>
        <p className="text-lg text-slate max-w-lg mx-auto">
          Vielen Dank. {confirmationSent && 'Wir haben Ihnen eine Bestätigung per E-Mail geschickt. '}So geht es weiter:
        </p>
        <ol className="mt-7 mb-8 max-w-lg mx-auto text-left border-t border-line">
          {[
            'Wir prüfen Ihre Angaben.',
            <>
              Wir melden uns persönlich unter{' '}
              <span className="font-semibold text-navy break-words">
                {sentContact}
              </span>{' '}
              und stimmen den Termin ab.
            </>,
            'Wir besichtigen Ihr Objekt, kostenlos und unverbindlich.',
            'Danach erstellen wir Ihr Angebot.',
          ].map((content, index) => (
            <li key={index} className="flex gap-4 py-3.5 border-b border-line text-slate leading-relaxed">
              <span className="font-accent font-semibold text-accent" aria-hidden="true">{index + 1}</span>
              <span className="min-w-0">{content}</span>
            </li>
          ))}
        </ol>
        <p className="text-body-sm text-slate mb-3">Möchten Sie etwas ergänzen oder stimmt eine Angabe nicht?</p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center mb-8">
          <a href={SITE.phoneHref} className={buttonClasses('outline', 'lg')}>
            <Phone size={17} aria-hidden="true" /> {SITE.phone}
          </a>
          <a href={WHATSAPP_FOLLOW_UP_HREF} target="_blank" rel="noopener noreferrer" className={buttonClasses('outline', 'lg')}>
            <MessageCircle size={17} aria-hidden="true" /> Per WhatsApp schreiben
          </a>
        </div>
        <Link to="/" className="text-brand font-bold hover:underline">Zurück zur Startseite</Link>
      </div>,
    );
  }

  return shell(
    <>
      <header className="text-center mb-6 sm:mb-8">
        <span className="eyebrow text-mint justify-center mb-4"><Clock size={13} aria-hidden="true" /> Vier Schritte</span>
        <h1 className="display-md text-white">
          <HeadlineText text="Kostenlose Vor-Ort-Besichtigung" />
        </h1>
        <p className="mt-3 text-ondark/85">Das Angebot erstellen wir nach der Besichtigung vor Ort.</p>
      </header>

      <div className="mb-6 sm:mb-8">
        {/* Die progressbar-Rolle liegt nur auf dem Balken – auf dem Wrapper würde sie
            die Schrittliste (inkl. aria-current) aus dem Accessibility-Tree entfernen. */}
        <ol className="flex justify-between items-end gap-2 mb-3">
          {STEP_LABELS.map((label, index) => {
            const targetStep = (index + 1) as Step;
            const canJump = targetStep < step && targetStep <= reachable;
            return (
              <li
                key={label}
                aria-current={targetStep === step ? 'step' : undefined}
                className={cn('text-caption font-semibold', targetStep <= step ? 'text-mint' : 'text-white/70')}
              >
                {canJump ? (
                  <button
                    type="button"
                    onClick={() => goTo(targetStep)}
                    className="hover:text-white underline decoration-mint/45 underline-offset-4 transition-colors cursor-pointer"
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
        <div className="h-1.5 bg-white/20 rounded-full overflow-hidden" role="progressbar" aria-label="Fortschritt der Angebotsanfrage" aria-valuemin={1} aria-valuemax={4} aria-valuenow={step} aria-valuetext={`Schritt ${step} von 4: ${STEP_LABELS[step - 1]}`}>
          <div className="h-full bg-mint transition-[width] duration-200" style={{ width: `${step * 25}%` }} />
        </div>
      </div>

      <p className="sr-only" role="status">Schritt {step} von 4: {STEP_LABELS[step - 1]}</p>
      <div ref={cardRef} tabIndex={-1} onClickCapture={doubleTapGuard} className="bg-white shadow-lifted p-6 sm:p-10 outline-none focus-visible:ring-4 focus-visible:ring-mint/60">
        <>
          {step === 1 && (
            <section key="step-1" aria-labelledby="offer-step-1">
              <h2 id="offer-step-1" className="font-headline text-2xl md:text-3xl font-bold text-navy mb-2">Um welches Objekt geht es?</h2>
              <p className="text-slate mb-6">Wählen Sie den Objekttyp, der am besten passt. Details klären wir gemeinsam.</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {OBJECT_TYPES.map((type) => {
                  const active = formData.objectType === type.title;
                  return (
                    <button key={type.id} type="button" data-early-tap={type.id} aria-pressed={active} onClick={() => { if (!isReady) choiceBeforeReadyRef.current = type.title; setFormData((current) => ({ ...current, objectType: type.title })); next(); }} className={cn('p-5 group relative', selectableCard(active))}>
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <type.icon size={20} className="text-accent" aria-hidden="true" />
                        <span
                          className={cn(
                            'w-5 h-5 rounded-full border grid place-items-center transition-colors',
                            active ? 'bg-accent border-accent text-white' : 'border-field/60 text-transparent group-hover:border-brand/40',
                          )}
                          aria-hidden="true"
                        >
                          <Check size={12} />
                        </span>
                      </div>
                      <span className="block text-body-sm font-bold text-navy mb-1">{type.title}</span>
                      <span className="block text-xs text-slate">{type.desc}</span>
                    </button>
                  );
                })}
              </div>
              {formData.objectType && (
                <button type="button" onClick={next} className={cn(primaryButton, 'w-full mt-7')}>
                  Weiter <ChevronRight size={18} aria-hidden="true" />
                </button>
              )}
            </section>
          )}

          {step === 2 && (
            <section key="step-2" aria-labelledby="offer-step-2">
              <h2 id="offer-step-2" className="font-headline text-2xl md:text-3xl font-bold text-navy mb-2">Welche Leistungen benötigen Sie?</h2>
              <p className="text-slate mb-6">Sie können mehrere Leistungen wählen.</p>
              {applied.objectType && applied.objectType === formData.objectType && (
                <p className="mb-6 -mt-2 text-body-sm text-slate">
                  Objekt: <span className="font-semibold text-navy">{formData.objectType}</span>{' '}
                  <button type="button" onClick={() => goTo(1)} className="inline-block px-1 py-2.5 -my-2.5 font-semibold text-accent underline underline-offset-4 hover:text-accent-dark">
                    Ändern
                  </button>
                </p>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SERVICES.map((service) => {
                  const active = formData.services.includes(service.title);
                  return (
                    <button key={service.id} type="button" aria-pressed={active} onClick={() => toggleService(service.title)} className={cn('flex items-start justify-between gap-3 p-4', selectableCard(active))}>
                      <span className="flex items-start gap-3 min-w-0">
                        <service.icon size={19} className="mt-0.5 text-accent shrink-0" aria-hidden="true" />
                        <span className="min-w-0">
                          <span className="block text-sm font-bold text-navy">{service.title}</span>
                          <span className="block text-xs text-slate mt-0.5">{service.subtitle}</span>
                        </span>
                      </span>
                      <span
                        className={cn(
                          'mt-0.5 w-5 h-5 rounded border grid place-items-center shrink-0 transition-colors',
                          active ? 'bg-accent border-accent text-white' : 'border-field/60 text-transparent',
                        )}
                        aria-hidden="true"
                      >
                        <Check size={12} />
                      </span>
                    </button>
                  );
                })}
              </div>
              <Navigation
                back={back}
                next={() => {
                  setApplied((current) => ({ ...current, servicesConfirmed: true }));
                  next();
                }}
                nextDisabled={formData.services.length === 0}
                hint={formData.services.length === 0 ? 'Bitte wählen Sie mindestens eine Leistung aus.' : undefined}
              />
            </section>
          )}

          {step === 3 && (
            <section key="step-3" aria-labelledby="offer-step-3" className="space-y-7">
              <div><h2 id="offer-step-3" className="font-headline text-2xl md:text-3xl font-bold text-navy mb-2">Umfang und besondere Anforderungen</h2><p className="text-slate">Eine grobe Einschätzung genügt für die Terminvorbereitung.</p></div>
              <ChoiceGroup legend="Ungefähre Fläche" options={AREA_SIZES} value={formData.areaSize} onChange={(areaSize) => setFormData((current) => ({ ...current, areaSize }))} />
              <ChoiceGroup legend="Wie oft brauchen Sie uns?" options={FREQUENCIES} value={formData.frequency} onChange={(frequency) => setFormData((current) => ({ ...current, frequency }))} />

              {has('Glas-') && <TextField id="offer-glass" label="Zugänglichkeit der Glasflächen" value={formData.serviceDetails.glassAccess} onChange={(value) => updateDetails('glassAccess', value)} placeholder="z. B. ebenerdig, Hubsteiger, Innenhof …" />}
              {has('Industrie') && <TextField id="offer-production" label="Produktions- und Schichtbetrieb" value={formData.serviceDetails.productionMode} onChange={(value) => updateDetails('productionMode', value)} placeholder="z. B. 2-Schicht-Betrieb, Anlagenreinigung im Stillstand …" />}
              {has('Baureinigung') && <TextField id="offer-construction" label="Bauphase und geplanter Übergabetermin" value={formData.serviceDetails.constructionPhase} onChange={(value) => updateDetails('constructionPhase', value)} placeholder="z. B. Baufeinreinigung vor Abnahme …" />}
              {has('Winterdienst') && <TextField id="offer-winter" label="Flächentyp und Bereitschaftszeitraum" value={formData.serviceDetails.winterAreaType} onChange={(value) => updateDetails('winterAreaType', value)} placeholder="z. B. Parkplatz und Gehwege, November bis März …" />}
              {(has('Medizintechnik') || has('Küchenabluft')) && <TextField id="offer-special" label="Hygiene-, Dokumentations- oder Anlagenanforderungen" value={formData.serviceDetails.specialRequirements} onChange={(value) => updateDetails('specialRequirements', value)} placeholder="z. B. Hygieneplan, SOP, Kanalumfang …" />}
              <TextField id="offer-start" label="Gewünschter Start" value={formData.serviceDetails.desiredStart} onChange={(value) => updateDetails('desiredStart', value)} placeholder="z. B. zum Monatsanfang" />

              <div className="border-y border-line">
                <h3>
                  <button
                    type="button"
                    aria-expanded={showExtras}
                    aria-controls="offer-extras"
                    onClick={() => setShowExtras((open) => !open)}
                    className="w-full flex items-center justify-between gap-4 py-4 text-left text-body-sm font-bold text-navy hover:text-accent transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    <span>
                      Besondere Wünsche <span className="text-slate font-normal">
                        ({formData.anforderungen.length > 0 ? `${formData.anforderungen.length} gewählt` : 'optional'})
                      </span>
                    </span>
                    <ChevronDown size={18} className={cn('shrink-0 text-accent transition-transform', showExtras && 'rotate-180')} aria-hidden="true" />
                  </button>
                </h3>
                <div id="offer-extras" hidden={!showExtras} className="pb-5">
                  <div role="group" aria-label="Besondere Wünsche" className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {REQUIREMENTS.map((requirement) => {
                      const active = formData.anforderungen.includes(requirement);
                      return <button key={requirement} type="button" aria-pressed={active} onClick={() => toggleRequirement(requirement)} className={cn('flex items-center gap-2 p-3 text-sm font-semibold', selectableCard(active))}><span className={cn('w-4 h-4 border rounded grid place-items-center', active ? 'bg-accent border-accent' : 'border-field')}>{active && <Check size={12} className="text-white" aria-hidden="true" />}</span>{requirement}</button>;
                    })}
                  </div>
                </div>
              </div>
              <Navigation
                back={back}
                next={next}
                nextDisabled={!formData.areaSize || !formData.frequency}
                hint={!formData.areaSize || !formData.frequency ? 'Bitte wählen Sie die ungefähre Fläche und wie oft Sie uns brauchen.' : undefined}
              />
            </section>
          )}

          {step === 4 && (
            <section key="step-4" aria-labelledby="offer-step-4">
              <h2 id="offer-step-4" className="font-headline text-2xl md:text-3xl font-bold text-navy mb-2">Wie dürfen wir Sie erreichen?</h2>
              <p className="text-slate mb-5">Ihr Name und ein Kontaktweg genügen. Alles Weitere ist freiwillig.</p>

              <div className="mb-6 bg-paper border border-line rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-body-sm">
                <div className="min-w-0 text-slate">
                  <span className="font-semibold text-navy">{formData.objectType}</span>
                  {' · '}
                  <span>{formData.services.join(', ')}</span>
                  {' · '}
                  <span>{formData.areaSize}</span>
                  {' · '}
                  <span>{formData.frequency}</span>
                </div>
                <button
                  type="button"
                  onClick={() => goTo(1)}
                  className="text-caption font-semibold text-accent hover:underline underline-offset-4 self-start sm:self-center shrink-0"
                >
                  Auswahl ändern
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4" aria-busy={isSubmitting}>
                <div className="absolute -left-[10000px]" aria-hidden><label htmlFor="offer-website">Website</label><input id="offer-website" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(event) => setHoneypot(event.target.value)} /></div>
                <div className="grid md:grid-cols-2 gap-4">
                  <TextInput className="md:col-span-2" id="offer-person" label="Ihr Name" placeholder="z. B. Max Mustermann" required autoComplete="name" value={formData.contactPerson} onChange={(contactPerson) => setFormData((current) => ({ ...current, contactPerson }))} />
                  <TextInput
                    inputRef={emailRef}
                    id="offer-email"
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
                    describedBy="offer-contact-help"
                    invalid={Boolean(contactError || fieldErrors.email)}
                  />
                  <TextInput
                    inputRef={phoneRef}
                    id="offer-phone"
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
                    describedBy="offer-contact-help"
                    invalid={Boolean(contactError || fieldErrors.phone)}
                  />
                </div>
                <p id="offer-contact-help" role={contactProblem ? 'alert' : undefined} className={cn('text-sm', contactProblem ? 'text-danger font-semibold' : 'text-slate')}>{contactProblem || 'E-Mail oder Telefon genügt (mindestens ein Kontaktweg).'}</p>
                <div className="grid md:grid-cols-2 gap-4">
                  <TextInput id="offer-company" label="Unternehmen (optional)" placeholder="z. B. Muster GmbH" autoComplete="organization" value={formData.companyName} onChange={(companyName) => setFormData((current) => ({ ...current, companyName }))} />
                  <TextInput id="offer-location" label="PLZ / Ort des Objekts (optional)" placeholder="z. B. 78052 Villingen" value={formData.location} onChange={(location) => setFormData((current) => ({ ...current, location }))} />
                </div>
                <TextInput id="offer-preferred" label="Wann passt Ihnen die Besichtigung? (optional)" placeholder="z. B. vormittags" value={formData.preferredTime} onChange={(preferredTime) => setFormData((current) => ({ ...current, preferredTime }))} />
                <p className="text-sm text-slate leading-relaxed">Hinweise zur Verarbeitung Ihrer Angaben finden Sie in der <Link to="/datenschutz" target="_blank" rel="noopener noreferrer" className="font-bold text-brand underline">Datenschutzerklärung (öffnet neuen Tab)</Link>.</p>
                {submitError && <div role="alert" className="bg-danger-surface border border-danger-line text-danger rounded-xl p-4">{submitError} {!submitErrorCode && 'Oder rufen Sie uns an: '}<a href={SITE.phoneHref} className="font-bold underline">{SITE.phone}</a>{submitErrorCode && <span className="block mt-1 text-xs">Fehlercode: {submitErrorCode}</span>}</div>}
                <TrustPoints className="pt-2" />
                {/* Am Handy steht der wichtige Knopf oben, am Desktop rechts. */}
                <div className="flex flex-col sm:flex-row-reverse gap-3 pt-2">
                  <button type="submit" aria-disabled={isSubmitting} className={cn(primaryButton, 'flex-[2]')}>
                    {isSubmitting ? <><Loader2 className="animate-spin" size={18} aria-hidden="true" /> Wird übermittelt…</> : <>Besichtigung anfragen <ArrowRight size={18} aria-hidden="true" /></>}
                  </button>
                  <BackButton onClick={back} />
                </div>
              </form>
            </section>
          )}
        </>
      </div>

      {step < 4 && <TrustPoints dark className="mt-6" />}

      <p className="mt-6 text-center text-caption text-ondark/80 leading-relaxed">
        Lieber direkt telefonisch oder ohne Schritte?{' '}
        <a href={SITE.phoneHref} className="font-semibold text-white hover:text-mint underline underline-offset-4">
          {SITE.phone}
        </a>{' '}
        ({SITE.hours}) · oder{' '}
        <Link to="/kontakt" className="font-semibold text-white hover:text-mint underline underline-offset-4">
          kurze Nachricht senden
        </Link>
      </p>
    </>,
  );
}

const primaryButton =
  'inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-white bg-accent hover:bg-accent-dark ' +
  'disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-accent aria-disabled:opacity-60 aria-disabled:cursor-progress transition-colors ' +
  'focus:outline-none focus-visible:ring-4 focus-visible:ring-accent/40';

function BackButton({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className="flex-1 px-6 py-3.5 rounded-xl font-bold text-slate border-2 border-field hover:border-navy hover:text-navy transition-colors">
      <ChevronLeft size={18} className="inline mr-2" aria-hidden="true" />Zurück
    </button>
  );
}

/** Belege genau dort, wo Kunden ihre Daten eingeben. Nur freigegebene Aussagen, ohne Fristen. */
function TrustPoints({ dark = false, className }: { dark?: boolean; className?: string }) {
  const points = [
    'Kostenlos und unverbindlich',
    'Feste Objektleitung als Ansprechperson',
    ...(GOOGLE_RATING
      ? [`${GOOGLE_RATING.value.toFixed(1).replace('.', ',')} von 5 bei ${GOOGLE_RATING.count} Google-Bewertungen`]
      : []),
  ];
  return (
    <ul className={cn('flex flex-col sm:flex-row sm:flex-wrap gap-x-6 gap-y-2 text-body-sm font-medium', dark ? 'text-white sm:justify-center' : 'text-navy', className)}>
      {points.map((point) => (
        <li key={point} className="flex items-center gap-2">
          <Check size={16} className={cn('shrink-0', dark ? 'text-mint' : 'text-accent')} aria-hidden="true" />
          {point}
        </li>
      ))}
    </ul>
  );
}

function Navigation({ back, next, nextDisabled, hint }: { back: () => void; next: () => void; nextDisabled: boolean; hint?: string }) {
  return (
    <div className="pt-7">
      {hint && <p className="text-caption text-slate mb-3">{hint}</p>}
      {/* Am Handy steht der wichtige Knopf oben, am Desktop rechts. */}
      <div className="flex flex-col sm:flex-row-reverse gap-3">
        <button type="button" onClick={next} disabled={nextDisabled} className={cn(primaryButton, 'flex-[2]')}>Weiter <ChevronRight size={18} aria-hidden="true" /></button>
        <BackButton onClick={back} />
      </div>
    </div>
  );
}

function ChoiceGroup({ legend, options, value, onChange }: { legend: string; options: string[]; value: string; onChange: (value: string) => void }) {
  return (
    <fieldset>
      <legend className="text-body-sm font-bold text-navy mb-3">{legend}</legend>
      <div className="grid grid-cols-2 gap-2 sm:gap-3">
        {options.map((option) => {
          const active = value === option;
          return (
            <button key={option} type="button" aria-pressed={active} onClick={() => onChange(option)} className={cn('relative px-3 py-3.5 sm:p-4 text-sm font-bold text-navy flex items-center justify-between gap-2', selectableCard(active))}>
              <span className="min-w-0">{option}</span>
              <span
                className={cn(
                  // Am Handy nur bei Auswahl und oben in der Ecke, damit der Text Platz hat.
                  'absolute right-1.5 top-1.5 w-4 h-4 sm:static sm:w-5 sm:h-5 rounded-full border grid place-items-center shrink-0 transition-colors',
                  active ? 'bg-accent border-accent text-white' : 'max-sm:hidden border-field/60 text-transparent',
                )}
                aria-hidden="true"
              >
                <Check size={12} />
              </span>
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

function TextField({ id, label, value, onChange, placeholder }: { id: string; label: string; value: string; onChange: (value: string) => void; placeholder: string }) {
  return <div><label htmlFor={id} className="block text-sm font-bold text-navy mb-2">{label} <span className="text-slate font-normal">(optional)</span></label><input id={id} name={id} autoComplete="off" value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} className={inputClasses} /></div>;
}

function TextInput({ id, label, value, onChange, type = 'text', required = false, autoComplete, placeholder, describedBy, invalid = false, className, inputRef }: { className?: string; inputRef?: Ref<HTMLInputElement>; id: string; label: string; value: string; onChange: (value: string) => void; type?: string; required?: boolean; autoComplete?: string; placeholder?: string; describedBy?: string; invalid?: boolean }) {
  return <div className={className}><label htmlFor={id} className="block text-caption font-bold text-navy mb-2">{label}{required && ' *'}</label><input ref={inputRef} id={id} name={id} type={type} required={required} autoComplete={autoComplete ?? 'off'} placeholder={placeholder} spellCheck={type === 'email' ? false : undefined} value={value} onChange={(event) => onChange(event.target.value)} aria-describedby={describedBy} aria-errormessage={invalid ? describedBy : undefined} aria-invalid={invalid || undefined} className={inputClasses} /></div>;
}
