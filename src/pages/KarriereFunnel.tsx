import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { Helmet } from 'react-helmet-async';
import { ArrowRight, Globe, Loader2 } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import SEO from '@/components/SEO';
import { Button, buttonClasses } from '@/components/ui/Button';
import { ChoiceMark, choiceClasses, FormError, FormProgress, FormSuccess, Honeypot, Question, TextField } from '@/components/ui/Form';
import { languages, translations, Language } from '@/constants/funnelTranslations';
import { jobProfile, type JobProfile } from '@/data/jobs';
import { trackEvent, useFunnelAbandonment } from '@/lib/analytics';
import { currentAttribution, describeFieldErrors, submitLead } from '@/lib/submit-lead';
import { SITE } from '@/lib/site';
import { useDoubleTapGuard, useEarlyChoice, useHistoryStep, useSuccessReset } from '@/lib/funnel-step';
import EarlyChoiceLink from '@/components/ui/EarlyChoiceLink';
import { forgetForm, recallForm, rememberForm } from '@/lib/form-memory';
import { cn } from '@/lib/utils';

type FunnelData = {
  jobType: string;
  department: string;
  experience: string;
  startDate: string;
  mobility: string;
  location: string;
  name: string;
  phone: string;
  whatsappOptIn: boolean;
  privacyNoticeAccepted: boolean;
  jobId: string;
  sourcePath: string;
};

const INITIAL_DATA: FunnelData = {
  jobType: '',
  department: '',
  experience: '',
  startDate: '',
  mobility: '',
  location: '',
  name: '',
  phone: '',
  whatsappOptIn: false,
  privacyNoticeAccepted: true,
  jobId: '',
  sourcePath: '/karriere/bewerbung',
};

/** Gespeicherter Wert für „Nur in meiner Nähe“; der Wohnort steht im eigenen Feld. */
const NEARBY_ONLY = 'Nur in';

/** Diese Stelle gibt es nur in Vollzeit: Die Frage nach dem Arbeitsmodell ist damit beantwortet. */
const fullTimeOnly = (job: JobProfile | null) => job?.employment === translations.de.jobTypes.vollzeit.title;
/** Der Bereich steht mit der Stelle fest. Nur bei Vorarbeitern („sonder“) ist er offen. */
const departmentOf = (job: JobProfile | null) => (job && job.department !== 'sonder' ? job.department : null);
/** Erster Schritt, den die gewählte Stelle noch offen lässt. */
const firstOpenStep = (job: JobProfile | null) => (!fullTimeOnly(job) ? 1 : departmentOf(job) ? 3 : 2);

/** Neue Stelle, neue Antworten: Arbeitsmodell und Bereich richten sich nach ihr, der Rest bleibt stehen. */
function forJob(data: FunnelData, jobId: string): FunnelData {
  if (data.jobId === jobId) return data;
  const job = jobProfile(jobId);
  const department = departmentOf(job);
  return {
    ...data,
    jobId,
    jobType: fullTimeOnly(job) ? translations.de.jobTypes.vollzeit.title : '',
    department: department ? translations.de.departments[department].title : '',
  };
}

export default function KarriereFunnel() {
  const [searchParams] = useSearchParams();
  const jobId = searchParams.get('profile') || '';
  const selectedProfile = jobProfile(jobId);
  // Eingaben bleiben erhalten, solange die Website offen ist (nur im Arbeitsspeicher).
  const [lang, setLang] = useState<Language | null>(() => recallForm<{ lang: Language | null }>('application-language').lang ?? null);
  const [data, setData] = useState<FunnelData>(() => forJob({ ...INITIAL_DATA, ...recallForm<FunnelData>('application') }, jobId));
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState(false);
  const [submitErrorDetail, setSubmitErrorDetail] = useState('');
  const [submitErrorCode, setSubmitErrorCode] = useState('');
  const [phoneRejected, setPhoneRejected] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const cardRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);
  const idempotencyRef = useRef('');
  const formStartedAtRef = useRef(Date.now());
  const isFirstRender = useRef(true);
  // Schritt im Browser-Verlauf: Die Zurück-Taste führt einen Schritt zurück.
  const reachable = !data.jobType ? 1 : !data.department ? 2 : !data.experience || !data.startDate || !data.mobility ? 3 : 4;
  const entryStep = firstOpenStep(selectedProfile);
  const { step, next: nextStep, back: prevStep } = useHistoryStep(4, reachable, entryStep);
  // Klick auf eine Sprache, bevor die Seite Klicks annehmen konnte.
  const earlyChoiceAt = useEarlyChoice('sprache', true, (id) => {
    const language = languages.find((item) => item.id === id);
    if (!language) return null;
    setLang(language.id);
    return entryStep;
  });
  // Die Sprachwahl zählt als Schritt 0: Sonst beantwortet ein Doppeltipp auf eine Sprache gleich die erste Frage.
  const doubleTapGuard = useDoubleTapGuard(lang ? step : 0, earlyChoiceAt);

  useFunnelAbandonment('Application Funnel', step, isSuccess, {
    language: lang || 'unselected',
    jobId: data.jobId || 'initiative',
  });

  useEffect(() => {
    if (isSuccess) return;
    rememberForm('application', data);
    rememberForm('application-language', { lang });
  }, [data, isSuccess, lang]);

  const t = lang ? translations[lang] : translations.de;
  const isRtl = lang ? languages.find(l => l.id === lang)?.rtl : false;

  useEffect(() => {
    setData((current) => ({ ...forJob(current, jobId), sourcePath: `${window.location.pathname}${window.location.search}`.slice(0, 180) }));
    trackEvent('Application Funnel Start', { jobId: jobId || 'initiative' });
  }, [jobId]);

  useSuccessReset(isSuccess, () => {
    setIsSuccess(false);
    setData((current) => forJob({ ...INITIAL_DATA, sourcePath: current.sourcePath }, jobId));
    idempotencyRef.current = '';
    formStartedAtRef.current = Date.now();
  });

  // Barrierefreiheit: Fokus bei Schrittwechsel auf den Funnel-Inhalt setzen,
  // ohne den Seitenkopf unter die feste Kopfzeile zu schieben.
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    const timer = window.setTimeout(() => cardRef.current?.focus({ preventScroll: true }), 80);
    return () => window.clearTimeout(timer);
  }, [lang, step]);

  useEffect(() => {
    if (isSuccess) window.setTimeout(() => successRef.current?.focus(), 0);
  }, [isSuccess]);

  useEffect(() => {
    if (lang) trackEvent('Application Funnel Step', { step, language: lang, jobId: data.jobId || 'initiative' });
  }, [data.jobId, lang, step]);

  // Frühestes wählbares Startdatum = heute nach Ortszeit (toISOString wäre UTC und
  // böte zwischen Mitternacht und 1/2 Uhr noch den Vortag an).
  const now = new Date();
  const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;

  const hasDate = data.startDate !== 'Sofort' && data.startDate !== '';

  /** Offene Frage in Schritt 3. „Weiter“ bleibt anklickbar und führt zu ihr. */
  const [openQuestion, setOpenQuestion] = useState('');
  const leaveStep3 = (event: FormEvent) => {
    event.preventDefault();
    const needsTown = data.mobility === NEARBY_ONLY && !data.location.trim();
    const open = !data.experience ? 'experience' : !data.startDate ? 'start' : !data.mobility ? 'mobility' : needsTown ? 'location' : '';
    setOpenQuestion(open);
    if (!open) return nextStep();
    const target = document.getElementById(`career-${open}`);
    (target instanceof HTMLInputElement ? target : target?.querySelector<HTMLElement>('button, input'))?.focus();
  };
  /** Schritt 4: Nach dem ersten Absenden steht an jedem leeren Feld, dass es fehlt. */
  const [contactChecked, setContactChecked] = useState(false);
  const missingText = (value: string) => (contactChecked && !value.trim() ? t.fillIn : undefined);

  const updateData = (fields: Partial<FunnelData>) => {
    setData(prev => ({ ...prev, ...fields }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setContactChecked(true);
    const empty = !data.name.trim() ? 'career-name' : !data.phone.trim() ? 'career-phone' : '';
    if (empty) return document.getElementById(empty)?.focus();
    setIsSubmitting(true);
    setSubmitError(false);
    setSubmitErrorDetail('');
    setSubmitErrorCode('');
    setPhoneRejected(false);

    const result = await submitLead({
      type: 'job_application',
      // Der Wohnort gehört zu „Nur in meiner Nähe“; ein vorher getippter bleibt sonst unbemerkt dabei.
      data: { ...data, location: data.mobility === NEARBY_ONLY ? data.location : '', language: lang, attribution: currentAttribution() },
      website: honeypot,
      formStartedAt: formStartedAtRef.current,
      idempotency: idempotencyRef,
      keyPrefix: 'job',
    });
    setIsSubmitting(false);

    if (result.ok) {
      forgetForm('application');
      setContactChecked(false);
      setIsSuccess(true);
      trackEvent('Application Funnel Success', { language: lang || 'de', jobId: data.jobId || 'initiative' });
      return;
    }
    // Eine abgelehnte Nummer steht übersetzt am Feld. Der Kasten bleibt für alles, wofür es
    // hier kein Feld gibt; die Meldung des Servers dazu ist deutsch.
    const phone = result.kind === 'validation' && 'phone' in result.fields;
    if (phone) {
      setPhoneRejected(true);
      document.getElementById('career-phone')?.focus();
    }
    if (result.kind !== 'validation') setSubmitErrorCode(result.code);
    else setSubmitErrorDetail(describeFieldErrors(Object.fromEntries(Object.entries(result.fields).filter(([field]) => field !== 'phone'))));
    setSubmitError(!phone || Object.keys(result.fields).length > 1);
    trackEvent('Application Funnel Error', { language: lang || 'de', jobId: data.jobId || 'initiative', kind: result.kind });
  };

  /** Gemeinsamer Rahmen: eine Spalte auf Weiß, in Leserichtung ausgerichtet. */
  const shell = (content: ReactNode) => (
    <div className="bg-white pt-16" dir={isRtl ? 'rtl' : 'ltr'} onClickCapture={doubleTapGuard}>
      <div className="mx-auto w-full max-w-2xl px-4 py-8 sm:px-8 lg:py-10">{content}</div>
    </div>
  );

  if (!lang) {
    return shell(
      <>
        <SEO title="Bewerbung: Sprache wählen | AHAD Cleaning" description="Wähle die Sprache für deine Bewerbung bei AHAD Cleaning. Choose your language for the application." noindex />
        <div ref={cardRef} tabIndex={-1} className="outline-none">
          <h1 className="display-md text-navy">Wähle deine Sprache</h1>
          <p className="mt-2 text-lg text-slate">
            <span lang="en">Choose your language</span> / <span lang="ar" dir="rtl">اختر لغتك</span>
          </p>
          <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
            {languages.map((l) => (
              <EarlyChoiceLink key={l.id} name="sprache" value={l.id} onChoose={() => setLang(l.id)} className={choiceClasses(false, 'font-semibold text-navy')}>
                <span lang={l.id}>{l.label}</span>
                <ChoiceMark kind="next" active={false} />
              </EarlyChoiceLink>
            ))}
          </div>
        </div>
      </>,
    );
  }

  const head = (
    <>
      <SEO title={`${t.title} | AHAD Cleaning`} description={t.subtitle} noindex />
      {/* Sprache und Leserichtung des Dokuments: für Vorleseprogramme und Übersetzer im Browser. */}
      <Helmet htmlAttributes={{ lang, dir: isRtl ? 'rtl' : 'ltr' }} />
    </>
  );

  if (isSuccess) {
    return shell(
      <>
        {head}
        <FormSuccess title={t.successTitle} titleRef={successRef}>
          <p className="mt-4 text-lg leading-relaxed text-slate">
            {t.successText.split('{phone}')[0]}
            <bdi dir="ltr" className="font-semibold text-navy whitespace-nowrap">{data.phone}</bdi>
            {t.successText.split('{phone}')[1]}
          </p>
          <p className="mt-4 text-slate">
            {t.successWrongNumber}{' '}
            <a href={SITE.phoneHref} className="inline-link inline-block py-2">
              <bdi dir="ltr">{SITE.phone}</bdi>
            </a>
          </p>
        </FormSuccess>
        <Link to="/" className={buttonClasses('outline', 'lg', 'mt-8')}>
          {t.backHome}
        </Link>
      </>,
    );
  }

  const stepText = `${t.step} ${step} ${t.of} 4`;
  const back = (
    <Button variant="outline" size="lg" onClick={prevStep}>
      {t.back}
    </Button>
  );
  /** Ohne `onClick` sendet der Knopf das umgebende Formular ab. */
  const next = (onClick?: () => void) => (
    <Button type={onClick ? 'button' : 'submit'} size="lg" onClick={onClick} className="sm:min-w-48">
      {t.next} <ArrowRight size={18} className="rtl:rotate-180" aria-hidden="true" />
    </Button>
  );

  return shell(
    <>
      {head}
      <FormProgress step={step} total={4} label={t.title} valueText={stepText}>
        <span className="text-sm font-semibold text-navy">{stepText}</span>
        <button
          type="button"
          onClick={() => setLang(null)}
          className="inline-flex min-h-11 items-center gap-2 text-sm inline-link"
          aria-label={`${t.langSelect}: ${languages.find((l) => l.id === lang)?.label}`}
        >
          <Globe size={16} aria-hidden="true" />
          {languages.find((l) => l.id === lang)?.label}
        </button>
      </FormProgress>

      <div ref={cardRef} tabIndex={-1} className="mt-8 outline-none">
        <p className="sr-only" role="status">{stepText}</p>
        {selectedProfile && step === entryStep && (
          <p className="mb-6 text-body-sm text-slate">
            <span className="block font-semibold text-navy">
              <bdi lang="de">
                {selectedProfile.title}
                {'\u00a0· '}
                {selectedProfile.region}
              </bdi>
            </span>
            {/* Was mit der Stelle schon beantwortet ist; „Zurück“ führt zu diesen Fragen. */}
            {step > 1 && `${[t.jobTypes.vollzeit.title, step > 2 && t.departments[selectedProfile.department].title].filter(Boolean).join(' · ')}. `}
            {t.profileNote}
          </p>
        )}

        {step === 1 && (
          <div key="step1">
            <h1 className="display-md text-navy">{t.step1Title}</h1>
            <p className="mt-2 text-slate">{t.subtitle}</p>
            <div className="mt-6 grid gap-2.5">
              {[
                { id: 'vollzeit', ...t.jobTypes.vollzeit, value: translations.de.jobTypes.vollzeit.title },
                { id: 'teilzeit', ...t.jobTypes.teilzeit, value: translations.de.jobTypes.teilzeit.title },
                { id: 'minijob', ...t.jobTypes.minijob, value: translations.de.jobTypes.minijob.title },
              ].map((item) => (
                <Option
                  key={item.id}
                  title={item.title}
                  desc={item.desc}
                  active={data.jobType === item.value}
                  onClick={() => {
                    // Gespeichert wird immer die deutsche Bezeichnung – die
                    // Sprache steht separat im Datensatz, das Team liest Deutsch.
                    updateData({ jobType: item.value });
                    nextStep();
                  }}
                />
              ))}
            </div>
            {data.jobType && <div className="mt-8 grid sm:flex">{next(nextStep)}</div>}
          </div>
        )}

        {step === 2 && (
          <div key="step2">
            <h1 className="display-md text-navy">{t.step2Title}</h1>
            <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
              {[
                { id: 'unterhalt', ...t.departments.unterhalt, value: translations.de.departments.unterhalt.title },
                { id: 'glas', ...t.departments.glas, value: translations.de.departments.glas.title },
                { id: 'bau', ...t.departments.bau, value: translations.de.departments.bau.title },
                { id: 'sonder', ...t.departments.sonder, value: translations.de.departments.sonder.title },
                { id: 'hausmeister', ...t.departments.hausmeister, value: translations.de.departments.hausmeister.title },
                { id: 'gruenpflege', ...t.departments.gruenpflege, value: translations.de.departments.gruenpflege.title },
                { id: 'leitung', ...t.departments.leitung, value: translations.de.departments.leitung.title },
              ].map((item) => (
                <Option
                  key={item.id}
                  title={item.title}
                  desc={item.desc}
                  active={data.department === item.value}
                  onClick={() => {
                    updateData({ department: item.value });
                    nextStep();
                  }}
                />
              ))}
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              {data.department && next(nextStep)}
              {back}
            </div>
          </div>
        )}

        {step === 3 && (
          <div key="step3">
            <h1 className="display-md text-navy">{t.step3Title}</h1>
            <p className="mt-2 text-slate">{t.step3Subtitle}</p>

            {/* Ein Datum in der Vergangenheit beanstandet der Browser selbst, in der Sprache des Geräts. */}
            <form onSubmit={leaveStep3} className="mt-6 space-y-7">
              <Question id="career-experience" legend={t.experienceLabel} error={openQuestion === 'experience' && !data.experience ? t.chooseOne : undefined}>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {[
                    { value: 'Ja', label: t.expYes },
                    { value: 'Quereinsteiger', label: t.expNo },
                  ].map((item) => (
                    <button
                      key={item.value}
                      type="button"
                      aria-pressed={data.experience === item.value}
                      onClick={() => updateData({ experience: item.value })}
                      className={choiceClasses(data.experience === item.value, 'font-medium text-navy')}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </Question>

              <Question id="career-start" legend={t.startLabel} error={openQuestion === 'start' && !data.startDate ? t.chooseOne : undefined}>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  <button
                    type="button"
                    aria-pressed={data.startDate === 'Sofort'}
                    onClick={() => updateData({ startDate: 'Sofort' })}
                    className={choiceClasses(data.startDate === 'Sofort', 'font-medium text-navy')}
                  >
                    {t.startNow}
                  </button>
                  <div className="relative">
                    <input
                      type="date"
                      min={today}
                      value={hasDate ? data.startDate : ''}
                      onChange={(e) => updateData({ startDate: e.target.value })}
                      aria-label={t.startFrom}
                      // block statt flex: Sonst rückt Chrome das Kalendersymbol in die Beschriftung.
                      className={choiceClasses(hasDate, cn('peer block font-medium', hasDate ? 'text-navy' : 'text-transparent focus:text-navy'))}
                    />
                    {/* Native Date-Inputs zeigen keinen Placeholder — dieses Label
                        überlagert das leere Feld und verschwindet bei Fokus (Chromium
                        rendert getippte Segmente sonst unsichtbar) oder gewähltem Datum. */}
                    {!hasDate && (
                      <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 start-4 flex items-center font-medium text-navy peer-focus:hidden rtl:start-12">
                        {t.startFrom}
                      </span>
                    )}
                  </div>
                </div>
              </Question>

              <Question id="career-mobility" legend={t.mobilityLabel} error={openQuestion === 'mobility' && !data.mobility ? t.chooseOne : undefined}>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {[
                    { label: t.mobAuto, value: translations.de.mobAuto },
                    { label: t.mobPublic, value: translations.de.mobPublic },
                    { label: t.mobOnlyIn, value: NEARBY_ONLY },
                  ].map((item) => (
                    <label key={item.value} className={choiceClasses(data.mobility === item.value, 'relative font-medium text-navy has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-(--focus-ring)')}>
                      <input
                        type="radio"
                        name="mobility"
                        value={item.value}
                        checked={data.mobility === item.value}
                        onChange={() => updateData({ mobility: item.value })}
                        className="absolute inset-0 m-0 h-full w-full scroll-mt-20 cursor-pointer opacity-0"
                      />
                      {item.label}
                    </label>
                  ))}
                </div>
                {data.mobility === NEARBY_ONLY && (
                  <TextField
                    id="career-location"
                    name="location"
                    label={t.locationLabel}
                    aria-required
                    error={openQuestion === 'location' && !data.location.trim() ? t.fillIn : undefined}
                    maxLength={160}
                    autoComplete="address-level2"
                    value={data.location}
                    onChange={(location) => updateData({ location })}
                    className="mt-4"
                  />
                )}
              </Question>

              <div className="flex flex-col gap-3 pt-1 sm:flex-row">
                {next()}
                {back}
              </div>
            </form>
          </div>
        )}

        {step === 4 && (
          <div key="step4">
            <h1 className="display-md text-navy">{t.step4Title}</h1>

            <form noValidate onSubmit={handleSubmit} className="relative mt-6 space-y-5" aria-busy={isSubmitting}>
              <Honeypot id="career-website" value={honeypot} onChange={setHoneypot} />
              <TextField id="career-name" name="name" label={t.nameLabel} required autoComplete="name" error={missingText(data.name)} value={data.name} onChange={(name) => updateData({ name })} />
              <TextField
                id="career-phone"
                name="phone"
                label={t.phoneLabel}
                required
                type="tel"
                autoComplete="tel"
                error={phoneRejected ? t.phoneInvalid : missingText(data.phone)}
                value={data.phone}
                onChange={(phone) => {
                  setPhoneRejected(false);
                  updateData({ phone });
                }}
              />

              <div className={choiceClasses(data.whatsappOptIn, 'relative items-start has-focus-visible:ring-4 has-focus-visible:ring-accent/25')}>
                <input
                  id="career-whatsapp"
                  type="checkbox"
                  checked={data.whatsappOptIn}
                  onChange={(e) => updateData({ whatsappOptIn: e.target.checked })}
                  aria-describedby="career-whatsapp-help"
                  className="relative z-10 mt-0.5 h-5 w-5 shrink-0 cursor-pointer accent-accent"
                />
                <span>
                  {/* Das ganze Feld ist Trefferfläche. */}
                  <label htmlFor="career-whatsapp" className="font-medium text-navy after:absolute after:inset-0 after:cursor-pointer">
                    {t.whatsappLabel}
                  </label>
                  <span id="career-whatsapp-help" className="mt-0.5 block text-sm text-slate">
                    {t.whatsappDesc}
                  </span>
                </span>
              </div>

              <p className="text-sm leading-relaxed text-slate">
                {t.privacyNotice}{' '}
                <Link to="/datenschutz" target="_blank" rel="noopener noreferrer" className="inline-link">
                  {t.privacyLink}
                </Link>
              </p>

              {submitError && <FormError code={submitErrorCode} detail={submitErrorDetail}>{t.submitErrorText}</FormError>}

              <div className="flex flex-col gap-3 pt-3 sm:flex-row">
                <Button type="submit" size="lg" aria-disabled={isSubmitting} className="sm:min-w-64">
                  {isSubmitting && <Loader2 size={18} className="animate-spin" aria-hidden="true" />}
                  {t.submit}
                </Button>
                {back}
              </div>
            </form>
          </div>
        )}
      </div>
    </>,
  );
}

/** Auswahl, die sofort zum nächsten Schritt führt. */
function Option({ title, desc, active, onClick }: { title: string; desc: string; active: boolean; onClick: () => void }) {
  return (
    <button type="button" aria-pressed={active} aria-label={`${title}: ${desc}`} onClick={onClick} className={choiceClasses(active)}>
      <span className="min-w-0">
        <span className="block font-semibold text-navy">{title}</span>
        <span className="block text-sm text-slate">{desc}</span>
      </span>
      <ChoiceMark kind="next" active={active} />
    </button>
  );
}
