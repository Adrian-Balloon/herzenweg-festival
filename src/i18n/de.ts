export const de = {
  nav: {
    program: 'Programm',
    lineup: 'Lineup',
    location: 'Anfahrt',
    faq: 'FAQ',
    tickets: 'Tickets',
  },
  hero: {
    tagline: 'Erde und Äther verästeln sich',
    dates: '2. – 9. August 2026',
    location: 'Oldenburg',
    cta: 'Tickets sichern',
    countdown: {
      days: 'Tage',
      hours: 'Stunden',
      minutes: 'Minuten',
      seconds: 'Sekunden',
    },
  },
  about: {
    title: 'Was ist Herzenweg?',
    text1: 'Herzenweg ist ein spirituelles Festival, das Menschen zusammenbringt, die sich nach Tiefe, Verbindung und gelebter Transformation sehnen.',
    text2: 'Sieben Tage lang entfalten sich Workshops, Handgemachtes, heilsame Räume und inspirierende Begegnungen — inmitten der Natur Oldenburgs.',
    text3: 'Hier verästeln sich Erde und Äther: das Greifbare und das Unsichtbare werden eins.',
  },
  schedule: {
    title: 'Programm',
    subtitle: '7 Tage voller Begegnungen, Workshops und Magie',
    days: ['Sa 2.8', 'So 3.8', 'Mo 4.8', 'Di 5.8', 'Mi 6.8', 'Do 7.8', 'Fr 8.8 – Sa 9.8'],
    placeholder: {
      workshop: 'Workshop',
      ceremony: 'Zeremonie',
      market: 'Handwerksmarkt',
      music: 'Livemusik',
      meditation: 'Meditation',
      dance: 'Tanzritual',
    },
  },
  lineup: {
    title: 'Referenten & Künstler',
    subtitle: 'Inspirierende Menschen aus Heilung, Kunst und Spiritualität',
    placeholder: 'Bald bekannt gegeben',
  },
  location: {
    title: 'Anfahrt',
    subtitle: 'Oldenburg, Niedersachsen',
    address: 'Genaue Adresse folgt nach Ticketkauf',
    hint: 'Das Festivalgelände liegt in der Nähe von Oldenburg. Die genaue Adresse wird allen Ticketkäufern rechtzeitig mitgeteilt.',
    directions: {
      car: 'Mit dem Auto',
      carText: 'Über die A29 Richtung Oldenburg, Ausfahrt Oldenburg-Nord. Parkplätze sind ausgeschildert.',
      train: 'Mit der Bahn',
      trainText: 'Anreise bis Hauptbahnhof Oldenburg, von dort Shuttle-Service zum Festivalgelände.',
      bike: 'Mit dem Fahrrad',
      bikeText: 'Fahrradabstellplätze sind auf dem Gelände vorhanden. Wir empfehlen die Anreise per Rad.',
    },
  },
  faq: {
    title: 'Häufige Fragen',
    items: [
      {
        q: 'Für wen ist das Herzenweg Festival?',
        a: 'Für alle Menschen, die offen sind für spirituelle Themen, persönliches Wachstum, Heilkunst und tiefe Gemeinschaft — unabhängig von Erfahrung oder Hintergrund.',
      },
      {
        q: 'Kann ich für einzelne Tage kommen?',
        a: 'Ja, Tagestickets werden verfügbar sein. Für die volle Erfahrung empfehlen wir jedoch das gesamte Festival.',
      },
      {
        q: 'Gibt es Übernachtungsmöglichkeiten?',
        a: 'Auf dem Gelände wird es Camping-Möglichkeiten geben. Weitere Informationen folgen nach dem Ticketkauf.',
      },
      {
        q: 'Sind Kinder willkommen?',
        a: 'Ja! Das Festival ist familienfreundlich. Für Kinder gibt es spezielle Programmpunkte und sichere Räume.',
      },
      {
        q: 'Wann werden die Tickets verfügbar sein?',
        a: 'Der Ticketverkauf startet in Kürze. Trage dich in unsere Warteliste ein, um als Erste zu erfahren, wenn Tickets verfügbar sind.',
      },
      {
        q: 'Wie kann ich als Aussteller oder Referent teilnehmen?',
        a: 'Schreib uns eine E-Mail mit deiner Idee. Wir freuen uns über Menschen, die ihren Herzensweg teilen möchten.',
      },
    ],
  },
  tickets: {
    title: 'Tickets',
    subtitle: 'Sichere dir deinen Platz auf dem Herzenweg',
    soon: 'Tickets bald verfügbar',
    waitlist: 'Auf Warteliste eintragen',
    categories: [
      { name: 'Tagesticket', price: 'ab 35 €', desc: 'Zugang für einen Tag inkl. Programm' },
      { name: 'Festivalpass', price: 'ab 180 €', desc: '7 Tage volles Programm', highlight: true },
      { name: 'VIP-Pass', price: 'auf Anfrage', desc: 'Exklusiver Zugang + Workshops + Camping' },
    ],
  },
  footer: {
    tagline: 'Erde und Äther verästeln sich.',
    contact: 'Kontakt',
    instagram: 'Instagram',
    copyright: '© 2026 Herzenweg Festival. Alle Rechte vorbehalten.',
  },
};

export type Translations = typeof de;
