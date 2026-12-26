/* global document, window, Element */
/**
 * Merkt sich einen Tipp auf eine Auswahl, solange die Seite noch lädt.
 *
 * Die Formularseiten sind vorgerendert: Die Kacheln sind zu sehen, bevor das
 * Formular darauf reagieren kann. Ohne dieses Skript ginge ein früher Tipp
 * verloren. Das Formular holt ihn beim Start ab (src/lib/early-tap.ts) und
 * schaltet das Skript damit ab. Eingebunden wird es nur auf Seiten mit
 * data-early-tap (scripts/prerender.mjs); als eigene Datei, weil die
 * Sicherheitsregel keine eingebetteten Skripte erlaubt.
 */
(function () {
  // Das Formular war schneller: nichts mehr zu tun.
  if (window.__earlyTap) return;

  var marked = null;
  var tap = { value: '', stop: stop };

  function onClick(event) {
    var target = event.target instanceof Element ? event.target.closest('[data-early-tap]') : null;
    if (!target) return;
    if (marked) marked.removeAttribute('data-tapped');
    target.setAttribute('data-tapped', '');
    marked = target;
    tap.value = target.getAttribute('data-early-tap') || '';
  }

  function stop() {
    document.removeEventListener('click', onClick, true);
  }

  document.addEventListener('click', onClick, true);
  window.__earlyTap = tap;
})();
