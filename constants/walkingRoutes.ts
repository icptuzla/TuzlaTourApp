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
    id: 'hiking-slana-banja-ridge',
    category: 'hiking',
    name: {
      en: 'Slana Banja Ridge & Pine Trail',
      bs: 'Greben Slana Banja i borova staza',
      de: 'Slana Banja Höhenweg & Kiefern-Trail',
      tr: 'Slana Banja Sırtı ve Çam Parkuru',
    },
    description: {
      en: 'Shaded forest paths above downtown Tuzla with gentle climbs, fresh pine air, and panoramic city views.',
      bs: 'Šumske staze iznad centra Tuzle sa blagim usponima, svježim zrakom i panoramskim pogledom na grad.',
      de: 'Schattige Waldwege oberhalb der Innenstadt mit sanften Anstiegen und Panoramablick.',
      tr: 'Şehir merkezinin yukarısında hafif yokuşlu, çam kokulu orman yolları ve panoramik şehir manzarası.',
    },
    distanceKm: 5.2,
    elevationGainM: 145,
    durationMin: 75,
    difficulty: 'moderate',
    highlights: {
      en: ['Slana Banja Park', 'Pine Ridge', 'City Panorama'],
      bs: ['Park Slana Banja', 'Borovi greben', 'Panorama grada'],
      de: ['Slana Banja Park', 'Kiefern-Kamm', 'Stadtpanorama'],
      tr: ['Slana Banja Parkı', 'Çam Sırtı', 'Şehir Panoraması'],
    },
    coordinates: [
      [18.681146, 44.5368],
      [18.6852, 44.5372],
      [18.687983, 44.536961],
      [18.6908, 44.5392],
      [18.681146, 44.5368],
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

