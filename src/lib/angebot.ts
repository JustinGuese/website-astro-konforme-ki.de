/**
 * Zentrales Angebotsmodell von konforme-ki.de nach der Repositionierung vom
 * 2026-12-01: „Aus Ihrer ChatGPT-Rechnung wird Ihre eigene KI.“
 *
 * Drei aufeinander aufbauende Schritte statt getrennter Produkte:
 *   01 Konform werden   — bestehende KI-Aufrufe über das deutsche Gateway
 *   02 Eigenes Modell   — EU-Training auf eigenen Daten (Opt-in), geprüft auf eigenen Testfällen
 *   03 Behalten         — Betrieb auf deutscher Hardware oder Download der Gewichte
 *
 * Harte Text-Leitplanken (gelten für jede Änderung an dieser Datei):
 * - Keine erfundenen Zahlen: keine Prozentangaben zur Ersparnis, keine
 *   Benchmark- oder Eval-Werte, keine Latenzen, keine Kundenzahlen. Preis-
 *   aussagen bleiben bei Schritt 01 auf realen Werten („ab €0“) und bei
 *   Schritt 02/03 auf „auf Anfrage“.
 * - Unfertiges bleibt Pilot: Schritt 02 und 03 befinden sich im Pilotprogramm
 *   (status: 'pilot', niemals 'verfuegbar' oder „sofort“).
 * - Kein Destillations-Versprechen: Training erfolgt ausschließlich auf
 *   eigenen Daten, Aufgaben und freigegebenen Beispielen des Kunden —
 *   niemals auf fremden Modellantworten entgegen den Bedingungen Dritter.
 * - Trainingsdaten sind Opt-in: ohne ausdrückliche Freigabe werden Inhalte
 *   weder gespeichert noch für ein Training verwendet.
 * - Wettbewerber nur als Kategorien („US-Fine-Tuning-Plattformen“, „große
 *   Clouds“), keine konkreten Anbieternamen außer dem Markenhinweis zu MOTTO.
 * - „Nachweis“ ist ausschließlich ein Gattungsbegriff (der Nachweis), niemals
 *   ein Produkt- oder Firmenname. Keine Rechtsberatung im Einzelfall (RDG).
 * - Deutsche Fassung (reine Daten ohne DOM-Zugriff); englisches Pendant: src/lib/en/angebot.ts.
 */

export const MOTTO = 'Aus Ihrer ChatGPT-Rechnung wird Ihre eigene KI.';
export const MOTTO_NEUTRAL = 'Aus Ihrer KI-Rechnung wird Ihre eigene KI.';
export const MOTTO_KURZ = 'Hören Sie auf, KI zu mieten. Besitzen Sie sie.';
export const MARKEN_HINWEIS =
  'ChatGPT ist eine Marke der OpenAI, L.L.C. konforme-ki.de steht in keiner Verbindung zu OpenAI.';

export const PILOT_HREF = '/kontakt?interesse=eigenmodell';
export const PILOT_CTA = 'Pilotprojekt anfragen';
export const START_HREF = '/deutschland-inferenz#zugang';
export const START_CTA = 'Kostenlos konform starten';

export interface Schritt {
  nummer: '01' | '02' | '03';
  id: string;
  titel: string;
  kurz: string;
  punkte: string[];
  status: 'verfuegbar' | 'pilot';
  preis: string;
}

export const SCHRITTE: Schritt[] = [
  {
    nummer: '01',
    id: 'konform',
    titel: 'Konform werden',
    kurz: 'Ihre bestehenden KI-Aufrufe laufen über unser deutsches Gateway — nur die base_url ändern, vom ersten Tag an mit AVV, Unterlagen und hash-verkettetem Nachweis.',
    punkte: [
      'OpenAI-kompatibler Endpunkt: base_url und Schlüssel tauschen, sonst nichts',
      'Bei Deutschland-Inferenz: keine Speicherung der Inhalte, kein Training auf Ihren Daten',
      'AVV, exportierbarer Nachweis für jede Anfrage, §203-Unterlagen (bei Deutschland-Inferenz)',
    ],
    status: 'verfuegbar',
    preis: 'ab €0',
  },
  {
    nummer: '02',
    id: 'eigenes-modell',
    titel: 'Eigenes Modell',
    kurz: 'Aus Ihren Daten, Ihren Aufgaben und Ihren freigegebenen Beispielen (Opt-in) trainieren wir in der EU ein kleines, offenes Modell — vorab gemessen auf Ihren eigenen Testfällen.',
    punkte: [
      'Trainingsdaten nur nach ausdrücklicher Opt-in-Freigabe aus Ihren Aufgaben',
      'Training in der EU auf einem offenen Basismodell, ohne eigenes ML-Team',
      'Auswertung auf Ihren Testfällen: hält es nicht mit, bleiben Sie beim großen Modell',
    ],
    status: 'pilot',
    preis: 'auf Anfrage',
  },
  {
    nummer: '03',
    id: 'behalten',
    titel: 'Behalten',
    kurz: 'Wir betreiben Ihr Modell auf unserer Hardware in Deutschland — oder Sie laden die Gewichte herunter und betreiben es selbst. Ihre Rechnung pro Anfrage sinkt, weil ein kleines Modell weniger kostet.',
    punkte: [
      'Betrieb auf deutschen Servern oder Download der Modellgewichte als safetensors',
      'Offene Basismodell-Lizenz, eigener Server oder Offline-Box auf Anfrage',
      'Kein Cloud-Lock-in und keine dauerhafte Abhängigkeit von großen Clouds',
    ],
    status: 'pilot',
    preis: 'auf Anfrage',
  },
];

export const LIEFERUMFANG: { schluessel: string; wert: string }[] = [
  { schluessel: 'modellgewichte', wert: 'safetensors (Download für eigenen Betrieb)' },
  { schluessel: 'basismodell_lizenz', wert: 'offenes Modell, z. B. Apache-2.0' },
  { schluessel: 'eval_bericht', wert: 'Auswertung auf Ihren eigenen Testfällen' },
  { schluessel: 'trainingsprotokoll', wert: 'hash-verketteter Nachweis je Trainingslauf' },
  { schluessel: 'betrieb', wert: 'bei uns in Deutschland oder bei Ihnen' },
];
