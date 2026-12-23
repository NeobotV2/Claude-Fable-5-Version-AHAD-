import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { useState, useEffect, useCallback, useRef } from 'react';
import { ArrowRight, ChevronDown, Menu, X, Phone } from 'lucide-react';
import Logo from '@/components/Logo';
import ButtonLink, { buttonClasses } from '@/components/ui/Button';
import { SITE, WHATSAPP_HREF } from '@/lib/site';

interface SubLink {
  name: string;
  href: string;
  description?: string;
}

interface NavItem {
  name: string;
  href: string;
  mega?: boolean;
  align?: 'left' | 'right';
  sublinks?: SubLink[];
  extraLinks?: SubLink[];
}

const navLinks: NavItem[] = [
  {
    name: 'Leistungen',
    href: '/leistungen',
    mega: true,
    sublinks: [
      { name: 'Unterhaltsreinigung', href: '/leistungen/unterhaltsreinigung', description: 'Büros und Objekte nach festem Plan' },
      { name: 'Industriereinigung', href: '/leistungen/industrie-produktionsreinigung', description: 'Reinigung im laufenden Betrieb' },
      { name: 'Glas- & Fassadenreinigung', href: '/leistungen/glas-fassadenreinigung', description: 'Werterhalt der Gebäudehülle' },
      { name: 'Baureinigung', href: '/leistungen/baureinigung', description: 'Termingerechte Übergaben' },
      { name: 'Medizintechnik & Reinraum', href: '/leistungen/medizintechnik-reinigung', description: 'Mit Nachweisen für Audits' },
      { name: 'Sonderreinigung', href: '/leistungen/sonderreinigung-stillstandsservice', description: 'Grundreinigung & Stillstand' },
      { name: 'Winterdienst & Hausmeister', href: '/leistungen/winterdienst-hausmeisterservice', description: 'Räumen, Streuen, Objektbetreuung' },
      { name: 'Küchenabluftreinigung', href: '/leistungen/kuechenabluftreinigung-vdi-2052', description: 'Nach VDI 2052, mit Nachweis' },
    ],
    extraLinks: [
      { name: 'Maschinenreinigung', href: '/leistungen/maschinenreinigung' },
      { name: 'Teppichreinigung', href: '/leistungen/teppichreinigung' },
    ],
  },
  {
    name: 'Branchen',
    href: '/branchen',
    sublinks: [
      { name: 'Industrie & Produktion', href: '/branchen/industrie-produktion', description: 'Im laufenden Schichtbetrieb' },
      { name: 'Medizintechnik', href: '/branchen/medizintechnik', description: 'Reinigung nach Ihren SOPs' },
      { name: 'Büro & Verwaltung', href: '/branchen/buero-verwaltung', description: 'Diskrete Standards im Alltag' },
      { name: 'Gewerbeobjekte', href: '/branchen/gewerbeobjekte', description: 'Große Flächen nach festem Plan' },
      { name: 'Hotellerie & Objektbetrieb', href: '/branchen/hotellerie-objektbetrieb', description: 'Abgestimmt auf den Gästebetrieb' },
    ],
  },
  { name: 'AHAD System', href: '/ahad-system' },
  { name: 'Referenzen', href: '/referenzen' },
  {
    name: 'Unternehmen',
    href: '/unternehmen',
    align: 'right',
    sublinks: [
      { name: 'Über uns', href: '/unternehmen', description: 'Inhabergeführt seit 2015' },
      { name: 'Standorte', href: '/standorte', description: 'VS, Stuttgart & Bodenseeregion' },
      { name: 'Karriere', href: '/karriere', description: 'Jobs ohne Lebenslauf in 11 Sprachen' },
      { name: 'Fachwissen', href: '/fachwissen', description: 'Leitfäden für Einkauf & Betrieb' },
      { name: 'Aktuelles', href: '/aktuelles', description: 'Meldungen & Güntzel-Fortführung' },
    ],
  },
  { name: 'Kontakt', href: '/kontakt' },
];

function isSubLinkActive(pathname: string, subHref: string, parentHref: string): boolean {
  if (subHref === parentHref) return pathname === subHref;
  return pathname === subHref || pathname.startsWith(`${subHref}/`);
}

function isNavItemActive(pathname: string, link: NavItem): boolean {
  if (link.href !== '/' && (pathname === link.href || pathname.startsWith(`${link.href}/`))) {
    return true;
  }
  if (link.sublinks?.some((sub) => isSubLinkActive(pathname, sub.href, link.href))) {
    return true;
  }
  if (link.extraLinks?.some((sub) => isSubLinkActive(pathname, sub.href, link.href))) {
    return true;
  }
  return false;
}

/**
 * Header — eine ruhige weiße Leiste: Logo, Navigation, Telefon, Anfrage.
 * Bewusst immer hell, damit das farbige Markenlogo auf jeder Seite korrekt
 * steht. Feste Höhe 64px (h-16); die Seiten-Heros rechnen mit pt-16.
 */
export default function Header() {
  const location = useLocation();
  const isOfferPage = location.pathname.replace(/\/$/, '') === '/angebot';
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mobileActiveDropdown, setMobileActiveDropdown] = useState<string | null>(null);
  const headerChromeRef = useRef<HTMLDivElement>(null);
  const mobileDialogRef = useRef<HTMLDivElement>(null);
  const mobileCloseRef = useRef<HTMLButtonElement>(null);
  const mobileMenuTriggerRef = useRef<HTMLButtonElement>(null);
  const restoreFocusOnCloseRef = useRef(true);
  const desktopToggleRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const hoverCloseTimerRef = useRef<number | null>(null);

  const clearHoverCloseTimer = useCallback(() => {
    if (hoverCloseTimerRef.current !== null) {
      window.clearTimeout(hoverCloseTimerRef.current);
      hoverCloseTimerRef.current = null;
    }
  }, []);

  const openDesktopDropdown = useCallback((name: string) => {
    clearHoverCloseTimer();
    setActiveDropdown(name);
  }, [clearHoverCloseTimer]);

  const closeDesktopDropdownImmediate = useCallback(() => {
    clearHoverCloseTimer();
    setActiveDropdown(null);
  }, [clearHoverCloseTimer]);

  const scheduleCloseDesktopDropdown = useCallback(() => {
    clearHoverCloseTimer();
    hoverCloseTimerRef.current = window.setTimeout(() => {
      setActiveDropdown(null);
      hoverCloseTimerRef.current = null;
    }, 130);
  }, [clearHoverCloseTimer]);

  useEffect(() => () => clearHoverCloseTimer(), [clearHoverCloseTimer]);

  const openMobileMenu = () => {
    restoreFocusOnCloseRef.current = true;
    const currentGroup = navLinks.find((item) => item.sublinks && isNavItemActive(location.pathname, item));
    setMobileActiveDropdown(currentGroup?.name ?? null);
    setIsMobileMenuOpen(true);
  };

  // useCallback: stabile Referenz, damit die Effekte unten sie sauber als
  // Dependency führen können, ohne bei jedem Render neu zu laufen.
  const closeMobileMenu = useCallback(() => {
    setIsMobileMenuOpen(false);
    setMobileActiveDropdown(null);
  }, []);

  const closeMobileMenuForNavigation = useCallback(() => {
    restoreFocusOnCloseRef.current = false;
    closeMobileMenu();
  }, [closeMobileMenu]);

  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const bodyOverflow = document.body.style.overflow;
    const menuTrigger = mobileMenuTriggerRef.current;
    const backgroundElements = [
      headerChromeRef.current,
      document.querySelector<HTMLElement>('#main-content'),
      document.querySelector<HTMLElement>('footer'),
      ...document.querySelectorAll<HTMLElement>('.skip-link, [data-page-action]'),
    ].filter((element): element is HTMLElement => Boolean(element));
    const previousStates = backgroundElements.map((element) => ({
      element,
      inert: element.inert,
      ariaHidden: element.getAttribute('aria-hidden'),
    }));

    document.body.style.overflow = 'hidden';
    backgroundElements.forEach((element) => {
      element.inert = true;
      element.setAttribute('aria-hidden', 'true');
    });

    const getFocusableElements = () =>
      Array.from(
        mobileDialogRef.current?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        ) ?? []
      ).filter((element) => !element.hasAttribute('hidden'));

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeMobileMenu();
        return;
      }
      if (event.key !== 'Tab') return;

      const focusable = getFocusableElements();
      if (focusable.length === 0) {
        event.preventDefault();
        mobileDialogRef.current?.focus();
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    const focusFrame = window.requestAnimationFrame(() => mobileCloseRef.current?.focus());

    return () => {
      window.cancelAnimationFrame(focusFrame);
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = bodyOverflow;
      previousStates.forEach(({ element, inert, ariaHidden }) => {
        element.inert = inert;
        if (ariaHidden === null) element.removeAttribute('aria-hidden');
        else element.setAttribute('aria-hidden', ariaHidden);
      });
      if (restoreFocusOnCloseRef.current) {
        window.requestAnimationFrame(() => menuTrigger?.focus());
      }
    };
  }, [isMobileMenuOpen, closeMobileMenu]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024 && isMobileMenuOpen) closeMobileMenu();
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isMobileMenuOpen, closeMobileMenu]);

  // Escape und ein Tipp daneben schließen das Menü auch dann, wenn der Fokus
  // nicht darin liegt (mit der Maus oder per Berührung geöffnet).
  useEffect(() => {
    if (!activeDropdown) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeDesktopDropdownImmediate();
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!headerChromeRef.current?.contains(event.target as Node)) closeDesktopDropdownImmediate();
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [activeDropdown, closeDesktopDropdownImmediate]);

  // Bei Routenwechsel Menü schließen
  useEffect(() => {
    restoreFocusOnCloseRef.current = false;
    closeMobileMenu();
    closeDesktopDropdownImmediate();
  }, [location.pathname, closeMobileMenu, closeDesktopDropdownImmediate]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div ref={headerChromeRef}>
        {/* Hauptleiste — immer weiß, Logo in Markenfarben */}
        <div className="bg-white border-b border-line">
          <nav className="flex justify-between items-center gap-2 xl:gap-3 px-4 sm:px-6 lg:px-4 xl:px-6 2xl:px-8 h-16 w-full max-w-7xl mx-auto">
            <Logo size={34} className="shrink-0" />

            <div className="hidden lg:flex items-stretch h-full">
              {navLinks.map((link, index) => {
                const groupActive = isNavItemActive(location.pathname, link);
                const exactActive = location.pathname === link.href;
                return (
                  <div
                    key={link.name}
                    className="relative flex items-stretch"
                    // Nur für die Maus: Bei Berührung simuliert der Browser „Maus verlässt
                    // das Element“ und das Menü ginge sofort wieder zu.
                    onPointerEnter={(event) => event.pointerType === 'mouse' && link.sublinks && openDesktopDropdown(link.name)}
                    onPointerLeave={(event) => event.pointerType === 'mouse' && scheduleCloseDesktopDropdown()}
                    onBlur={(event) => {
                      if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                        closeDesktopDropdownImmediate();
                      }
                    }}
                    onKeyDown={(event) => {
                      if (event.key === 'Escape' && activeDropdown === link.name) {
                        event.preventDefault();
                        closeDesktopDropdownImmediate();
                        desktopToggleRefs.current[link.name]?.focus();
                      }
                    }}
                  >
                    <div
                      className={cn(
                        'relative flex items-stretch text-sm xl:text-nav font-medium transition-colors',
                        groupActive
                          ? 'text-accent font-semibold after:absolute after:inset-x-1.5 xl:after:inset-x-2 2xl:after:inset-x-2.5 after:bottom-0 after:h-0.5 after:bg-accent'
                          : 'text-ink hover:text-accent',
                      )}
                    >
                      <Link
                        to={link.href}
                        aria-current={exactActive ? 'page' : undefined}
                        className={cn(
                          'flex items-center whitespace-nowrap',
                          link.sublinks ? 'pl-1.5 xl:pl-2 2xl:pl-2.5 pr-0.5' : 'px-1.5 xl:px-2 2xl:px-2.5',
                        )}
                      >
                        {link.name}
                      </Link>
                      {link.sublinks && (
                        <button
                          ref={(element) => {
                            desktopToggleRefs.current[link.name] = element;
                          }}
                          type="button"
                          className="flex items-center pl-0.5 pr-1.5 xl:pr-2 2xl:pr-2.5 rounded-r-lg"
                          aria-label={`${link.name}: Untermenü ${activeDropdown === link.name ? 'schließen' : 'öffnen'}`}
                          aria-expanded={activeDropdown === link.name}
                          aria-controls={`desktop-submenu-${index}`}
                          onClick={() =>
                            activeDropdown === link.name
                              ? closeDesktopDropdownImmediate()
                              : openDesktopDropdown(link.name)
                          }
                          onKeyDown={(event) => {
                            if (event.key === 'ArrowDown') {
                              event.preventDefault();
                              openDesktopDropdown(link.name);
                              window.requestAnimationFrame(() => {
                                document.querySelector<HTMLElement>(`#desktop-submenu-${index} a`)?.focus();
                              });
                            }
                          }}
                        >
                          <ChevronDown
                            className={cn('w-3.5 h-3.5 transition-transform duration-150', activeDropdown === link.name && 'rotate-180')}
                            aria-hidden="true"
                          />
                        </button>
                      )}
                    </div>

                    {link.sublinks && activeDropdown === link.name && (
                      <div
                        id={`desktop-submenu-${index}`}
                        onPointerEnter={(event) => event.pointerType === 'mouse' && openDesktopDropdown(link.name)}
                        onPointerLeave={(event) => event.pointerType === 'mouse' && scheduleCloseDesktopDropdown()}
                        className={cn(
                          'absolute top-full bg-white shadow-lifted border border-line overflow-hidden z-50 animate-fade-in',
                          link.mega
                            ? 'left-0 w-[720px]'
                            : link.align === 'right'
                              ? 'right-0 w-72'
                              : 'left-0 w-72',
                        )}
                      >
                        {link.mega ? (
                          <div className="grid grid-cols-[1fr_16.5rem]">
                            {/* Zwei gleich breite Spalten: Name oben, Erläuterung darunter. */}
                            <div className="p-4">
                              <div className="grid grid-cols-2 gap-x-2">
                                {link.sublinks.map((sub) => {
                                  const subActive = isSubLinkActive(location.pathname, sub.href, link.href);
                                  return (
                                    <Link
                                      key={sub.name}
                                      to={sub.href}
                                      aria-current={location.pathname === sub.href ? 'page' : undefined}
                                      onClick={closeDesktopDropdownImmediate}
                                      className={cn(
                                        'group/item block px-3 py-2.5 transition-colors',
                                        subActive ? 'bg-accent/6' : 'hover:bg-paper',
                                      )}
                                    >
                                      <span
                                        className={cn(
                                          'block text-nav font-semibold whitespace-nowrap transition-colors',
                                          subActive ? 'text-accent' : 'text-navy group-hover/item:text-accent',
                                        )}
                                      >
                                        {sub.name}
                                      </span>
                                      <span className="block mt-0.5 text-caption text-slate">{sub.description}</span>
                                    </Link>
                                  );
                                })}
                              </div>
                              <div className="mt-2 mx-3 pt-3 border-t border-line flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                                <Link
                                  to={link.href}
                                  aria-current={location.pathname === link.href ? 'page' : undefined}
                                  onClick={closeDesktopDropdownImmediate}
                                  className="text-link text-nav"
                                >
                                  Alle Leistungen im Überblick
                                  <ArrowRight size={15} aria-hidden="true" />
                                </Link>
                                {link.extraLinks && (
                                  <span className="flex items-center gap-2 text-caption text-slate">
                                    <span>Spezial:</span>
                                    {link.extraLinks.map((extra, extraIdx) => (
                                      <span key={extra.href} className="inline-flex items-center gap-2">
                                        {extraIdx > 0 && <span aria-hidden="true">·</span>}
                                        <Link
                                          to={extra.href}
                                          aria-current={location.pathname === extra.href ? 'page' : undefined}
                                          onClick={closeDesktopDropdownImmediate}
                                          className={cn(
                                            'font-semibold hover:text-accent transition-colors',
                                            location.pathname === extra.href ? 'text-accent underline underline-offset-4' : 'text-navy',
                                          )}
                                        >
                                          {extra.name}
                                        </Link>
                                      </span>
                                    ))}
                                  </span>
                                )}
                              </div>
                            </div>
                            <div className="bg-navy text-white p-6 flex flex-col justify-between gap-5">
                              <div>
                                <span className="eyebrow text-mint mb-2">In drei Schritten</span>
                                <p className="font-semibold text-lead leading-snug">
                                  Anforderungen klären, Besichtigung, Festpreisangebot.
                                </p>
                                <ol className="mt-4 space-y-1.5 text-caption text-ondark/85">
                                  <li>1. Objekt &amp; Umfang kurz angeben</li>
                                  <li>2. Kostenlose Besichtigung vor Ort</li>
                                  <li>3. Verbindliches Angebot mit LV</li>
                                </ol>
                              </div>
                              <div className="space-y-3">
                                <ButtonLink
                                  to="/angebot"
                                  variant="mint"
                                  arrow
                                  onClick={closeDesktopDropdownImmediate}
                                  className="w-full whitespace-nowrap px-3 py-2.5 text-sm"
                                >
                                  Besichtigung anfragen
                                </ButtonLink>
                                <a
                                  href={SITE.phoneHref}
                                  className="inline-flex items-center gap-2 text-caption font-semibold text-ondark hover:text-mint transition-colors"
                                >
                                  <Phone size={14} aria-hidden="true" />
                                  {SITE.phone}
                                </a>
                              </div>
                            </div>
                          </div>
                        ) : (
                          <div className="py-2">
                            {link.sublinks.map((sub) => {
                              const subActive = isSubLinkActive(location.pathname, sub.href, link.href);
                              return (
                                <Link
                                  key={sub.name}
                                  to={sub.href}
                                  aria-current={location.pathname === sub.href ? 'page' : undefined}
                                  onClick={closeDesktopDropdownImmediate}
                                  className={cn(
                                    'group/sub block px-5 py-2.5 transition-colors',
                                    subActive ? 'bg-accent/6' : 'hover:bg-paper',
                                  )}
                                >
                                  <span
                                    className={cn(
                                      'block text-nav font-semibold transition-colors',
                                      subActive ? 'text-accent' : 'text-navy group-hover/sub:text-accent',
                                    )}
                                  >
                                    {sub.name}
                                  </span>
                                  {sub.description && (
                                    <span className="block text-caption text-slate mt-0.5">{sub.description}</span>
                                  )}
                                </Link>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="flex items-center gap-1.5 xl:gap-2.5 shrink-0">
              <a
                href={SITE.phoneHref}
                className="hidden xl:flex items-center gap-1.5 flex-shrink-0 whitespace-nowrap font-semibold text-nav text-navy hover:text-accent transition-colors mr-0.5"
              >
                <Phone size={15} aria-hidden="true" />
                {SITE.phone}
              </a>
              {/* Bis xl gibt es keine ausgeschriebene Nummer – das Icon bleibt deshalb
                  auch auf lg-Breiten sichtbar (die Sticky-Leiste endet dort). */}
              <a
                href={SITE.phoneHref}
                className="xl:hidden p-1.5 text-navy hover:text-accent transition-colors"
                aria-label={`Anrufen: ${SITE.phone}`}
                title={SITE.phone}
              >
                <Phone size={19} aria-hidden="true" />
              </a>

              {/* Im Anfrageformular würde der Knopf auf Schritt 1 zurückwerfen. */}
              {!isOfferPage && (
                <ButtonLink to="/angebot" arrow className="hidden sm:inline-flex flex-shrink-0 whitespace-nowrap px-2.5 xl:px-3.5 py-2 xl:py-2.5 text-sm xl:text-nav">
                  Besichtigung anfragen
                </ButtonLink>
              )}

              <button
                ref={mobileMenuTriggerRef}
                type="button"
                className="lg:hidden p-2.5 text-navy hover:text-accent transition-colors"
                onClick={isMobileMenuOpen ? closeMobileMenu : openMobileMenu}
                aria-label={isMobileMenuOpen ? 'Menü schließen' : 'Menü öffnen'}
                aria-haspopup="dialog"
                aria-expanded={isMobileMenuOpen}
                aria-controls="mobile-navigation-dialog"
              >
                {isMobileMenuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
              </button>
            </div>
          </nav>
        </div>
      </div>

      {/* Mobile-Menü */}
      {isMobileMenuOpen && (
        <>
          <div
            className="fixed inset-0 bg-navy/60 z-[60] lg:hidden animate-fade-in"
            onClick={closeMobileMenu}
            aria-hidden="true"
          />
          <div
            ref={mobileDialogRef}
            id="mobile-navigation-dialog"
            role="dialog"
            aria-modal="true"
            aria-label="Hauptnavigation"
            tabIndex={-1}
            className="fixed inset-y-0 right-0 h-dvh w-[88%] max-w-sm bg-white z-[70] lg:hidden shadow-lifted flex flex-col animate-slide-in-right"
          >
            <div className="flex items-center justify-between px-6 h-16 border-b border-line flex-shrink-0">
              <Logo size={34} onClick={closeMobileMenuForNavigation} />
              <button
                ref={mobileCloseRef}
                type="button"
                onClick={closeMobileMenu}
                className="p-2 text-slate hover:text-navy hover:bg-paper rounded-lg transition-colors"
                aria-label="Menü schließen"
              >
                <X size={24} aria-hidden="true" />
              </button>
            </div>

            <div className="flex-grow overflow-y-auto overscroll-contain px-6 py-3">
              <div className="flex flex-col">
                {navLinks.map((link, i) => {
                  const groupActive = isNavItemActive(location.pathname, link);
                  return (
                    <div key={link.name} className="flex flex-col border-b border-line last:border-0">
                      {link.sublinks ? (
                        <button
                          type="button"
                          onClick={() => setMobileActiveDropdown(mobileActiveDropdown === link.name ? null : link.name)}
                          className={cn(
                            'text-lg font-semibold tracking-tight py-3.5 text-left flex justify-between items-center',
                            groupActive ? 'text-accent' : 'text-navy',
                          )}
                          aria-expanded={mobileActiveDropdown === link.name}
                          aria-controls={`mobile-submenu-${i}`}
                        >
                          {link.name}
                          <ChevronDown
                            className={cn(
                              'w-5 h-5 transition-transform duration-200 text-slate',
                              mobileActiveDropdown === link.name && 'rotate-180',
                            )}
                            aria-hidden="true"
                          />
                        </button>
                      ) : (
                        <Link
                          to={link.href}
                          aria-current={location.pathname === link.href ? 'page' : undefined}
                          className={cn(
                            'text-lg font-semibold tracking-tight py-3.5',
                            groupActive ? 'text-accent' : 'text-navy',
                          )}
                          onClick={closeMobileMenuForNavigation}
                        >
                          {link.name}
                        </Link>
                      )}

                      {link.sublinks && mobileActiveDropdown === link.name && (
                        <div id={`mobile-submenu-${i}`} className="overflow-hidden">
                          <div className="flex flex-col pb-3">
                            {link.href !== '/unternehmen' && (
                              <Link
                                to={link.href}
                                aria-current={location.pathname === link.href ? 'page' : undefined}
                                className={cn(
                                  'px-4 py-2.5 text-sm font-semibold mb-1',
                                  location.pathname === link.href
                                    ? 'bg-accent/10 text-accent'
                                    : 'text-accent bg-paper',
                                )}
                                onClick={closeMobileMenuForNavigation}
                              >
                                {link.name}: Übersicht
                              </Link>
                            )}
                            {link.sublinks.map((sub) => {
                              const subActive = isSubLinkActive(location.pathname, sub.href, link.href);
                              return (
                                <Link
                                  key={sub.name}
                                  to={sub.href}
                                  aria-current={location.pathname === sub.href ? 'page' : undefined}
                                  className={cn(
                                    'px-4 py-2.5 text-body-sm transition-colors',
                                    subActive
                                      ? 'bg-accent/8 text-accent font-semibold'
                                      : 'font-medium text-ink hover:text-accent',
                                  )}
                                  onClick={closeMobileMenuForNavigation}
                                >
                                  {sub.name}
                                </Link>
                              );
                            })}
                            {link.extraLinks?.map((extra) => {
                              const extraActive = isSubLinkActive(location.pathname, extra.href, link.href);
                              return (
                                <Link
                                  key={extra.name}
                                  to={extra.href}
                                  aria-current={location.pathname === extra.href ? 'page' : undefined}
                                  className={cn(
                                    'px-4 py-2.5 text-body-sm transition-colors',
                                    extraActive
                                      ? 'bg-accent/8 text-accent font-semibold'
                                      : 'font-medium text-slate hover:text-accent',
                                  )}
                                  onClick={closeMobileMenuForNavigation}
                                >
                                  {extra.name}
                                </Link>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] border-t border-line flex-shrink-0 space-y-3">
              {!isOfferPage && (
                <ButtonLink to="/angebot" size="lg" arrow className="w-full" onClick={closeMobileMenuForNavigation}>
                  Besichtigung anfragen
                </ButtonLink>
              )}
              <a href={SITE.phoneHref} className={buttonClasses('outline', 'lg', 'w-full')}>
                <Phone size={16} aria-hidden="true" />
                {SITE.phone}
              </a>
              <div className="flex items-center justify-center gap-3 text-caption text-slate pt-0.5">
                <a
                  href={WHATSAPP_HREF}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-accent hover:underline underline-offset-4"
                >
                  WhatsApp
                </a>
                <span aria-hidden="true">·</span>
                <span>{SITE.hours}</span>
              </div>
            </div>
          </div>
        </>
      )}
    </header>
  );
}
