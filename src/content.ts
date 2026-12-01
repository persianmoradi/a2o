export const company = {
  name: 'A2O Anlæg & Entreprise',
  phone: '+45 53 63 22 20',
  tel: 'tel:+4553632220',
  cvr: '45871711',
  instagram: { label: 'Instagram', handle: '@a2o_entreprise', href: 'https://www.instagram.com/a2o_entreprise/' },
  facebook: { label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=100069012435914' },
  linkedin: { label: 'LinkedIn', href: 'https://www.linkedin.com/company/109758118/' },
}

export const nav = [
  { label: 'Om os', href: '#om' },
  { label: 'Ydelser', href: '#ydelser' },
  { label: 'Mandskab', href: '#mandskab' },
  { label: 'Projekter', href: '#projekter' },
  { label: 'Ledelse', href: '#ledelse' },
  { label: 'Kontakt', href: '#kontakt' },
] as const

export const hero = {
  eyebrow: 'A2O ANLÆG & ENTREPRISE — HELE DANMARK',
  lines: ['Kvalitet og', 'ekspertise', 'i hvert', 'projekt'],
  lead: 'Velkommen til A2O Anlæg & Entreprise. Vi stiller erfarent og dygtigt mandskab til bygge- og anlægsprojekter i hele Danmark, fra første spadestik til færdigt resultat.',
  cta: 'Tag fat i os',
  call: 'Ring +45 53 63 22 20',
  hint: 'SCROLL NED',
}

/** Photo descriptor: files live in /public/photos as <name>-<width>.webp */
export type Img = { name: string; w: number; h: number; widths: readonly number[]; alt: string; pos: string }

export const about = {
  label: 'OM OS',
  title: 'En moderne tilgang til mandskabs­levering',
  lead: 'A2O blev stiftet for at levere mandskab af højeste kvalitet til byggeprojekter. Bag os står et dedikeret team med mange års erfaring.',
  pull: 'Én fast partner fra start til slut.',
  rows: [
    { k: 'A', t: 'Effektiv udvælgelse og levering.', d: 'En enkel proces fra behov til mand på pladsen.' },
    { k: 'B', t: 'Mindre administration.', d: 'Vi tager os af det praktiske, så I kan fokusere på byggeriet.' },
    { k: 'C', t: 'Hurtig og præcis matching.', d: 'Folk, der passer ind i jeres eksisterende team.' },
  ],
  projects: [
    {
      caption: 'Projekt for AKF Ejendomme A/S',
      img: { name: 'om-1', w: 1440, h: 1920, widths: [640, 1000], pos: '50% 45%', alt: 'Afstivet udgravning med gravemaskine og arbejdere, projekt for AKF Ejendomme A/S' } satisfies Img,
    },
    {
      caption: 'Projekt for G.V.L Entreprise A/S',
      img: { name: 'om-project', w: 1440, h: 1920, widths: [640, 1000], pos: '50% 55%', alt: 'Arbejdere ved en åben udgravning, projekt for G.V.L Entreprise A/S' } satisfies Img,
    },
  ],
}

export const services = {
  label: 'YDELSER',
  title: 'Vores ydelser',
  lead: 'Vi leverer specialiserede mandskabsløsninger og udfører entreprenøropgaver inden for en bred vifte af anlægs- og byggeprojekter. Anlægsarbejde, belægning, beton, tømrer & maskin- og kranarbejde.',
  items: [
    { n: '01', t: 'Anlægsgartnere', d: 'Grønt serviceteam til hækklipning, beskæring, græsslåning og ukrudtsbekæmpelse for virksomheder, boligforeninger og private.', img: { name: 'svc-anlaegsgartnere-crop', w: 1000, h: 750, widths: [640, 1000], pos: '50% 50%', alt: 'Nyanlagt græsplæne og belægning i en have' } satisfies Img },
    { n: '02', t: 'Banearbejdere', d: 'Alle typer spor: etablering, vedligehold og justering.', img: { name: 'svc-banearbejdere', w: 1920, h: 1187, widths: [640, 1200, 1920], pos: '50% 50%', alt: 'Banearbejdere ved jernbanespor' } satisfies Img },
    { n: '03', t: 'Brolæggere', d: 'Brosten og kantsten lagt med præcision. Vores folk betjener også minigravere og dumpere.', img: { name: 'hero-site', w: 1402, h: 1122, widths: [640, 1200], pos: '50% 60%', alt: 'Brolægger på knæ ved nylagt belægning' } satisfies Img },
    { n: '04', t: 'Tømrere', d: 'Tagkonstruktioner, renovering og indvendigt tømrerarbejde.', img: { name: 'svc-toemrere', w: 1448, h: 1086, widths: [640, 1200], pos: '50% 50%', alt: 'Tømrere i gang med tagkonstruktion' } satisfies Img },
    { n: '05', t: 'Maskinførere', d: 'Præcis og sikker betjening af entreprenørmaskiner.', img: { name: 'home-1', w: 1402, h: 1122, widths: [640, 1200], pos: '50% 55%', alt: 'Gul dumper med fører på mudret byggeplads' } satisfies Img },
    { n: '06', t: 'Betonarbejdere', d: 'Fra støbning af fundament til færdig råhus.', img: { name: 'crew', w: 1200, h: 1600, widths: [640, 1000], pos: '50% 60%', alt: 'To arbejdere ved armeringsnet og forskalling' } satisfies Img },
  ],
}

export const crew = {
  label: 'MANDSKAB',
  title: 'Fremtidens standarder i byggeri',
  sub: 'Byggeri uden kompromis',
  lead: 'Vores vision er at løfte standarden for bygge- og anlægsprojekter, gennem samarbejde, nytænkning og kvalitet uden kompromis.',
  lines: [
    { k: 'ERFARENT MANDSKAB', v: 'Dygtige folk, der tager ansvar for resultatet.' },
    { k: 'FASTE KONTAKTER', v: 'Én ansvarlig partner gennem hele forløbet.' },
    { k: 'HELE DANMARK', v: 'Vores crews arbejder over hele landet.' },
  ],
  a: { name: 'svc-betonarbejdere', w: 1440, h: 1920, widths: [640, 1200], pos: '50% 42%', alt: 'Betonarbejder med vinkelsliber, gnister flyver' } satisfies Img,
  b: { name: 'vision', w: 1200, h: 1600, widths: [640, 1200], pos: '50% 40%', alt: 'Arbejder bøjer armeringsjern på en træplade' } satisfies Img,
}

export type Member = { name: string; role: string; phone: string; tel: string; email: string; photo?: Img }

export const team = {
  label: 'LEDELSE',
  title: 'Mød dem, der står bag',
  lead: 'Direkte adgang til ledelsen, når projektet kræver det.',
  members: [
    {
      name: 'Andrew Oseni', role: 'Direktør', phone: '53 63 22 20', tel: 'tel:+4553632220', email: 'ao@a2o.dk',
      photo: { name: 'team-andrew-oseni', w: 1140, h: 1464, widths: [640, 1140], pos: '50% 18%', alt: 'Andrew Oseni, direktør' },
    },
    { name: 'Yalcin Aydin', role: 'Teknisk direktør', phone: '50 73 06 73', tel: 'tel:+4550730673', email: 'ya@a2o.dk' },
  ] satisfies Member[],
}

export const contact = {
  label: 'KONTAKT',
  title: 'Lad os tage det fra start',
  lead: 'Fortæl os kort om projektet, så vender vi tilbage hurtigst muligt.',
  thanks: 'Tak. Vi har modtaget din besked.',
  thanksSub: 'Vi vender tilbage hurtigst muligt.',
}

export type Case = {
  slug: string; type: string; partner?: string; place?: string; year?: string; teaser: string; intro: string; scope: string[]
  img: Img; gallery?: (Img & { label?: string })[]
}

export const projects = {
  eyebrow: 'Udvalgte projekter',
  title: 'Udvalgte projekter',
  lead: 'Et udpluk af opgaver, vi har løst sammen med vores samarbejdspartnere. Træk i kortene, eller brug pilene.',
  cta: 'Se projektet',
  items: [
    {
      slug: 'fjernvarme-ncc', type: 'Fjernvarme', partner: 'NCC',
      teaser: 'Afstivet ledningsgrav til fjernvarme, med mandskab fra A2O.',
      intro: 'Sammen med NCC deltog vi i arbejdet med en fjernvarmeledning, hvor ledningsgraven blev sikret med forskalling og stempler. Vores folk stod for de praktiske opgaver i og omkring udgravningen.',
      scope: ['Afstivning af ledningsgrav', 'Udgravning og klargøring til fjernvarmeledning', 'Mandskab til anlægsarbejdet på pladsen'],
      img: { name: 'proj-fjernvarme-ncc', w: 960, h: 1280, widths: [640, 960], pos: '50% 40%', alt: 'Afstivet ledningsgrav med røde stempler foran en rød boligblok' },
    },
    {
      slug: 'mje-grundvand-frolunde', type: 'Grundvandssænkning', partner: 'M.J. Eriksson A/S', place: 'Frølunde',
      teaser: 'Sugespidsanlæg til grundvandssænkning i Frølunde.',
      intro: 'For M.J. Eriksson A/S stillede vi mandskab til en grundvandssænkning i Frølunde. Vores folk arbejdede med sugespidser og slanger langs udgravningen.',
      scope: ['Etablering af sugespidsanlæg', 'Udlægning og tilslutning af slanger', 'Tilsyn og justering af anlægget undervejs'],
      img: { name: 'proj-mje-grundvand-frolunde', w: 1200, h: 1600, widths: [640, 1200], pos: '50% 45%', alt: 'Mand i orange arbejdstøj ved sugespidsanlæg og slanger langs en grøft' },
    },
    {
      slug: 'grundvand-hvidovre', type: 'Grundvandssænkning', partner: 'M.J. Eriksson A/S', place: 'Hvidovre',
      teaser: 'Sugespidser og slangebuer til grundvandssænkning i Hvidovre.',
      intro: 'I Hvidovre var vi med til at etablere en grundvandssænkning. Sugespidser og slanger blev lagt ud langs arbejdsområdet, så udgravningen kunne holdes tør.',
      scope: ['Etablering af sugespidser', 'Udlægning af sug- og afløbsslanger', 'Klargøring af arbejdsområdet'],
      img: { name: 'proj-grundvand-hvidovre', w: 1000, h: 1334, widths: [640, 1000], pos: '50% 60%', alt: 'Sugespidser og slangebuer i sandet, med specialkøretøj i baggrunden' },
    },
    {
      slug: 'akf-fundament', type: 'Fundament & armering', partner: 'AKF Ejendomme A/S',
      teaser: 'Bundne armeringskurve til fundament for AKF Ejendomme.',
      intro: 'For AKF Ejendomme A/S stillede vi mandskab til fundamentsarbejdet. Vores folk bandt armeringskurvene, så de var klar til at blive sat i forskallingen.',
      scope: ['Binding af armering', 'Samling af armeringskurve', 'Klargøring til støbning af fundament'],
      img: { name: 'proj-akf-fundament', w: 1000, h: 1334, widths: [640, 1000], pos: '50% 35%', alt: 'Armeringskurv bliver bundet af en arbejder, med vinkelsliber i forgrunden' },
    },
    {
      slug: 'sokkel-gvl', type: 'Sokkelaffugning', partner: 'G.V.L Entreprise A/S',
      teaser: 'Arbejde ved sokkel og facade for G.V.L Entreprise.',
      intro: 'Sammen med G.V.L Entreprise A/S arbejdede vi ved sokkel og terræn langs den nye teglfacade. Vores folk klargjorde og udjævnede arealet langs bygningen.',
      scope: ['Arbejde ved sokkel langs facaden', 'Klargøring og udjævning af terræn', 'Mandskab og materialehåndtering på pladsen'],
      img: { name: 'proj-sokkel-gvl', w: 1000, h: 1334, widths: [640, 1000], pos: '50% 50%', alt: 'A2O-mandskab med dumper foran en ny teglfacade' },
    },
    {
      slug: 'beton-projekt', type: 'Betonarbejde',
      teaser: 'Vores folk på pladsen med armeringsjern til betonarbejde.',
      intro: 'På dette betonprojekt stillede vi et hold til pladsen. Armeringsjernene blev gjort klar til arbejdet, mens dagen gik på hæld.',
      scope: ['Håndtering af armeringsjern', 'Forberedelse til betonarbejde', 'Mandskab til byggepladsen'],
      img: { name: 'proj-beton-projekt', w: 1000, h: 1334, widths: [640, 1000], pos: '50% 40%', alt: 'Tre A2O-medarbejdere ved armeringsjern i aftenlys' },
    },
    {
      slug: 'haveprojekt', type: 'Haveprojekt (før/efter)', partner: 'Privat kunde',
      teaser: 'Fra jord og stablede fliser til græsplæne og ny terrasse.',
      intro: 'For en privat kunde omdannede vi et råt havearealt til en færdig have med ny terrasse og græsplæne. Billederne viser forskellen fra før til efter.',
      scope: ['Terrænregulering', 'Anlæg af terrasse med fliser', 'Etablering af græsplæne'],
      img: { name: 'proj-haveprojekt-efter', w: 636, h: 856, widths: [636], pos: '50% 60%', alt: 'Færdig have med græsplæne og ny terrasse foran en malet mur' },
      gallery: [
        { name: 'proj-haveprojekt-foer', w: 636, h: 856, widths: [636], pos: '50% 60%', alt: 'Haven før: bar jord, stablede fliser og en rød dumper', label: 'Før' },
        { name: 'proj-haveprojekt-efter', w: 636, h: 856, widths: [636], pos: '50% 60%', alt: 'Haven efter: nyanlagt græsplæne og terrasse', label: 'Efter' },
      ],
    },
    {
      slug: 'ak-tilsyn', type: 'Tilsyn · fundament', partner: 'Adserballe & Knudsen',
      teaser: 'Kotemarkering på væg ved fundamentsarbejde.',
      intro: 'For Adserballe & Knudsen førte vores folk tilsyn ved fundamentet. Koter blev målt og markeret på væggen, så arbejdet blev udført i den rigtige højde.',
      scope: ['Måling og markering af koter', 'Kontrol af højder ved fundament', 'Tilsyn på pladsen'],
      img: { name: 'proj-ak-tilsyn', w: 1200, h: 1600, widths: [640, 1200], pos: '50% 30%', alt: 'A2O-medarbejder markerer kote på en væg' },
    },
    {
      slug: 'adserballe-knudsen-tilsyn', type: 'Tilsyn · kote og afretning', partner: 'Adserballe & Knudsen',
      teaser: 'Kontrolmåling af sandpude med tommestok.',
      intro: 'Også her udførte vi tilsyn for Adserballe & Knudsen. Sandpuden blev målt med tommestok, så kote og afretning kunne kontrolleres inden næste led i arbejdet.',
      scope: ['Kontrolmåling af sandpude', 'Kontrol af kote og afretning', 'Tilsyn på pladsen'],
      img: { name: 'proj-adserballe-knudsen-tilsyn', w: 1000, h: 746, widths: [640, 1000], pos: '55% 55%', alt: 'Tommestok måler højden på en sandpude, med en arbejder i baggrunden' },
    },
    {
      slug: 'birch-koge', type: 'Byggepladsindretning', partner: 'Birch Ejendomme', place: 'Køge',
      teaser: 'Byggehegn langs fortovet ved et projekt i Køge.',
      intro: 'For Birch Ejendomme i Køge var vi med til at indrette byggepladsen. Byggehegnet blev sat op langs fortovet, så pladsen var afskærmet og sikker for omgivelserne.',
      scope: ['Opsætning af byggehegn', 'Afskærmning langs fortov', 'Indretning af byggeplads'],
      img: { name: 'proj-birch-koge', w: 960, h: 1280, widths: [640, 960], pos: '50% 55%', alt: 'Rødt byggehegn langs et fortov om aftenen' },
    },
  ] as Case[],
}
