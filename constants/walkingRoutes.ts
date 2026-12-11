import { Language } from '../types';
import { DEFAULT_METERS_PER_STEP } from '../utils/stepCounterEngine';

export type WalkingRouteCategory = 'city' | 'hiking';

export interface WalkingRoute {
  id: string;
  category: WalkingRouteCategory;
  name: Record<Language, string>;
  description: Record<Language, string>;
  distanceKm: number;
  elevationGainM: number;
  durationMin: number;
  difficulty: 'easy' | 'moderate' | 'challenging';
  highlights: Record<Language, string[]>;
  // [lng, lat] coordinates for GPX & GeoJSON generation
  coordinates: [number, number][];
}

export const WALKING_ROUTES: WalkingRoute[] = [
  {
    id: 'city-old-town-lakes',
    category: 'city',
    name: {
      en: 'Old Town & Pannonian Lakes Loop',
      bs: 'Krug Stari Grad i Panonska jezera',
      de: 'Altstadt & Pannonische Seen Rundweg',
      tr: 'Eski Şehir ve Panonya Gölleri Turu',
    },
    description: {
      en: 'Scenic flat urban walk connecting Freedom Square, Salt Square, Kapija, and the Pannonian Salt Lakes promenade.',
      bs: 'Ravna gradska šetnja koja povezuje Trg slobode, Soni trg, Kapiju i šetalište Panonskih jezera.',
      de: 'Flacher Stadtspaziergang über den Freiheitsplatz, Salzplatz und die Promenade der Pannonischen Seen.',
      tr: 'Özgürlük Meydanı, Tuz Meydanı ve Panonya Gölleri yürüyüş yolunu birbirine bağlayan düz şehir rotası.',
    },
    distanceKm: 3.4,
    elevationGainM: 25,
    durationMin: 45,
    difficulty: 'easy',
    highlights: {
      en: ['Freedom Square', 'Salt Square', 'Pannonian Lakes'],
      bs: ['Trg slobode', 'Soni trg', 'Panonska jezera'],
      de: ['Freiheitsplatz', 'Salzplatz', 'Pannonische Seen'],
      tr: ['Özgürlük Meydanı', 'Tuz Meydanı', 'Panonya Gölleri'],
    },
    coordinates: [
      [18.674774, 44.539492],
      [18.67558, 44.538982],
      [18.675957, 44.538232],
      [18.678286, 44.537054],
      [18.679488, 44.539076],
      [18.674774, 44.539492],
    ],
  },
  {
    id: 'city-jala-park-promenade',
    category: 'city',
    name: {
      en: 'Jala River & City Park Promenade',
      bs: 'Šetalište uz Jalu i Gradski park',
      de: 'Jala-Ufer & Stadtpark Promenade',
      tr: 'Jala Nehri ve Şehir Parkı Yürüyüşü',
    },
    description: {
      en: 'Relaxing riverside walk from King Tvrtko Park along the Jala riverfront toward Mellain and Mejdan.',
      bs: 'Opuštajuća šetnja od Parka kralja Tvrtka uz rijeku Jalu prema Mellainu i Mejdanu.',
      de: 'Entspannter Spaziergang vom König-Tvrtko-Park entlang der Jala Richtung Mellain und Mejdan.',
      tr: 'Kral Tvrtko Parkından Jala nehri boyunca Mellain ve Meydan yönüne rahatlatıcı şehir yürüyüşü.',
    },
    distanceKm: 4.8,
    elevationGainM: 35,
    durationMin: 60,
    difficulty: 'easy',
    highlights: {
      en: ['King Tvrtko Park', 'Jala Promenade', 'Mellain'],
      bs: ['Park kralja Tvrtka', 'Šetalište Jala', 'Mellain'],
      de: ['Tvrtko-Park', 'Jala-Promenade', 'Mellain'],
      tr: ['Tvrtko Parkı', 'Jala Sahili', 'Mellain'],
    },
    coordinates: [
      [18.678333, 44.538083],
      [18.677534, 44.538376],
      [18.681146, 44.5368],
      [18.6845, 44.5349],
      [18.678333, 44.538083],
    ],
  },
  {
    id: 'hiking-vrsani-tajno-jezero-debelo-brdo',
    category: 'hiking',
    name: {
      en: 'Vršani - Tajno jezero - Debelo Brdo',
      bs: 'Vršani - Tajno jezero - Debelo Brdo',
      de: 'Vršani - Tajno jezero - Debelo Brdo',
      tr: 'Vršani - Tajno jezero - Debelo Brdo',
    },
    description: {
      en: 'Scenic forest and ridge loop from Vršani past the hidden Tajno jezero lake up to Debelo Brdo.',
      bs: 'Slikovita šumska i grebenska staza od Vršana pored Tajnog jezera do Debelog Brda.',
      de: 'Malerische Wald- und Kammrunde von Vršani vorbei am versteckten See Tajno jezero bis nach Debelo Brdo.',
      tr: 'Vršani’den gizli Tajno jezero gölü üzerinden Debelo Brdo’ya uzanan manzaralı orman ve sırt parkuru.',
    },
    distanceKm: 14.8,
    elevationGainM: 673,
    durationMin: 240,
    difficulty: 'challenging',
    highlights: {
      en: ['Vršani', 'Tajno jezero', 'Debelo Brdo'],
      bs: ['Vršani', 'Tajno jezero', 'Debelo Brdo'],
      de: ['Vršani', 'Tajno jezero', 'Debelo Brdo'],
      tr: ['Vršani', 'Tajno jezero', 'Debelo Brdo'],
    },
    coordinates: [
      [18.694405, 44.533877],
      [18.693627, 44.53291],
      [18.691615, 44.531738],
      [18.691088, 44.529827],
      [18.691213, 44.527987],
      [18.691828, 44.526557],
      [18.68914, 44.526022],
      [18.688305, 44.524162],
      [18.687232, 44.522362],
      [18.685698, 44.520622],
      [18.68514, 44.518763],
      [18.685477, 44.516807],
      [18.684267, 44.515512],
      [18.68189, 44.514622],
      [18.679437, 44.514565],
      [18.677857, 44.513958],
      [18.675878, 44.513273],
      [18.674997, 44.511578],
      [18.674993, 44.510458],
      [18.67615, 44.509293],
      [18.678845, 44.508913],
      [18.681132, 44.508243],
      [18.682565, 44.507143],
      [18.681797, 44.507977],
      [18.681978, 44.507787],
      [18.683393, 44.50676],
      [18.684627, 44.505685],
      [18.686577, 44.504385],
      [18.687167, 44.503035],
      [18.68613, 44.50135],
      [18.687752, 44.502052],
      [18.68996, 44.50326],
      [18.691815, 44.504738],
      [18.694093, 44.505747],
      [18.696783, 44.505998],
      [18.699493, 44.506075],
      [18.699858, 44.504863],
      [18.701117, 44.503135],
      [18.702862, 44.501717],
      [18.704018, 44.500268],
      [18.705523, 44.501527],
      [18.706152, 44.503565],
      [18.707702, 44.504733],
      [18.708137, 44.507115],
      [18.706215, 44.508638],
      [18.705997, 44.510498],
      [18.704645, 44.512395],
      [18.704147, 44.51397],
      [18.705243, 44.51597],
      [18.707245, 44.517412],
      [18.706863, 44.519437],
      [18.708053, 44.521312],
      [18.707285, 44.523482],
      [18.704652, 44.524192],
      [18.70239, 44.525372],
      [18.699705, 44.526367],
      [18.697368, 44.527645],
      [18.69622, 44.528937],
      [18.697275, 44.531023],
      [18.697175, 44.532162],
      [18.694677, 44.532847],
      [18.691477, 44.533493],
      [18.692133, 44.533378],
      [18.694482, 44.533847],
      [18.694315, 44.533995],
    ],
  },
  {
    id: 'hiking-ilincica-viewpoint',
    category: 'hiking',
    name: {
      en: 'Ilinčica Forest & Viewpoint Trail',
      bs: 'Izletište Ilinčica i vidikovac',
      de: 'Ilinčica Wald- & Aussichtspfad',
      tr: 'Ilinčica Orman ve Seyir Tepesi Parkuru',
    },
    description: {
      en: 'Classic Tuzla hiking route climbing through beech and oak forest to the Ilinčica picnic hill and lookout.',
      bs: 'Klasična tuzlanska planinarska ruta kroz bukovu i hrastovu šumu do izletišta i vidikovca Ilinčica.',
      de: 'Klassische Wanderroute durch Buchen- und Eichenwald hinauf zum Aussichtspunkt Ilinčica.',
      tr: 'Kayın ve meşe ormanları arasından Ilinčica mesire alanı ve seyir tepesine çıkan klasik doğa yürüyüşü.',
    },
    distanceKm: 7.8,
    elevationGainM: 290,
    durationMin: 115,
    difficulty: 'challenging',
    highlights: {
      en: ['Ilinčica Ridge', 'Forest Trails', 'Tuzla Valley View'],
      bs: ['Greben Ilinčice', 'Šumske staze', 'Pogled na Tuzlu'],
      de: ['Ilinčica-Kamm', 'Waldwege', 'Blick auf Tuzla'],
      tr: ['Ilinčica Sırtı', 'Orman Yolları', 'Tuzla Manzarası'],
    },
    coordinates: [
      [18.674774, 44.539492],
      [18.6725, 44.5342],
      [18.6698, 44.5285],
      [18.6662, 44.5238],
      [18.674774, 44.539492],
    ],
  },
];

export function estimateRouteSteps(distanceKm: number): number {
  return Math.round((distanceKm * 1000) / DEFAULT_METERS_PER_STEP);
}

export function buildRouteGeoJson(route: WalkingRoute): string {
  const geojson = {
    type: 'FeatureCollection',
    features: [
      {
        type: 'Feature',
        properties: {
          id: route.id,
          name: route.name.en,
          category: route.category,
          distance_km: route.distanceKm,
          elevation_gain_m: route.elevationGainM,
          estimated_steps: estimateRouteSteps(route.distanceKm),
        },
        geometry: {
          type: 'LineString',
          coordinates: route.coordinates,
        },
      },
    ],
  };
  return JSON.stringify(geojson, null, 2);
}

export function buildRouteGpx(route: WalkingRoute): string {
  const trkpts = route.coordinates
    .map(([lng, lat]) => `      <trkpt lat="${lat.toFixed(6)}" lon="${lng.toFixed(6)}"></trkpt>`)
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<gpx version="1.1" creator="Tuzla Tour Guide - Walking to Health" xmlns="http://www.topografix.com/GPX/1/1">
  <metadata>
    <name>${route.name.en}</name>
    <desc>${route.description.en}</desc>
  </metadata>
  <trk>
    <name>${route.name.en}</name>
    <type>${route.category}</type>
    <trkseg>
${trkpts}
    </trkseg>
  </trk>
</gpx>
`;
}

export function triggerFileDownload(filename: string, content: string, mimeType: string): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

