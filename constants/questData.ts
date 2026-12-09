// Quest related constants extracted for reuse

import { Language } from "../types";

export interface QuestTarget {
  id: string;
  name: { en: string; bs: string; de?: string; tr?: string };
  description: { en: string; bs: string; de?: string; tr?: string };
  category?: 'culture' | 'history' | 'nature' | 'food' | 'shopping' | 'art';
  Html5Qrcode: string;
  Image: string;
  audio?: string;
  /** Multilingual TTS audio: keys are language codes (bs, en, de) */
  audioByLang?: { bs?: string; en?: string; de?: string };
  video?: string;
  website?: string;
  panorama?: string;
  panoramaHaov?: number;
  rewardHtml?: string;
}

export interface RoutePoiPreset {
  name: { bs: string; en: string };
  lat: number;
  lon: number;
  category: string;
  entryFee?: string;
  panorama?: string;
  panoramaHaov?: number;
}

export const QUEST_TARGETS: QuestTarget[] = [
  {
    id: 'trg_slobode',
    name: { en: 'Freedom Square', bs: 'Trg slobode' },
    description: {
      en: 'The largest city square in Bosnia and Herzegovina, home to the central fountain, historical architecture, and vibrant community life.',
      bs: 'Najveći gradski trg u Bosni i Hercegovini, sa prepoznatljivom centralnom fontanom, historijskom arhitekturom i bogatim društvenim životom.',
      de: 'Der größte Stadtplatz in Bosnien und Herzegowina mit Brunnen, historischer Architektur und pulsierendem Stadtleben.',
      tr: 'Bosna Hersek\'in en büyük meydanı; fıskiyesi, tarihi mimarisi ve canlı şehir yaşamıyla Tuzla\'nın kalbidir.'
    },
    category: 'culture',
    Html5Qrcode: '/assets/Gallery/QuestQRLocations/QuestQR/QRTrgSlobode.png',
    Image: '/assets/Gallery/QuestQRLocations/trgslobode.webp',
    audioByLang: {
      bs: '/audio/pois/bs/01_freedom_square.mp3',
      en: '/audio/pois/en/01_freedom_square.mp3',
      de: '/audio/pois/de/01_freedom_square.mp3',
    }
  },
  {
    id: 'stara_cesma',
    name: {
      en: 'Stara Česma (Old Town Fountain)',
      bs: 'Stara Česma',
      de: 'Stara Česma (Historischer Brunnen)',
      tr: 'Stara Česma (Tarihi Çeşme)'
    },
    description: {
      en: 'The historical public stone fountain at Freedom Square, an enduring symbol of Tuzla\'s heritage, urban culture, and welcoming hospitality.',
      bs: 'Historijska kamena česma na Trgu slobode, prepoznatljiv simbol tuzlanske tradicije, gradske kulture i gostoprimstva kroz vijekove.',
      de: 'Historischer Steinbrunnen am Freiheitsplatz, ein bleibendes Symbol für Tuzlas Tradition, Stadtkultur und herzliche Gastfreundschaft.',
      tr: 'Özgürlük Meydanı\'ndaki tarihi taş çeşme, Tuzla\'nın zengin mirasının, kent kültürünün ve misafirperverliğinin simgesidir.'
    },
    category: 'culture',
    Html5Qrcode: '/assets/Gallery/QuestQRLocations/QuestQR/QRStaraCesma.png',
    Image: '/assets/Gallery/QuestQRLocations/cesma13.webp',

  },
  {
    id: 'salt_square',
    name: { en: 'Salt Square', bs: 'Solni trg' },
    description: {
      en: 'A historical square commemorating Tuzla\'s 2,500-year salt mining heritage, featuring a replica of an ancient Neolithic salt well.',
      bs: 'Historijski trg posvećen tuzlanskoj 2.500 godina dugoj tradiciji eksploatacije soli, sa replikom neolitskog bunara za so.',
      de: 'Historischer Platz zur Feier von Tuzlas 2.500-jähriger Salzgewinnungstradition mit einer Replik eines neolithischen Salzbrunnens.',
      tr: 'Tuzla\'nın 2.500 yıllık tuz madenciliği mirasını neolitik tuz kuyusu kopyasıyla sergileyen tarihi meydan.'
    },
    category: 'history',
    Html5Qrcode: '/assets/Gallery/QuestQRLocations/QuestQR/QRsonitrg.png',
    Image: '/assets/Gallery/QuestQRLocations/sonitrg.webp',
    audioByLang: {
      bs: '/audio/pois/bs/03_salt_square.mp3',
      en: '/audio/pois/en/03_salt_square.mp3',
      de: '/audio/pois/de/03_salt_square.mp3',
    }
  },
  {
    id: 'palacinkara',
    name: { en: 'Bagi Crêperie', bs: 'Palačinkara kod Bagija', de: 'Crêperie Bagi', tr: 'Bagi Krep' },
    description: {
      en: 'Tuzla\'s favorite dessert destination, famous for artisanal sweet and savory crêpes, pancake sushi, and delicious treats.',
      bs: 'Omiljena tuzlanska slatka destinacija, poznata po vrhunskim slatkim i slanim palačinkama, sushi palačinkama i poslasticama.',
      de: 'Tuzlas beliebtestes Dessert-Lokal, berühmt für süße und herzhafte Crêpes, Pancake-Sushi und köstliche Desserts.',
      tr: 'Tuzla\'nın en sevilen tatlı mekanı; lezzetli tatlı ve tuzlu krepleri, krep suşisi ve enfes tatlılarıyla ünlüdür.'
    },
    category: 'food',
    Html5Qrcode: '/assets/Gallery/QuestQRLocations/QuestQR/QRpalacinkara.png',
    Image: '/assets/Gallery/Food/bagi.webp'
  },
  {
    id: 'slana_banja',
    name: { en: 'Slana Banja Park', bs: 'Slana Banja' },
    description: {
      en: 'A peaceful hilltop memorial park and recreational forest with lush walking avenues, viewpoints, and historical monuments.',
      bs: 'Prelijepi memorijalni park i šetalište sa uređenim stazama, vidikovcima i historijskim spomenicima Tuzle.',
      de: 'Ruhiger Gedenkpark und Erholungsgebiet mit Spazierwegen, Panoramablicken und historischen Monumenten.',
      tr: 'Yürüyüş parkurları, manzara noktaları ve tarihi anıtlarıyla huzur dolu anıt parkı ve dinlenme alanı.'
    },
    category: 'nature',
    Html5Qrcode: '/assets/Gallery/QuestQRLocations/QuestQR/QRBanja.png',
    Image: '/assets/Gallery/QuestQRLocations/Slana_Banja.webp',
    audioByLang: {
      bs: '/audio/pois/bs/07_slana_banja.mp3',
      en: '/audio/pois/en/07_slana_banja.mp3',
      de: '/audio/pois/de/07_slana_banja.mp3',
    }
  },
  {
    id: 'kapija',
    name: { en: 'Kapija Memorial', bs: 'Kapija' },
    description: {
      en: 'Historic old town landmark and memorial square dedicated to the innocent young victims of the tragic May 25, 1995 shelling.',
      bs: 'Historijski spomenik u starom gradskom jezgru, posvećen nevino stradaloj tuzlanskoj omladini 25. maja 1995. godine.',
      de: 'Historisches Denkmal und Mahnmal im alten Stadtkern, gewidmet den unschuldigen jugendlichen Opfern vom 25. Mai 1995.',
      tr: '25 Mayıs 1995 trajik saldırısında hayatını kaybeden masum gençlere adanmış tarihi anıt ve anma meydanı.'
    },
    category: 'culture',
    Html5Qrcode: '/assets/Gallery/QuestQRLocations/QuestQR/QRkapija.png',
    Image: '/assets/Gallery/QuestQRLocations/kapija.webp',
    audioByLang: {
      bs: '/audio/pois/bs/04_kapija.mp3',
      en: '/audio/pois/en/04_kapija.mp3',
      de: '/audio/pois/de/04_kapija.mp3',
    }
  },
  {
    id: 'slapovi',
    name: { en: 'Saline Waterfalls', bs: 'Slani slapovi Panonika' },
    description: {
      en: 'Cascading saline waterfalls inside the Pannonian Lakes complex, providing natural inhalation therapy and refreshing relaxation.',
      bs: 'Kaskadni slani slapovi u sklopu kompleksa Panonskih jezera, koji pružaju prirodnu aerosolnu inhalaciju i osvježenje.',
      de: 'Kaskadierende Salzwasserfälle im Pannonischen Seenkomplex für natürliche Aerosol-Inhalation und Entspannung.',
      tr: 'Pannonian Gölleri kompleksinde yer alan, doğal aerosol inhalasyonu ve serinlik sunan tuz şelaleleri.'
    },
    category: 'nature',
    Html5Qrcode: '/assets/Gallery/QuestQRLocations/QuestQR/QRslapovi.png',
    Image: '/assets/Gallery/QuestQRLocations/tzslapovi.webp',
    audio: '/audio/pois/bs/08_slapovi.mp3'
  },
  {
    id: 'atelje_ismet',
    name: { en: 'Atelier Ismet Mujezinović', bs: 'Atelje Ismet Mujezinović' },
    description: {
      en: 'The memorial studio and art gallery honoring Ismet Mujezinović, one of Bosnia and Herzegovina\'s greatest fine artists.',
      bs: 'Memorijalni atelje i umjetnička galerija posvećena Ismetu Mujezinoviću, jednom od najistaknutijih bosanskohercegovačkih slikara.',
      de: 'Gedenkatelier und Galerie zu Ehren von Ismet Mujezinović, einem der bedeutendsten bosnischen Maler.',
      tr: 'Bosna Hersek\'in en önemli ressamlarından Ismet Mujezinović\'in anısına adanmış atölye ve sanat galerisi.'
    },
    category: 'art',
    Html5Qrcode: '/assets/Gallery/QuestQRLocations/QuestQR/QRAtelje.png',
    Image: '/assets/Gallery/QuestQRLocations/atelje.webp',

  },
  {
    id: 'bingo_city_centar',
    name: { en: 'Bingo City Center', bs: 'Bingo City Centar' },
    description: {
      en: 'The premier modern shopping, dining, and entertainment destination in the region with world brands and cinemas.',
      bs: 'Vodeći moderni centar za kupovinu, gastronomiju i zabavu u regiji Tuzle, sa svjetskim brendovima i multipleks kinom.',
      de: 'Das führende moderne Einkaufs-, Gastronomie- und Unterhaltungszentrum der Region mit Weltmarken und Kino.',
      tr: 'Tuzla bölgesinin önde gelen modern alışveriş, yeme-içme ve eğlence merkezi.'
    },
    category: 'shopping',
    Html5Qrcode: '/assets/Gallery/QuestQRLocations/QuestQR/QRBingoCityCenter.png',
    Image: '/assets/icons/Bingo-supermarket.webp',
    audio: '/audio/pois/bs/09_bingocitycentar.mp3',
    website: 'https://tuzla.bingocitycenter.ba/'
  },
  {
    id: 'mesa_selimovic',
    name: { en: 'Meša Selimović Monument', bs: 'Meša Selimović' },
    description: {
      en: 'Bronze statue commemorating Meša Selimović, Tuzla-born literary giant and author of \'Death and the Dervish\'.',
      bs: 'Bronzani spomenik posvećen Meši Selimoviću, rođenom Tuzlaku i velikanu književnosti, autoru remek-djela \'Derviš i smrt\'.',
      de: 'Bronzestatue für Meša Selimović, den in Tuzla geborenen literarischen Meister und Autor von \'Der Derwisch und der Tod\'.',
      tr: 'Tuzla doğumlu edebiyat ustası, \'Derviş ve Ölüm\' yazarı Meşa Selimoviç\'in bronz anıt heykeli.'
    },
    category: 'culture',
    Html5Qrcode: '/assets/Gallery/QuestQRLocations/QuestQR/QRMesaStatue.png',
    Image: '/assets/Gallery/QuestQRLocations/TuzlaMesaS.webp',
    audioByLang: {
      bs: '/audio/pois/bs/05_mesa_i_ismet.mp3',
      en: '/audio/pois/en/05_mesa_i_ismet.mp3',
      de: '/audio/pois/de/05_mesa_i_ismet.mp3',
    },
    video: 'https://cki4usi56q35b3t6.public.blob.vercel-storage.com/MesaSelimovic.mp4'
  },
  {
    id: 'tvrtko_park',
    name: { en: 'King Tvrtko Park', bs: 'Park Kralja Tvrtka I' },
    description: {
      en: 'Central city park crowned by the grand bronze statue of King Tvrtko I Kotromanić, the first King of Bosnia.',
      bs: 'Centralni gradski park kojim dominira grandiozni spomenik Kralju Tvrtku I Kotromaniću, prvom bosanskom kralju.',
      de: 'Zentraler Stadtpark mit der imposanten Bronzestatue von König Tvrtko I. Kotromanić, dem ersten König von Bosnien.',
      tr: 'Bosna\'nın ilk kralı Tvrtko I Kotromanić\'in görkemli bronz anıtının yer aldığı merkezi şehir parkı.'
    },
    category: 'history',
    Html5Qrcode: '/assets/Gallery/QuestQRLocations/QuestQR/QRtvrtko.png',
    Image: '/assets/Gallery/QuestQRLocations/ParkKraljaTvrtka.webp',
    audioByLang: {
      bs: '/audio/pois/bs/06_king_tvrtko.mp3',
      en: '/audio/pois/en/06_king_tvrtko.mp3',
      de: '/audio/pois/de/06_king_tvrtko.mp3',
    }
  },
  {
    id: 'panonika',
    name: { en: 'Pannonian Salt Lakes', bs: 'Panonska jezera' },
    description: {
      en: 'Europe\'s only salt lakes located right in a city center, offering therapeutic mineral water, pebble beaches, and summer fun.',
      bs: 'Jedina slana jezera u Evropi smještena u samom centru grada, sa ljekovitom mineralnom slanom vodom i šljunčanim plažama.',
      de: 'Europas einzige Salzseen im Stadtzentrum mit heilendem Mineralwasser, Kiesstränden und Sommerbadespaß.',
      tr: 'Avrupa\'nın şehir merkezinde yer alan tek tuz gölleri; şifalı mineral suyu, çakıl plajları ve rekreasyon alanları.'
    },
    category: 'nature',
    Html5Qrcode: '/assets/Gallery/QuestQRLocations/QuestQR/QRpanonika.png',
    Image: '/assets/Gallery/QuestQRLocations/panonsko_jezero.webp',
    audioByLang: {
      bs: '/audio/pois/bs/02_pannonica.mp3',
      en: '/audio/pois/en/02_pannonica.mp3',
      de: '/audio/pois/de/02_pannonica.mp3',
    }
  },
];

export const ROUTE_POI_PRESETS: RoutePoiPreset[] = [
  { name: { bs: "Panonska Jezera", en: "Pannonian Lakes" }, lat: 44.539076, lon: 18.679488, category: "nature", entryFee: "Paid 7.5 KM - 9 KM for entire day" },
  { name: { bs: "Slana Banja Park", en: "Slana Banja Park" }, lat: 44.536961, lon: 18.687983, category: "nature" },
  { name: { bs: "Trg Slobode", en: "Freedom Square" }, lat: 44.53954253369571, lon: 18.67508475352372, category: "culture" },
  { name: { bs: "Stara Česma", en: "Old Town Fountain" }, lat: 44.538982, lon: 18.675580, category: "culture" },
  { name: { bs: "Spomenik Kralju Tvrtku (I)", en: "King Tvrtko Monument" }, lat: 44.53812247668793, lon: 18.678359094003866, category: "history" },
  { name: { bs: "Spomenik Meši Selimoviću", en: "Mesa Selimovic Monument" }, lat: 44.53710706292608, lon: 18.67822758905615, category: "culture" },
  { name: { bs: "Džamija Šarena (Atik)", en: "Atik Mosque" }, lat: 44.54001556181191, lon: 18.673365480509432, category: "religion" },
  { name: { bs: "Saborna Crkva", en: "Orthodox Cathedral" }, lat: 44.53800051276164, lon: 18.679763716121386, category: "religion" },
  { name: { bs: "Bingo Centar(BCC)", en: "Bingo Shopping Center" }, lat: 44.53188635183338, lon: 18.652020274686947, category: "shopping" },
  { name: { bs: "Palačinkara kod Bagija", en: "Pancake-house Bagi" }, lat: 44.53454365316736, lon: 18.682516897004632, category: "food" },
  { name: { bs: "TC Mercator", en: "Mercator Shopping Center" }, lat: 44.5327311385098, lon: 18.68292815613492, category: "shopping" },
  { name: { bs: "TC Tuzlanka", en: "Tuzlanka Shopping Center" }, lat: 44.538634727509304, lon: 18.664878503738578, category: "shopping" }
];

export const POI_COLORS: Record<string, string> = {
  // Phase 1 — Old Town / Čaršija — light silver
  'trg_slobode': '#94a3b8',
  'stara_cesma': '#8e98a8ff',
  'kapija': '#52575eff',
  'mesa_selimovic': '#849dc0ff',
  // Phase 2 — Bosnian Kingdom (Bosansko kraljevstvo) — green
  'tvrtko_park': '#7cd49dff',
  'palacinkara': '#16a34a',
  'salt_square': '#53c77eff',
  // Phase 3 — Pannonian Sailor (Panonski mornar) — light blue to blue
  'panonika': '#00b3ffff',
  'slapovi': '#51c8ffff',
  'slana_banja': '#0c36f5ff',
  'atelje_ismet': '#3602c7ff',
  // Grand Final — Salt City Winner (Pobjednik Slanog Grada) — red
  'bingo_city_centar': '#ef4444',
};

export const QUEST_TARGET_COORDS: Record<string, { lat: number; lon: number }> = {
  trg_slobode: { lat: 44.5395175, lon: 18.6749037 },
  stara_cesma: { lat: 44.538982, lon: 18.675580 },
  salt_square: { lat: 44.5382182, lon: 18.6759398 },
  palacinkara: { lat: 44.5383762, lon: 18.6775339 },
  slana_banja: { lat: 44.536961, lon: 18.687983 },
  panonika: { lat: 44.539076, lon: 18.679488 },
  slapovi: { lat: 44.5404243, lon: 18.6819408 },
  kapija: { lat: 44.53863, lon: 18.676805 },
  atelje_ismet: { lat: 44.5371465, lon: 18.6810454 },
  bingo_city_centar: { lat: 44.532177, lon: 18.651743 },
  mesa_selimovic: { lat: 44.5370993, lon: 18.6781216 },
  tvrtko_park: { lat: 44.5380826, lon: 18.6783327 },
};

export const PHASE_1_POIS = ['trg_slobode', 'stara_cesma', 'kapija', 'mesa_selimovic'];
export const PHASE_2_POIS = ['tvrtko_park', 'palacinkara', 'salt_square'];
export const PHASE_3_POIS = ['panonika', 'slapovi', 'slana_banja', 'atelje_ismet'];
export const GRAND_FINALE_POIS = ['bingo_city_centar'];

export const PHASE_META = {
  1: { badge: { en: 'Old Town', bs: 'Čaršija', de: 'Altstadt', tr: 'Eski Şehir' }, color: '#94a3b8', colorClass: 'bg-slate-400' },
  2: { badge: { en: 'Bosnian Kingdom', bs: 'Bosansko kraljevstvo', de: 'Bosnisches Königreich', tr: 'Bosna Krallığı' }, color: '#16a34a', colorClass: 'bg-green-600' },
  3: { badge: { en: 'Pannonian Sailor', bs: 'Panonski mornar', de: 'Pannonischer Seemann', tr: 'Pannonian Denizci' }, color: '#38bdf8', colorClass: 'bg-sky-400' },
  4: { badge: { en: 'Winner of Salt City', bs: 'Pobjednik Slanog Grada', de: 'Gewinner der Salzstadt', tr: 'Tuz Şehri Kazananı' }, color: '#ef4444', colorClass: 'bg-red-500' },
} as const;

export function isPoiRewardUnlocked(poiId: string, unlockedRewards: string[]): boolean {
  if (unlockedRewards.includes(poiId)) return true;

  return false;
}

export function getPoiPhase(poiId: string): number {
  if (PHASE_1_POIS.includes(poiId)) return 1;
  if (PHASE_2_POIS.includes(poiId)) return 2;
  if (PHASE_3_POIS.includes(poiId)) return 3;
  if (GRAND_FINALE_POIS.includes(poiId)) return 4;
  return 1;
}

export function getCurrentQuestPhase(unlockedRewards: string[]): number {
  const isP1 = PHASE_1_POIS.every(id => isPoiRewardUnlocked(id, unlockedRewards));
  if (!isP1) return 1;
  const isP2 = PHASE_2_POIS.every(id => isPoiRewardUnlocked(id, unlockedRewards));
  if (!isP2) return 2;
  const isP3 = PHASE_3_POIS.every(id => isPoiRewardUnlocked(id, unlockedRewards));
  if (!isP3) return 3;
  return 4;
}


export const QUEST_GAME_RULES: Record<Language, { title: string; text: string }> = {
  bs: {
    title: 'Pravila igre potrage',
    text: 'Pronađite označene lokacije na mapi grada. Pratite kompas i GPS mjerenje udaljenosti. Kada stignete unutar 25m od lokacije, pronađite QR kod i skenirajte ga kako biste osvojili značku i prešli u sljedeću fazu.',
  },
  en: {
    title: 'Quest Game Rules',
    text: 'Find the marked locations on the city map. Follow the compass and GPS distance meter. When you are within 25m of the location, scan the QR code to claim your badge and advance to the next phase.',
  },
  de: {
    title: 'Regeln für das Suchspiel',
    text: 'Finden Sie die markierten Orte auf der Stadtkarte. Folgen Sie dem Kompass und der GPS-Entfernungsmessung. Wenn Sie sich innerhalb von 25m befinden, scannen Sie den QR-Code, um Abzeichen und Belohnungen freizuschalten.',
  },
  tr: {
    title: 'Keşif Oyunu Kuralları',
    text: 'Şehir haritasında işaretlenmiş konumları bulun. Pusula ve GPS mesafe ölçerini takip edin. Konuma 25m yaklaştığınızda QR kodunu tarayın ve rozetler kazanarak sonraki aşamaya geçin.',
  },
};


