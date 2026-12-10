/**
 * ─────────────────────────────────────────────────────────────
 *  AL VIRKSOMHEDSINFO SAMLET ÉT STED
 *  Ret navn, kontaktoplysninger, fagområder, FAQ, menu og
 *  formular-opsætning her. Alle sider og komponenter henter deres
 *  oplysninger fra denne fil.
 *
 *  Billeder: navnene (fx 'fag-dagtilbud') henviser til filer i
 *  src/assets/images/ (fx fag-dagtilbud.jpg). Læg et nyt billede
 *  med samme navn ind for at udskifte det.
 * ─────────────────────────────────────────────────────────────
 */
import type { IconName } from '../lib/icons';

export const site = {
  /** Bureauets navn – vises i titler, tekster og footer */
  name: 'Social Specialister VIKAR',
  /** Forkortelse */
  shortName: 'SSV',
  /** Kort undertitel (bruges bl.a. i footeren) */
  tagline: 'Vikarer til social- og sundhedsområdet',
  /** Den endelige adresse for hjemmesiden (bruges til sitemap, canonical og delingslinks) */
  url: 'https://www.ssv.dk',
  /** Standard meta description (bruges, hvis en side ikke har sin egen) */
  description:
    'Faglige vikarer til social- og sundhedsområdet – fra dagtilbud og børn og unge til voksen-, handicap- og ældreområdet. Fleksibel og stabil bemanding døgnet rundt.',

  /** Primært telefonnummer (bruges i knapper og på mobil) */
  phone: '40 25 85 39',
  /** Alle telefonnumre (vises på kontaktsiden og i footeren) */
  phones: ['40 25 85 39', '22 52 12 66'],
  email: 'kontakt@ssv.dk',
  /** Åbningstider – vises på kontaktsiden og i footeren */
  availability: '24 timer i døgnet',
  availabilityText: 'Du kan kontakte os alle dage – året rundt, hele døgnet.',
  /** Adresse og CVR – vises automatisk, når de er udfyldt. CVR skal stå på hjemmesiden. */
  address: '', // fx 'Eksempelvej 1, 2100 København Ø'
  cvr: '', // fx '12345678'

  /** Sociale medier – udfyld en adresse, så vises ikonet i footeren. Tomme felter vises ikke. */
  social: {
    facebook: '',
    linkedin: '',
    instagram: '',
  },
};

/** Afledte links – skal normalt ikke ændres */
export const telHref = (phone: string) => {
  const digits = phone.replace(/[^\d+]/g, '');
  return `tel:${digits.startsWith('+') ? digits : `+45${digits}`}`;
};
export const phoneHref = telHref(site.phone);
export const emailHref = `mailto:${site.email}`;

/**
 * Sætter base-stien foran interne links, fx withBase('/kontakt').
 * Nødvendigt på GitHub Pages, hvor siden ligger i en undermappe (/VikaWebsite).
 * På eget domæne er base-stien tom, og linket er uændret.
 */
export const withBase = (path: string) => `${import.meta.env.BASE_URL.replace(/\/$/, '')}${path}`;

/**
 * Formularer
 * - 'netlify':   virker automatisk, når siden hostes på Netlify (inkl. CV-upload).
 * - 'formspree': opret formularer på formspree.io og indsæt jeres endpoints nedenfor.
 *                Virker på alle hosts (Vercel, Cloudflare Pages, GitHub Pages, Netlify m.fl.).
 */
export const forms = {
  provider: 'netlify' as 'netlify' | 'formspree',
  formspree: {
    booking: 'https://formspree.io/f/DIT_FORM_ID',
    application: 'https://formspree.io/f/DIT_FORM_ID',
    contact: 'https://formspree.io/f/DIT_FORM_ID',
  },
  /** Siden brugeren sendes til efter en vellykket indsendelse */
  successPage: '/tak',
};

export interface Faq {
  q: string;
  a: string;
}

export interface Law {
  /** Fx 'Serviceloven § 85' */
  ref: string;
  /** Kort forklaring */
  text: string;
}

export interface Area {
  slug: string;
  title: string;
  icon: IconName;
  /** Kort tekst til kort og oversigter */
  short: string;
  metaDescription: string;
  /** Første afsnit på fagområdets side */
  lead: string;
  body: string[];
  /** Typiske opgaver for vikaren */
  tasks: string[];
  /** Typiske arbejdssteder */
  workplaces: string[];
  /** Relevant lovgivning */
  laws: Law[];
  /** Billede i src/assets/images/ (uden filendelse) */
  image: string;
  imageAlt: string;
}

/**
 * Fagområder – hvert område får automatisk sin egen side på /fagomraader/<slug>.
 * Rækkefølgen her er den rækkefølge, de vises i (og deres nummer).
 * Lovhenvisningerne er gennemgået pr. december 2026 – tjek dem, når lovene ændres.
 */
export const areas: Area[] = [
  {
    slug: 'dagtilbud-og-daginstitutioner',
    title: 'Dagtilbud og daginstitutioner',
    icon: 'school',
    short: 'Vuggestuer, børnehaver og øvrige pædagogiske tilbud inden for både almen- og specialområdet.',
    metaDescription:
      'Vikarer til vuggestuer, børnehaver og specialdagtilbud. Engagerede og kvalificerede vikarer, der skaber trygge og udviklende rammer for børn – også med kort varsel.',
    lead: 'Vuggestuer, børnehaver og øvrige pædagogiske tilbud inden for både almen- og specialområdet.',
    body: [
      'Vi leverer engagerede og kvalificerede vikarer til dagtilbud, der skaber trygge, udviklende og inkluderende rammer for børn i hverdagen.',
      'Vores medarbejdere har erfaring med pædagogisk arbejde, relationsdannelse og understøttelse af børns trivsel, læring og udvikling – uanset støttebehov.',
    ],
    tasks: [
      'Pædagogisk arbejde på stuen, i legen og ved aktiviteter',
      'Omsorg ved måltider, puslerum og hvil',
      'Støtte til børn med særlige behov',
      'Forældrekontakt ved aflevering og afhentning',
    ],
    workplaces: ['Vuggestuer', 'Børnehaver', 'Integrerede institutioner', 'Specialbørnehaver', 'SFO og fritidstilbud'],
    laws: [
      { ref: 'Dagtilbudsloven § 7', text: 'dagtilbuddets formål' },
      { ref: 'Dagtilbudsloven § 8', text: 'den pædagogiske læreplan' },
      { ref: 'Dagtilbudsloven § 19', text: 'daginstitutioner' },
    ],
    image: 'fag-dagtilbud',
    imageAlt: 'Pædagog, der viser en billedbog for en gruppe nysgerrige børn på et tæppe',
  },
  {
    slug: 'boern-og-unge',
    title: 'Børn og unge',
    icon: 'usersGroup',
    short: 'Indsatser for børn og unge med sociale, psykiske eller andre særlige behov.',
    metaDescription:
      'Fagligt kvalificerede vikarer til døgninstitutioner, opholdssteder og indsatser for børn og unge med særlige behov – med fokus på trivsel, relationer og udvikling.',
    lead: 'Indsatser for børn og unge med sociale, psykiske eller andre særlige behov.',
    body: [
      'Vi tilbyder fagligt kvalificerede vikarer, der støtter trivsel, udvikling og deltagelse i hverdagen og i fællesskabet.',
      'Vores medarbejdere har erfaring med pædagogisk arbejde, relationsdannelse, konflikthåndtering og støtte til den enkelte unges forløb – altid med fokus på ressourcer, mestring og positive udviklingsmuligheder.',
    ],
    tasks: [
      'Socialpædagogisk arbejde på døgn- og opholdssteder',
      'Kontaktpersonforløb og støtte til den enkelte unge',
      'Konfliktnedtrapning og struktur i hverdagen',
      'Støtte til skolegang, fritid og fællesskaber',
    ],
    workplaces: [
      'Døgninstitutioner',
      'Opholdssteder',
      'Bo- og udslusningstilbud',
      'Specialskoler og dagbehandling',
      'Aflastningstilbud',
    ],
    laws: [
      { ref: 'Barnets lov § 32', text: 'støttende indsatser for børn, unge og familier' },
      { ref: 'Barnets lov §§ 46-47', text: 'anbringelse uden for hjemmet' },
      { ref: 'Barnets lov §§ 113-114', text: 'ungestøtte til unge mellem 18 og 22 år' },
    ],
    image: 'fag-boern-unge',
    imageAlt: 'Tre unge piger, der griner sammen i en grøn park',
  },
  {
    slug: 'overvaaget-og-stoettet-samvaer',
    title: 'Overvåget og støttet samvær',
    icon: 'heart',
    short: 'Faglig støtte ved samvær mellem børn og forældre – med barnets trivsel i fokus.',
    metaDescription:
      'Erfarne vikarer til overvåget og støttet samvær mellem børn og forældre – med trygge rammer, faglig observation og grundig dokumentation.',
    lead: 'Faglig støtte ved samvær mellem børn og forældre, hvor der er behov for observation, rammesætning og dokumentation.',
    body: [
      'Vi skaber trygge og respektfulde rammer for samværet, med barnets trivsel, relationer og bedste interesse i fokus.',
      'Vores medarbejdere er vant til at guide og støtte forældre under samværet, observere samspillet og udarbejde faglige referater til sagsbehandleren.',
    ],
    tasks: [
      'Støttet samvær med vejledning til forældrene',
      'Overvåget samvær efter afgørelse',
      'Observation af samspillet mellem barn og forældre',
      'Faglige referater og dokumentation',
    ],
    workplaces: [
      'Kommunale familieafdelinger',
      'Familiehuse og samværslokaler',
      'Opholdssteder og plejefamilier',
      'Neutrale mødesteder',
    ],
    laws: [
      { ref: 'Barnets lov § 104', text: 'samvær og kontakt under anbringelse, herunder støttet samvær' },
      { ref: 'Barnets lov § 105', text: 'overvåget samvær' },
      { ref: 'Forældreansvarsloven', text: 'samvær fastsat af Familieretshuset' },
    ],
    image: 'fag-samvaer',
    imageAlt: 'Smilende familie med far, mor og søn, der sidder tæt sammen i en sofa',
  },
  {
    slug: 'voksenomraadet',
    title: 'Voksenområdet',
    icon: 'user',
    short: 'Indsatser for voksne med sociale, psykiske eller kognitive udfordringer.',
    metaDescription:
      'Vikarer til botilbud, socialpsykiatri og bostøtte for voksne med sociale, psykiske eller kognitive udfordringer – med fokus på tryghed, respekt og recovery.',
    lead: 'Indsatser for voksne med sociale, psykiske eller kognitive udfordringer.',
    body: [
      'Vi matcher kvalificerede vikarer med relevante kompetencer til støtte i hverdagen, mestring, selvstændighed og livskvalitet.',
      'Vores indsats tilpasses den enkeltes behov og mål – med fokus på tryghed, respekt og recovery.',
    ],
    tasks: [
      'Socialpædagogisk støtte i bo- og dagtilbud',
      'Bostøtte i eget hjem',
      'Støtte til struktur, økonomi og daglige gøremål',
      'Rehabiliterende og recovery-orienteret arbejde',
    ],
    workplaces: ['Botilbud og bofællesskaber', 'Socialpsykiatriske tilbud', 'Bostøtteteams', 'Væresteder og dagtilbud'],
    laws: [
      { ref: 'Serviceloven § 85', text: 'socialpædagogisk bistand' },
      { ref: 'Serviceloven § 96', text: 'borgerstyret personlig assistance (BPA)' },
      { ref: 'Serviceloven § 107', text: 'midlertidigt botilbud' },
      { ref: 'Serviceloven § 108', text: 'længerevarende botilbud' },
    ],
    image: 'fag-voksen',
    imageAlt: 'Medarbejder og beboer, der spiser morgenmad sammen i hjemlige omgivelser',
  },
  {
    slug: 'handicap-og-specialomraadet',
    title: 'Handicap- og specialområdet',
    icon: 'wheelchair',
    short: 'Indsatser for børn, unge og voksne med fysiske, psykiske, kognitive eller udviklingsmæssige handicap.',
    metaDescription:
      'Specialiserede vikarer til handicap- og specialområdet – bo- og dagtilbud, specialskoler og aktivitetstilbud for børn, unge og voksne.',
    lead: 'Indsatser for børn, unge og voksne med fysiske, psykiske, kognitive eller udviklingsmæssige handicap.',
    body: [
      'Vi leverer specialiserede vikarer, der skaber struktur, tryghed, trivsel, inklusion og udvikling – med respekt for den enkeltes behov, ressourcer og potentialer.',
      'Vores vikarer har erfaring med bl.a. autisme, udviklingshæmning, erhvervet hjerneskade og multiple funktionsnedsættelser og kender anerkendte tilgange som KRAP, Low Arousal og neuropædagogik.',
    ],
    tasks: [
      'Personlig og praktisk hjælp i hverdagen',
      'Pædagogisk støtte, struktur og forudsigelighed',
      'Ledsagelse til aktiviteter og fritid',
      'Støtte i beskyttet beskæftigelse og aktivitetstilbud',
    ],
    workplaces: [
      'Bo- og døgntilbud',
      'Specialskoler og specialbørnehaver',
      'Aktivitets- og samværstilbud',
      'Beskyttede værksteder',
      'Aflastningstilbud',
    ],
    laws: [
      { ref: 'Serviceloven § 83', text: 'personlig og praktisk hjælp' },
      { ref: 'Serviceloven § 85', text: 'socialpædagogisk bistand' },
      { ref: 'Serviceloven § 97', text: 'ledsageordning' },
      { ref: 'Serviceloven § 98', text: 'kontaktperson for døvblinde' },
      { ref: 'Serviceloven §§ 103 og 104', text: 'beskyttet beskæftigelse og aktivitets- og samværstilbud' },
    ],
    image: 'fag-handicap',
    imageAlt: 'Ung mand i kørestol, der griner sammen med en ung kvinde på en bænk i en park',
  },
  {
    slug: 'aeldreomraadet-og-hjemmeplejen',
    title: 'Ældreområdet og hjemmeplejen',
    icon: 'houseHeart',
    short: 'Indsatser for ældre borgere med behov for pleje, omsorg, praktisk hjælp og social støtte i hverdagen.',
    metaDescription:
      'Erfarne og omsorgsfulde vikarer til hjemmeplejen, plejecentre og ældretilbud – med fokus på livskvalitet, selvbestemmelse, tryghed og værdighed.',
    lead: 'Indsatser for ældre borgere med behov for pleje, omsorg, praktisk hjælp og social støtte i hverdagen.',
    body: [
      'Vi tilbyder erfarne og omsorgsfulde vikarer, der understøtter livskvalitet, selvbestemmelse, tryghed og værdighed – både i hjemmeplejen, på plejecentre og i andre ældretilbud.',
      'Vores vikarer tager udgangspunkt i den enkeltes ønsker og ressourcer og bidrager til en hverdag med nærvær, aktivitet og omsorg.',
    ],
    tasks: [
      'Personlig pleje og praktisk hjælp',
      'Omsorg, nærvær og socialt samvær',
      'Rehabilitering og hverdagstræning',
      'Støtte til borgere med demens',
    ],
    workplaces: ['Hjemmeplejen', 'Plejecentre og plejeboliger', 'Midlertidige pladser og aflastning', 'Aktivitets- og dagcentre'],
    laws: [
      { ref: 'Ældreloven', text: 'helhedspleje med personlig pleje, praktisk hjælp og genoptræning' },
      { ref: 'Sundhedsloven § 138', text: 'hjemmesygepleje' },
      { ref: 'Serviceloven § 84', text: 'afløsning og aflastning' },
      { ref: 'Serviceloven § 107', text: 'midlertidigt ophold, fx aflastning' },
    ],
    image: 'fag-aeldre',
    imageAlt: 'Ældre kvinde, der griner hjerteligt sammen med en medarbejder',
  },
  {
    slug: 'sociale-og-paedagogiske-indsatser',
    title: 'Sociale og pædagogiske indsatser',
    icon: 'handshake',
    short: 'Fleksible og målrettede indsatser, der støtter borgere i at håndtere sociale udfordringer.',
    metaDescription:
      'Vikarer til bostøtte, misbrugsindsatser, udsatte borgere og kriminalitetsforebyggende arbejde – fleksible og målrettede sociale og pædagogiske indsatser.',
    lead: 'Fleksible og målrettede indsatser, der støtter borgere i at håndtere sociale udfordringer, skabe stabilitet og udvikle kompetencer i hverdagen.',
    body: [
      'Vi tilbyder kvalificerede vikarer til bl.a. bostøtte, misbrugsindsatser, udsatte borgere, kriminalitetsforebyggende arbejde og andre socialpædagogiske opgaver.',
      'Vores medarbejdere møder borgerne med respekt og tålmodighed og arbejder målrettet med relationer, motivation og små, konkrete skridt mod forandring.',
    ],
    tasks: [
      'Bostøtte og socialpædagogisk støtte',
      'Støtte- og kontaktpersonforløb',
      'Indsatser for borgere med misbrug',
      'Opsøgende og kriminalitetsforebyggende arbejde',
    ],
    workplaces: [
      'Forsorgshjem og herberger',
      'Misbrugscentre og behandlingstilbud',
      'Væresteder og aktivitetstilbud',
      'Kommunale udsatteteams',
    ],
    laws: [
      { ref: 'Serviceloven § 82 b', text: 'tidsbegrænset individuel støtte' },
      { ref: 'Serviceloven § 85', text: 'socialpædagogisk bistand, fx bostøtte i eget hjem' },
      { ref: 'Serviceloven § 99', text: 'støtte- og kontaktperson' },
      { ref: 'Serviceloven § 101', text: 'social behandling af stofmisbrug' },
      { ref: 'Serviceloven § 104', text: 'aktivitets- og samværstilbud' },
    ],
    image: 'fag-sociale-indsatser',
    imageAlt: 'To unge, der sidder side om side på græsset, mens den ene har armen om den anden',
  },
];

/** Fagområder i dropdown på "Bestil en vikar" */
export const areaOptions = [...areas.map((a) => a.title), 'Andet / ved ikke'];

/** Faglig baggrund i dropdown på "Bliv vikar" */
export const educations = [
  'Pædagog',
  'Socialpædagog',
  'Pædagogisk assistent (PAU)',
  'Social- og sundhedsassistent',
  'Social- og sundhedshjælper',
  'Sygeplejerske',
  'Socialrådgiver',
  'Ergoterapeut eller fysioterapeut',
  'Lærer',
  'Studerende på relevant uddannelse',
  'Erfaring uden formel uddannelse',
  'Andet',
];

/** Spørgsmål og svar – vises på /faq og udvalgte sider */
export const faqs: { institutioner: Faq[]; vikarer: Faq[] } = {
  institutioner: [
    {
      q: 'Hvor hurtigt kan I skaffe en vikar?',
      a: 'Ofte med meget kort varsel. Vi har åbent døgnet rundt, så ring så tidligt som muligt ved akut behov – så gør vi alt, hvad vi kan, for at finde en vikar, der kan møde ind til aftalt tid. Ved længere forløb aftaler vi opstarten med jer.',
    },
    {
      q: 'Hvilke fagområder dækker I?',
      a: 'Vi dækker hele social- og sundhedsområdet: dagtilbud, børn og unge, overvåget og støttet samvær, voksenområdet, handicap- og specialområdet, ældreområdet og hjemmeplejen samt sociale og pædagogiske indsatser.',
    },
    {
      q: 'Hvad koster en vikar?',
      a: 'Prisen afhænger af faglighed, tidspunkt og varighed. Kontakt os for et uforpligtende tilbud, så får I en klar pris, før I beslutter jer.',
    },
    {
      q: 'Hvordan sikrer I kvaliteten?',
      a: 'Alle vikarer har været til en personlig samtale hos os, vi har talt med deres referencer, og vi indhenter børne- og straffeattest, når opgaven kræver det. Vi matcher altid på faglighed, erfaring og målgruppe.',
    },
    {
      q: 'Kan vi få den samme vikar igen?',
      a: 'Ja, så vidt det er muligt. Ved længere forløb prioriterer vi, at det er den samme vikar, der kommer – det giver ro og kontinuitet for borgerne.',
    },
    {
      q: 'Kan vi lave en fast aftale?',
      a: 'Ja. Vi indgår gerne faste aftaler med institutioner, tilbud og kommuner, så I ved, hvem I skal ringe til, og hvad I kan forvente.',
    },
  ],
  vikarer: [
    {
      q: 'Hvem kan blive vikar hos jer?',
      a: 'Vi søger blandt andre pædagoger, socialpædagoger, social- og sundhedsassistenter og -hjælpere, pædagogiske assistenter, sygeplejersker og studerende – samt erfarne medarbejdere uden formel uddannelse.',
    },
    {
      q: 'Hvor meget skal jeg arbejde?',
      a: 'Det bestemmer du selv. Du fortæller os, hvornår du kan arbejde, og så tilbyder vi dig vagter, der passer ind. Du kan altid sige nej tak.',
    },
    {
      q: 'Hvilke vagter kan jeg få?',
      a: 'Både dag-, aften-, nat- og weekendvagter – og både enkeltvagter og længere vikariater. Du vælger selv, hvad der passer til dig.',
    },
    {
      q: 'Hvad med løn og vilkår?',
      a: 'Vi tilbyder fair løn, korrekt vagtplanlægning og personlig kontakt. Lønnen afhænger af din uddannelse og erfaring, og vi gennemgår vilkårene med dig til samtalen.',
    },
    {
      q: 'Skal jeg have en børne- eller straffeattest?',
      a: 'Det afhænger af opgaven. Vi indhenter attesterne sammen med dig – det kræver blot dit samtykke med MitID.',
    },
    {
      q: 'Kan jeg være vikar ved siden af mit studie?',
      a: 'Ja. Mange af vores vikarer studerer. Du melder bare ind, hvornår du har tid, og så finder vi vagter, der passer til dit skema.',
    },
  ],
};

export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string; icon?: IconName }[];
  /** Tekst på "Se alle"-linket nederst i undermenuen (vises kun, hvis href ikke er blandt børnene) */
  allLabel?: string;
}

/** Hovedmenu */
export const nav: NavItem[] = [
  { label: 'Forside', href: '/' },
  {
    label: 'Til institutioner',
    href: '/bestil-vikar',
    children: [
      { label: 'Bestil en vikar', href: '/bestil-vikar', icon: 'calendarCheck' },
      { label: 'Sådan arbejder vi', href: '/saadan-arbejder-vi', icon: 'compass' },
      { label: 'Spørgsmål og svar', href: '/faq', icon: 'message' },
    ],
  },
  { label: 'Bliv vikar', href: '/bliv-vikar' },
  {
    label: 'Om os',
    href: '/om-os',
    children: [
      { label: 'Hvem er vi?', href: '/om-os', icon: 'usersGroup' },
      { label: 'Vores tilgang', href: '/om-os#tilgang', icon: 'target' },
      { label: 'Vores værdier', href: '/om-os#vaerdier', icon: 'heart' },
      { label: 'Vores netværk', href: '/om-os#netvaerk', icon: 'network' },
      { label: 'Viden og gode råd', href: '/viden', icon: 'bookOpen' },
    ],
  },
  {
    label: 'Vores fagområder',
    href: '/fagomraader',
    allLabel: 'Se alle fagområder',
    children: areas.map((a) => ({ label: a.title, href: `/fagomraader/${a.slug}`, icon: a.icon })),
  },
  { label: 'Kontakt', href: '/kontakt' },
];
