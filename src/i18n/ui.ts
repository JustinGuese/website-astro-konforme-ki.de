import type { Locale } from './routes';

export interface NavChild {
  href: string;
  label: string;
  kurz: string;
}

export interface NavItem {
  href: string;
  label: string;
  kinder?: NavChild[];
  topEyebrow?: string;
  topLabel?: string;
}

export interface FooterLink {
  href: string;
  label: string;
  contactCta?: string;
}

export interface UiStrings {
  htmlLang: 'de' | 'en';
  ogLocale: 'de_DE' | 'en_US';
  inLanguage: 'de-DE' | 'en-US';
  areaServed: string;
  defaultTitle: string;
  defaultDescription: string;
  siteDescription: string;
  nav: NavItem[];
  headerCta: { href: string; label: string; kurz: string; track: string };
  sticky: { href: string; cta: string; note: string; label: string; hideNear: string[] };
  switcher: {
    ariaLabel: string;
    deLabel: string;
    enLabel: string;
    deTitle: string;
    enTitle: string;
  };
  footer: {
    tagline: string;
    offerHeading: string;
    offerLinks: FooterLink[];
    lawHeading: string;
    lawLinks: FooterLink[];
    guidesHeading: string;
    allGuidesLabel: string;
    legalHeading: string;
    legalLinks: FooterLink[];
    cookieSettings: string;
  };
  cookieBanner: {
    message: string;
    privacyLinkLabel: string;
    acceptLabel: string;
    declineLabel: string;
    regionLabel: string;
  };
  common: {
    view: string;
    read: string;
    germanSuffix: string;
    loading: string;
    received: string;
    pleaseSelect: string;
    optional: string;
    close: string;
    privacyPolicyLabel: string;
    backToHome: string;
    available: string;
    pilot: string;
    step: string;
  };
  forms: {
    emailLabel: string;
    emailPlaceholder: string;
    companyLabel: string;
    companyPlaceholder: string;
    industryLabel: string;
    phoneLabel: string;
    phonePlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    privacyConsentPrefix: string;
    privacyConsentSuffix: string;
    change: string;
    yourSelection: string;
    volumeLabel: string;
    existingAiLabel: string;
    requestKeySubmit: string;
  };
  playground: {
    chatHeading: string;
    demoBadge: string;
    emptyChat: string;
    panelHeading: string;
    exportButton: string;
    emptyPanel: string;
    processing: string;
    modalTitle: string;
    modalNoteBefore: string;
    modalNoteLink: string;
    modalNoteAfter: string;
    statusBlocked: string;
    statusApproved: string;
  };
  checkout: {
    eyebrow: string;
    title: string;
    lead: string;
    selectionLabel: string;
    proceedLabel: string;
    loadingLabel: string;
    stripeNoteBefore: string;
    stripeNoteAfter: string;
    notFoundText: string;
    fallbackCta: string;
  };
}

export const UI: Record<Locale, UiStrings> = {
  de: {
    htmlLang: 'de',
    ogLocale: 'de_DE',
    inLanguage: 'de-DE',
    areaServed: 'Deutschland',
    defaultTitle: 'Aus Ihrer ChatGPT-Rechnung wird Ihre eigene KI. | konforme-ki.de',
    defaultDescription:
      'Erst konform über unser deutsches Gateway, dann Ihr eigenes offenes Modell aus EU-Training — geprüft auf Ihren Testfällen, gehostet in DE oder zum Download.',
    siteDescription:
      'KI für Mandanten- und Patientendaten: Sprachmodell auf Servern in Deutschland, §203-Verschwiegenheitsvereinbarung mit Belehrung, deutsche GmbH ohne US-Muttergesellschaft, Protokoll zu jeder Anfrage.',
    nav: [
      { href: '/#weg', label: 'Ansatz' },
      { href: '/deutschland-inferenz', label: 'Deutschland-Inferenz' },
      { href: '/unterlagen', label: 'Unterlagen' },
      { href: '/preise', label: 'Preise' },
      {
        href: '/ratgeber',
        label: 'Ratgeber',
        topEyebrow: 'Alle Ratgeber',
        topLabel: 'Übersicht ansehen →',
        kinder: [
          { href: '/ratgeber/chatgpt-kanzlei-datenschutz', label: 'ChatGPT in der Kanzlei', kurz: 'Was § 203 StGB Anwälten verbietet' },
          { href: '/ratgeber/chatgpt-steuerberater', label: 'ChatGPT für Steuerberater', kurz: 'Mandantendaten, DSGVO und § 203' },
          { href: '/ratgeber/ki-arztpraxis-datenschutz', label: 'KI in der Arztpraxis', kurz: 'Art. 9 DSGVO und Patientendaten' },
          { href: '/ratgeber/avv-ki-anbieter', label: 'AVV für KI-Anbieter', kurz: 'Was nach Art. 28 DSGVO drinstehen muss' },
          { href: '/ratgeber/verarbeitungsverzeichnis-ki', label: 'KI im Verarbeitungsverzeichnis', kurz: 'Der Art. 30-Eintrag, Feld für Feld' },
          { href: '/ratgeber/dsgvo-konforme-ki-alternativen', label: 'DSGVO-konforme KI-Alternativen', kurz: 'EU-gehostete Modelle im Vergleich' },
        ],
      },
      { href: '/eu-ki-recht', label: 'EU-KI-Recht' },
    ],
    headerCta: {
      href: '/kontakt?interesse=eigenmodell',
      label: 'Pilotprojekt anfragen',
      kurz: 'Anfragen',
      track: 'header',
    },
    sticky: {
      href: '/kontakt?interesse=eigenmodell',
      cta: 'sticky',
      note: 'Hören Sie auf, KI zu mieten. Besitzen Sie sie.',
      label: 'Pilotprojekt anfragen',
      hideNear: ['hero', 'einstieg', 'abschluss', 'zugang'],
    },
    switcher: {
      ariaLabel: 'Sprache wählen',
      deLabel: 'DE',
      enLabel: 'EN',
      deTitle: 'Deutsch',
      enTitle: 'English',
    },
    footer: {
      tagline: 'Deutsches Gateway, EU-Training und Betrieb auf deutschen Servern — ohne eigenes ML-Team.',
      offerHeading: 'Angebot',
      offerLinks: [
        { href: '/#weg', label: 'Ansatz' },
        { href: '/deutschland-inferenz', label: 'Deutschland-Inferenz' },
        { href: '/preise', label: 'Preise' },
        { href: '/playground', label: 'Playground' },
      ],
      lawHeading: 'Recht & Nachweis',
      lawLinks: [
        { href: '/eu-ki-recht', label: 'EU-KI-Recht' },
        { href: '/unterlagen', label: 'Unterlagen' },
        { href: '/kontakt', label: 'Kontakt', contactCta: 'footer' },
      ],
      guidesHeading: 'Ratgeber',
      allGuidesLabel: 'Alle Ratgeber →',
      legalHeading: 'Rechtliches',
      legalLinks: [
        { href: '/impressum', label: 'Impressum' },
        { href: '/datenschutz', label: 'Datenschutzerklärung' },
        { href: '/agb', label: 'AGB' },
        { href: '/rdg-hinweis', label: 'RDG-Hinweis' },
      ],
      cookieSettings: 'Cookie-Einstellungen',
    },
    cookieBanner: {
      message: 'Wir verwenden Cookies für Reichweitenmessung und Werbeanzeigen erst nach Ihrer Zustimmung. Details in unserer',
      privacyLinkLabel: 'Datenschutzerklärung',
      acceptLabel: 'Alle akzeptieren',
      declineLabel: 'Alle ablehnen',
      regionLabel: 'Cookie-Einwilligung',
    },
    common: {
      view: 'Ansehen',
      read: 'Lesen',
      germanSuffix: '',
      loading: 'Lädt …',
      received: 'Angekommen',
      pleaseSelect: 'Bitte wählen',
      optional: '(optional)',
      close: 'Schließen',
      privacyPolicyLabel: 'Datenschutzerklärung',
      backToHome: 'Zur Startseite',
      available: 'Verfügbar',
      pilot: 'Pilot',
      step: 'Schritt',
    },
    forms: {
      emailLabel: 'E-Mail',
      emailPlaceholder: 'sie@unternehmen.de',
      companyLabel: 'Unternehmen',
      companyPlaceholder: 'Name Ihres Unternehmens',
      industryLabel: 'Branche / Berufsgruppe',
      phoneLabel: 'Telefon',
      phonePlaceholder: '+49 …',
      messageLabel: 'Nachricht',
      messagePlaceholder: 'Worum geht es?',
      privacyConsentPrefix: 'Mit dem Absenden stimmen Sie unserer ',
      privacyConsentSuffix: ' zu.',
      change: 'ändern',
      yourSelection: 'Ihr Interesse:',
      volumeLabel: 'Anfragevolumen / Monat',
      existingAiLabel: 'Bestehende KI-Nutzung',
      requestKeySubmit: 'Zugangsschlüssel sichern',
    },
    playground: {
      chatHeading: 'Chat',
      demoBadge: 'Demo · aufgezeichnete Antworten, keine Live-Inferenz',
      emptyChat: 'Wählen Sie oben eine Säule und eine Anfrage, um zu sehen, wie sich die Prüfspur je nach Infrastruktur unterscheidet.',
      panelHeading: 'Nachweis-Panel',
      exportButton: 'Nachweis exportieren',
      emptyPanel: 'Noch keine Anfrage gesendet.',
      processing: 'Anfrage wird verarbeitet…',
      modalTitle: 'Art. 30 VVT-Eintrag (Vorschau)',
      modalNoteBefore: 'Signierter PDF-Export ist Bestandteil des ',
      modalNoteLink: 'Compliance-Tarifs',
      modalNoteAfter: '. Unten: CSV-Vorschau derselben Zeile.',
      statusBlocked: 'GESPERRT · fail closed',
      statusApproved: 'Freigegeben',
    },
    checkout: {
      eyebrow: 'Kasse',
      title: 'Fast geschafft.',
      lead: 'Sie werden zu Stripe weitergeleitet, unserem Zahlungsanbieter. Die Zahlung selbst läuft vollständig auf deren gesicherten Seiten.',
      selectionLabel: 'Ihre Auswahl',
      proceedLabel: 'Weiter zur sicheren Bezahlung',
      loadingLabel: 'Wird geladen …',
      stripeNoteBefore: 'Zahlungsabwicklung über Stripe. Mit dem Fortfahren stimmen Sie unserer ',
      stripeNoteAfter: ' zu.',
      notFoundText: 'Dieses Produkt konnte nicht gefunden werden.',
      fallbackCta: 'Stattdessen Zugangsschlüssel anfragen',
    },
  },
  en: {
    htmlLang: 'en',
    ogLocale: 'en_US',
    inLanguage: 'en-US',
    areaServed: 'Germany',
    defaultTitle: 'Your ChatGPT bill becomes your own AI. | konforme-ki.de',
    defaultDescription:
      'First compliant via our German gateway, then your own open model trained in the EU — evaluated on your test cases, hosted in Germany or for download.',
    siteDescription:
      'AI for client and patient data: language model on servers in Germany, Section 203 StGB secrecy addendum, German GmbH without a US parent company, audit trail for every request.',
    nav: [
      { href: '/en/#weg', label: 'Approach' },
      { href: '/en/germany-inference', label: 'Germany Inference' },
      { href: '/en/documents', label: 'Documents' },
      { href: '/en/pricing', label: 'Pricing' },
      { href: '/en/eu-ai-law', label: 'EU AI Law' },
    ],
    headerCta: {
      href: '/en/contact?interesse=eigenmodell',
      label: 'Request a pilot',
      kurz: 'Pilot',
      track: 'header',
    },
    sticky: {
      href: '/en/contact?interesse=eigenmodell',
      cta: 'sticky',
      note: 'Stop renting AI. Own it.',
      label: 'Request a pilot',
      hideNear: ['hero', 'einstieg', 'abschluss', 'zugang'],
    },
    switcher: {
      ariaLabel: 'Select language',
      deLabel: 'DE',
      enLabel: 'EN',
      deTitle: 'German',
      enTitle: 'English',
    },
    footer: {
      tagline: 'German gateway, EU training and hosting on German servers — no in-house ML team required.',
      offerHeading: 'Offer',
      offerLinks: [
        { href: '/en/#weg', label: 'Approach' },
        { href: '/en/germany-inference', label: 'Germany Inference' },
        { href: '/en/pricing', label: 'Pricing' },
        { href: '/en/playground', label: 'Playground' },
      ],
      lawHeading: 'Law & Audit Trail',
      lawLinks: [
        { href: '/en/eu-ai-law', label: 'EU AI Law' },
        { href: '/en/documents', label: 'Documents' },
        { href: '/en/contact', label: 'Contact', contactCta: 'footer' },
      ],
      guidesHeading: 'Guides (German)',
      allGuidesLabel: 'All guides (German) →',
      legalHeading: 'Legal (German)',
      legalLinks: [
        { href: '/impressum', label: 'Imprint (German)' },
        { href: '/datenschutz', label: 'Privacy Policy (German)' },
        { href: '/agb', label: 'Terms (German)' },
        { href: '/rdg-hinweis', label: 'Legal Advice Notice (German)' },
      ],
      cookieSettings: 'Cookie settings',
    },
    cookieBanner: {
      message: 'We use cookies for analytics and advertising only with your consent. Details in our',
      privacyLinkLabel: 'Privacy Policy (German)',
      acceptLabel: 'Accept all',
      declineLabel: 'Decline all',
      regionLabel: 'Cookie consent',
    },
    common: {
      view: 'View',
      read: 'Read',
      germanSuffix: ' (German)',
      loading: 'Loading…',
      received: 'Received',
      pleaseSelect: 'Please select',
      optional: '(optional)',
      close: 'Close',
      privacyPolicyLabel: 'Privacy Policy (German)',
      backToHome: 'Back to home',
      available: 'Available',
      pilot: 'Pilot',
      step: 'Step',
    },
    forms: {
      emailLabel: 'Email',
      emailPlaceholder: 'you@company.com',
      companyLabel: 'Company',
      companyPlaceholder: 'Your company name',
      industryLabel: 'Industry / Profession',
      phoneLabel: 'Phone',
      phonePlaceholder: '+49 …',
      messageLabel: 'Message',
      messagePlaceholder: 'How can we help?',
      privacyConsentPrefix: 'By submitting, you agree to our ',
      privacyConsentSuffix: '.',
      change: 'change',
      yourSelection: 'Your selection:',
      volumeLabel: 'Requests / month',
      existingAiLabel: 'Current AI usage',
      requestKeySubmit: 'Request access key',
    },
    playground: {
      chatHeading: 'Chat',
      demoBadge: 'Demo · recorded responses, no live inference',
      emptyChat: 'Select a pillar and a prompt above to see how the audit trail differs by infrastructure.',
      panelHeading: 'Audit Trail Panel',
      exportButton: 'Export audit trail',
      emptyPanel: 'No request sent yet.',
      processing: 'Processing request…',
      modalTitle: 'Art. 30 ROPA Entry (Preview)',
      modalNoteBefore: 'Signed PDF export is part of the ',
      modalNoteLink: 'Compliance plan',
      modalNoteAfter: '. Below: CSV preview of the same record.',
      statusBlocked: 'BLOCKED · fail closed',
      statusApproved: 'Approved',
    },
    checkout: {
      eyebrow: 'Checkout',
      title: 'Almost done.',
      lead: 'You will be redirected to Stripe, our payment provider. Payment itself is processed entirely on their secured pages.',
      selectionLabel: 'Your selection',
      proceedLabel: 'Proceed to secure payment',
      loadingLabel: 'Loading…',
      stripeNoteBefore: 'Payments are processed via Stripe. By continuing, you agree to our ',
      stripeNoteAfter: '.',
      notFoundText: 'This product could not be found.',
      fallbackCta: 'Request access key instead',
    },
  },
};

export function getUi(lang: Locale): UiStrings {
  return UI[lang];
}
