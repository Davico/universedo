// Jedno mesto za sve podatke sajta: kontakt, usluge, cene, reference, iskustva, pitanja.
// Kad menjaš cenu ili broj telefona, menjaš je samo ovde.

export const SITE = {
  url: 'https://www.universedo.com',
  brand: 'UniverseDo',
  person: 'David Cikos',
  phone: '+381 64 376 37 46',
  phoneHref: 'tel:+381643763746',
  viber: 'viber://chat?number=%2B381643763746',
  whatsapp: 'https://wa.me/381643763746',
  email: 'office.universedo@gmail.com',
  city: 'Novi Sad',
  github: 'https://github.com/Davico',
  since: 2011,
};

export const years = new Date().getFullYear() - SITE.since;

export type Service = {
  slug: string;
  name: string;
  short: string;
  price: string;
  priceNote: string;
  forWhom: string;
  includes: string[];
};

export const SERVICES: Service[] = [
  {
    slug: '/izrada-sajta/',
    name: 'Sajt za vašu firmu',
    short: 'Do pet strana koje jasno kažu šta radite, gde ste i kako da vas kontaktiraju. Napravljen da ga Google razume i da se brzo otvara na telefonu.',
    price: 'od 450 €',
    priceNote: 'jednokratno',
    forWhom: 'Saloni, ordinacije, majstori, restorani, kouči, agencije',
    includes: [
      'Do 5 strana, tekstove pišem ja posle razgovora',
      'Dugmad za poziv, Viber i WhatsApp, forma za upit',
      'SEO osnova: naslovi, opisi, brzina, mapa sajta',
      'Podešavanje Google Business profila',
      'Domen i hosting otvaramo na vaše ime',
    ],
  },
  {
    slug: '/porudzbine-i-zakazivanje/',
    name: 'Online porudžbine i zakazivanje',
    short: 'Kupci sami biraju proizvod, termin ili datum, a vi porudžbinu dobijate na telefon i potvrđujete je jednim dodirom.',
    price: 'od 950 €',
    priceNote: 'jednokratno',
    forWhom: 'Poslastičarnice, pekare, ketering, saloni, fizioterapija',
    includes: [
      'Sve iz paketa „Sajt za vašu firmu“',
      'Konfigurator proizvoda ili kalendar termina',
      'Obaveštenja na Telegram sa dugmadima Potvrdi i Odbij',
      'Automatske email potvrde i podsetnici kupcima',
      'Kapara preko IPS QR koda, ako želite',
    ],
  },
  {
    slug: '/web-aplikacije/',
    name: 'Web aplikacije i prodavnice',
    short: 'Kada sajt nije dovoljan: online prodaja, plaćanje karticom, povezivanje sa sistemima partnera, portali za klijente.',
    price: 'po proceni',
    priceNote: 'fiksna cena pre početka rada',
    forWhom: 'Firme sa procesom koji treba digitalizovati',
    includes: [
      'Procena i plan pre početka, sa fiksnom cenom',
      'Integracije sa API-jima, plaćanje karticom',
      'Next.js, Laravel ili Shopify, po potrebi projekta',
      'Infrastruktura na AWS-u ili Hetzneru',
      'Dokumentacija i predaja koda',
    ],
  },
];

export const SUPPORT = {
  name: 'Godišnje partnerstvo',
  price: '240 € godišnje',
  includes: [
    'Do dve izmene mesečno: cene, slike, radno vreme, tekst',
    'Nedeljna provera da sajt, forme i porudžbine rade',
    'Ažuriranja, rezervne kopije, domen i email pod kontrolom',
    'Savet pre nego što platite bilo šta digitalno: oglase, aplikacije, „SEO pakete“',
    'Jednom godišnje pregled: šta donosi kupce, a šta treba promeniti',
  ],
  extra: 'Izmene van paketa: 30 € po satu, uz procenu unapred.',
};

export type Project = {
  id: string;
  name: string;
  client: string;
  place: string;
  url?: string;
  kind: string;
  summary: string;
  did: string[];
  stack: string[];
  years?: string;
  tone: string; // boja okvira u prikazu
  shot?: string; // npr. '/work/uporedi.webp' kad dodaš snimak ekrana
  problem?: string;
  result?: string;
};

export const PROJECTS: Project[] = [
  {
    id: 'uporedi',
    name: 'Uporedi osiguranje',
    client: 'IFS, agencija za osiguranje',
    place: 'Novi Sad',
    url: 'https://uporedi-osiguranje.rs',
    kind: 'Web aplikacija sa online plaćanjem',
    summary: 'Klijenti upoređuju ponude osam osiguravača i kupuju putno osiguranje online. Polisa stiže mejlom za nekoliko minuta, bez dolaska u agenciju.',
    did: [
      'Ceo tok kupovine: izbor zemlje i datuma, ponude, podaci putnika, plaćanje',
      'Povezivanje sa API-jem osiguravača i platnim sistemom banke',
      'Analiza i plan integracija sa novim osiguravačima',
      'Serverska infrastruktura u Docker-u',
    ],
    stack: ['Next.js', 'Laravel', 'Docker', 'Hetzner'],
    problem: 'Za putno osiguranje klijent je morao da pozove ili dođe u agenciju, a agencija je ručno skupljala ponude od osiguravača.',
    result: 'Polisa se kupuje online za nekoliko minuta, i van radnog vremena agencije. Ceo kod je dokumentovan i spreman za nove osiguravače.',
    tone: '#1f5fa8',
  },
  {
    id: 'tierschutzliga',
    name: 'Tierschutzliga',
    client: 'Tierschutzliga Stiftung',
    place: 'Nemačka',
    url: 'https://www.tierschutzliga.de',
    kind: 'Dugoročni tehnički partner',
    summary: 'Fondacija za zaštitu životinja sa tri azila. Osam godina vodim kompletnu tehniku: sajt, mobilnu aplikaciju, online prodavnicu i servere.',
    did: [
      'Prelazak sajta sa WordPress-a na Next.js i Prismic',
      'Mobilna aplikacija za iOS i Android',
      'Online prodavnica i migracija Shopware 5 na 6',
      'Infrastruktura na AWS-u',
    ],
    stack: ['Next.js', 'Prismic', 'Ionic', 'Shopware', 'AWS'],
    years: '8 godina saradnje',
    problem: 'Fondacija nema svoj IT tim, a ima sajt, aplikaciju, prodavnicu i servere koji moraju da rade.',
    result: 'Već osam godina ja sam njihov IT tim: jedna osoba koja zna ceo sistem i odgovara za njega.',
    tone: '#b5461f',
  },
  {
    id: 'dunavski',
    name: 'Centar Dunavski',
    client: 'Centar za fizioterapiju i masažu',
    place: 'Novi Sad',
    url: 'https://novisadmasaza.com',
    kind: 'Sajt sa rezervacijama',
    summary: 'Centar za fizioterapiju, masažu i edukaciju. Više sajtova za isti centar, sa uslugama, kursevima i rezervacijama.',
    did: [
      'Izrada više sajtova centra',
      'Stranica za rezervacije termina',
      'Stalno održavanje i brze izmene',
    ],
    stack: ['WordPress'],
    years: '7 godina saradnje',
    problem: 'Centar ima više sajtova i stalne izmene: nove usluge, kurseve, cene i termine.',
    result: 'Sedam godina jedan čovek za sve sajtove. Kako kaže vlasnik: svaki problem se rešava u kratkom vremenu.',
    tone: '#0f7a6c',
  },
  {
    id: 'anacikos',
    name: 'Ana Cikos',
    client: 'Psiholog i karijerni kouč',
    place: 'Novi Sad',
    url: 'https://anacikos.com',
    kind: 'Sajt za kouča',
    summary: 'Sajt za praksu karijernog koučinga: programi, paketi sa cenama i zakazivanje besplatne konsultacije.',
    did: [
      'Struktura i tekstovi usmereni na zakazivanje razgovora',
      'Stranica sa paketima i cenama',
      'Zakazivanje preko kalendara, blog i besplatni materijali',
      'Strukturirani podaci za Google',
    ],
    stack: ['Astro', 'Calendly'],
    problem: 'Posetioci su čitali o programima, ali nisu znali koji je za njih ni kako da zakažu.',
    result: 'Jasni paketi sa cenama i jedan korak do besplatne konsultacije na svakoj strani.',
    tone: '#7a4aa8',
  },
  {
    id: 'lokai',
    name: 'Lokai',
    client: 'Brend narukvica',
    place: 'SAD',
    url: 'https://lokai.com',
    kind: 'E-prodavnica',
    summary: 'Online prodavnica američkog brenda narukvica sa licenciranim kolekcijama i članskim klubom.',
    did: ['Frontend razvoj Shopify prodavnice'],
    stack: ['Shopify'],
    tone: '#2b2b2b',
  },
];

export type Testimonial = { name: string; role: string; img: string; text: string; lang?: 'en'; en?: { role: string; text: string } };

export const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Ivan M. Dunavski',
    role: 'Strukovni fizioterapeut, MSc, medicinski radiolog',
    img: '/dunavski_testimonial.jpeg',
    text: 'Sarađujemo 7 godina. Radio mi je nekoliko sajtova. Trenutno mi održava sve sajtove. Visoko profesionalan, odgovoran, svaki problem na sajtu rešava u kratkom vremenu.',
    en: { role: 'Physiotherapist, MSc, medical radiologist', text: 'We have worked together for 7 years. He built several websites for me and now maintains all of them. Highly professional and responsible, he solves every problem on the site quickly.' },
  },
  {
    name: 'Prof. dr Saša Vukmirović',
    role: 'Specijalista farmakologije',
    img: '/sasa_testimonial.jpg',
    text: 'Izuzetno posvećen svom radu i klijentima. Uvek je dostupan za konsultacije i pruža stručne savete koji su od velike pomoći. Sposoban je da razume potrebe klijenata i prilagodi rešenja tim potrebama.',
    en: { role: 'Professor, specialist in pharmacology', text: 'Extremely dedicated to his work and his clients. Always available for consultation, with expert advice that really helps. He understands what clients need and shapes the solution around it.' },
  },
  {
    name: 'Marc Petersen',
    role: 'CEO/CTO, Raisenext',
    img: '/marc_testimonial.jpeg',
    lang: 'en',
    text: 'One of the most trustworthy developers we have collaborated with. His knowledge surpasses expectations, communication is excellent. He can quickly analyze the problem, and find proper solution. Please do not hesitate to hire David - he will execute and deliver.',
  },
];

export type Faq = { q: string; a: string };

export const FAQ_GENERAL: Faq[] = [
  {
    q: 'Koliko košta sajt?',
    a: 'Sajt za firmu do pet strana košta od 450 €, sajt sa online porudžbinama ili zakazivanjem od 950 €. Domen i hosting plaćate direktno provajderu, oko 70 € godišnje. Tačnu cenu dobijate posle razgovora, pisano i pre početka rada.',
  },
  {
    q: 'Koliko traje izrada?',
    a: 'Sajt za firmu dve do tri nedelje od trenutka kada dobijem slike i osnovne informacije. Sajt sa porudžbinama ili zakazivanjem tri do pet nedelja.',
  },
  {
    q: 'Šta treba da pripremim?',
    a: 'Logo ako ga imate, nekoliko fotografija (možemo ih izabrati i sa vašeg Instagrama) i pola sata za razgovor. Tekstove pišem ja, vi ih samo pročitate i potvrdite.',
  },
  {
    q: 'Ko je vlasnik sajta i domena?',
    a: 'Vi. Domen i hosting otvaramo na vaše ime i na vašem nalogu, a vi dobijate i kod sajta. Ako jednog dana poželite da radite sa nekim drugim, sve nosite sa sobom.',
  },
  {
    q: 'Da li će me ljudi naći na Google-u?',
    a: 'Svaki sajt dobija tehničku SEO osnovu: brzinu, naslove i opise, strukturirane podatke i mapu sajta. Podešavamo i Google Business profil, koji je za lokalne firme često važniji od samog sajta. Prvo mesto preko noći ne obećavam, to vam niko ozbiljan ne može obećati.',
  },
  {
    q: 'Ko menja cene i slike kada sajt bude gotov?',
    a: 'U okviru godišnjeg partnerstva ja, obično isti ili sledeći radni dan. Ako želite da neke stvari menjate sami, dogovorićemo jednostavan način za to.',
  },
  {
    q: 'Radite li samo u Novom Sadu?',
    a: 'Sastanke uživo imam u Novom Sadu, a sa klijentima iz ostatka Srbije i inostranstva radim onlajn. Najduža saradnja mi je sa fondacijom iz Nemačke, osam godina.',
  },
];
