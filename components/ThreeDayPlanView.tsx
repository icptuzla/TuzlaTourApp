import React, { useEffect, useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  Circle,
  Clock,
  Compass,
  ExternalLink,
  MapPin,
  Plane,
  Utensils,
  Hotel,
  Sun,
  Trees,
  ShoppingBag,
  Bus,
  RotateCcw,
  Info
} from 'lucide-react';
import { Preferences } from '@capacitor/preferences';
import { Language } from '../types';

interface ThreeDayPlanViewProps {
  lang: Language;
  onSwitchToPracticalInfo?: () => void;
}

interface Milestone {
  id: string;
  day: 1 | 2 | 3;
  time: string;
  category: 'transit' | 'hotel' | 'food' | 'quest' | 'lakes' | 'nature' | 'shopping';
  title: string;
  description: string;
  points: string[];
  tip?: string;
  actionLabel?: string;
  actionType?: 'practicalInfo' | 'food' | 'accommodation' | 'quest';
}

const STORAGE_KEY = 'tuzla_3day_plan_completed_milestones';

export const ThreeDayPlanView: React.FC<ThreeDayPlanViewProps> = ({
  lang,
  onSwitchToPracticalInfo,
}) => {
  const [activeDay, setActiveDay] = useState<number>(0); // 0 = all, 1 = day 1, 2 = day 2, 3 = day 3
  const [completedIds, setCompletedIds] = useState<string[]>([]);

  useEffect(() => {
    const loadProgress = async () => {
      try {
        const { value } = await Preferences.get({ key: STORAGE_KEY });
        if (value) {
          setCompletedIds(JSON.parse(value));
        }
      } catch {
        // ignore
      }
    };
    loadProgress();
  }, []);

  const toggleMilestone = async (id: string) => {
    const updated = completedIds.includes(id)
      ? completedIds.filter((item) => item !== id)
      : [...completedIds, id];
    setCompletedIds(updated);
    await Preferences.set({ key: STORAGE_KEY, value: JSON.stringify(updated) });
  };

  const resetProgress = async () => {
    if (window.confirm(lang === 'bs' ? 'Poništiti napredak plana?' : 'Reset itinerary progress?')) {
      setCompletedIds([]);
      await Preferences.remove({ key: STORAGE_KEY });
    }
  };

  const copy = {
    en: {
      badge: 'Recommended 72-Hour Itinerary',
      title: '3-Day Tuzla Tour Plan',
      subtitle: 'Carefully crafted itinerary through historic squares, the only salt lakes in Europe, local gastronomy, the Ilinčica excursion spot, and shopping.',
      allDays: 'All 3 Days',
      day1: 'Day 1: Arrival & First Steps',
      day2: 'Day 2: Pannonian Lakes & Old Town',
      day3: 'Day 3: Nature, Shopping & Departure',
      progressTitle: 'Tour Progress',
      resetBtn: 'Reset Checkmarks',
      openPracticalGuideNotice: 'Landing at Tuzla Airport (TZL)? Check flights, bus line 11, stay registration, internet, and currency.',
      openPracticalGuideBtn: 'View Practical Info',
      thanksTitle: 'Thank You for Visiting Tuzla!',
      thanksSubtitle: 'We wish you a safe trip back and hope to see you again. Have a safe journey!',
      categories: {
        transit: 'Transport & Flight',
        hotel: 'Accommodation',
        food: 'Food & Drink',
        quest: 'Quest & Culture',
        lakes: 'Lakes & Relaxation',
        nature: 'Nature & Viewpoint',
        shopping: 'Shopping & Leisure',
      },
      milestones: [
        // DAY 1
        {
          id: 'd1_flight',
          day: 1,
          time: 'Morning / Arrival',
          category: 'transit',
          title: 'Landing at Tuzla International Airport (TZL)',
          description: 'Touchdown in Dubrave and quick transfer to the city center.',
          points: [
            'Open the Tuzla Tour Guide app for routes and taxi contacts',
            'Call an airport taxi (~30–40 KM) or take a bus: direct Line 34 (stops at the airport) or Line 11 via Dubrave (2.50 – 5.50 KM)',
            'Reach central Tuzla in 20 to 50 minutes',
          ],
          tip: 'Tip: Have cash ready for bus lines 34 and 11 (ticket price is from 2.50 KM to 5.50 KM depending on the route). Check the detailed timetable in the Useful Info section.',
          actionLabel: 'Airport & Bus Guide',
          actionType: 'practicalInfo',
        },
        {
          id: 'd1_hotel',
          day: 1,
          time: 'Midday',
          category: 'hotel',
          title: 'Check-In & Stay Registration',
          description: 'Settle in and rest from your journey.',
          points: [
            'Open the "Accommodation" tab in the app to browse hotels and call directly',
            'Show your passport at reception — hotels automatically handle legal stay registration within 24 hours',
            'Use "Smart Navigation" to reach your hotel easily',
          ],
          tip: 'Tip: Central hotels (Grand Hotel Tuzla, Hotel Mellain, Heartland City) are just a few steps from the main promenade.',
        },
        {
          id: 'd1_lunch',
          day: 1,
          time: '13:30 - Lunch',
          category: 'food',
          title: 'Tuzla Ćevapi & Pies',
          description: 'Try the famous Tuzla ćevapi in flatbread soaked with savory broth (poljeva).',
          points: [
            'Visit traditional ćevabdžinice such as Limenka or Čaršijska Česma restaurant',
            'Order a portion of ćevapi in flatbread with kajmak and onions',
            'Or order fast delivery straight to your location via the "Food" tab',
          ],
          tip: 'Tip: Traditional ćevabdžinice prefer cash payment (KM).',
        },
        {
          id: 'd1_quest',
          day: 1,
          time: '18:00 - Afternoon',
          category: 'quest',
          title: 'Interactive Quest & City Exploration',
          description: 'Explore historic landmarks and unlock discounts.',
          points: [
            'Open the "Quest" tab and follow the map to historic points',
            'Visit Freedom Square (Trg Slobode), the fountain, and the monument to Ismet Mujezinović and Meša Selimović',
            'Scan QR codes at locations and save digital coupons in the app',
          ],
          tip: 'Tip: You can redeem earned coupons for discounts at partner venues.',
        },
        {
          id: 'd1_dinner',
          day: 1,
          time: '20:00 - Dinner',
          category: 'food',
          title: 'Dinner & Stroll Along Korzo',
          description: 'Enjoy the evening atmosphere of the city promenade.',
          points: [
            'Have dinner at Zlatnik, Kapija, or your hotel restaurant',
            'Walk through the Korzo pedestrian zone surrounded by Austro-Hungarian architecture',
            'Enjoy a traditional Bosnian coffee',
          ],
        },

        // DAY 2
        {
          id: 'd2_pannonica',
          day: 2,
          time: '09:00 - Morning',
          category: 'lakes',
          title: 'Pannonian Lakes — Unique Saltwater Resort',
          description: 'Swim in the only saltwater lakes in a city center in Europe.',
          points: [
            'Open the map and head toward Pannonian Lakes (5 min walk from Freedom Square)',
            'Tip: Arrive as early as possible (08:30–09:30) while the water is clearest and sun loungers are available',
            'Opening hours: 08:00 – 20:00; Day ticket: 7.50 KM, weekends 9.50 KM',
            'Visit the Neolithic Pile-Dwelling Archaeological Park and the Geological Salt Museum for free',
          ],
          tip: 'Tip: Bring a swimsuit, flip-flops, and a towel. The therapeutic salty water is great for the skin and airways. Upon first entry, bringing your own food and non-alcoholic drinks is allowed strictly in plastic packaging. Please respect the lake house rules.',
        },
        {
          id: 'd2_old_town',
          day: 2,
          time: '16:30 - Afternoon',
          category: 'quest',
          title: 'Old Town & Salt Square (Soni Trg)',
          description: 'Discover a salt-harvesting tradition spanning over 7,000 years.',
          points: [
            'Walk to Soni Trg with a replica of a Neolithic brine-boiling vessel',
            'See Turali-beg Mosque with its unique stone minaret',
            'Look for hidden QR codes for extra surprises in the app and get a discount on a pancake portion at "Kod Bagija"',
          ],
          tip: 'Tip: Try the combination of Nutella, Plazma biscuits, and fresh fruit.',
        },
        {
          id: 'd2_dinner',
          day: 2,
          time: '20:00 - Dinner',
          category: 'food',
          title: 'Tuzlansko Beer & Evening Hangout',
          description: 'Unwind in an authentic city pub.',
          points: [
            'Visit Pivnica Tuzlanske pivare and try freshly tapped Tuzlanski pilsner',
            'Try Bosnian meze with cured meat and cheese',
            'Get ready for tomorrow\'s trip into nature',
          ],
        },

        // DAY 3
        {
          id: 'd3_ilincica',
          day: 3,
          time: '09:30 - Morning',
          category: 'nature',
          title: 'Ilinčica Excursion Spot & Viewpoint',
          description: 'Enjoy the adventure park, pine forest, and panoramic views of Tuzla.',
          points: [
            'Open navigation to Ilinčica excursion spot (10 min by taxi or a light uphill walk)',
            'Enjoy marked walking trails, shade, and the adventure park',
            'Recommendation: Bring refreshments and enjoy a picnic at the viewpoint overlooking the whole city',
          ],
          tip: 'Tip: A great spot for morning photos of sun-drenched Tuzla.',
        },
        {
          id: 'd3_bcc',
          day: 3,
          time: '13:30 - Afternoon',
          category: 'shopping',
          title: 'Shopping & Break at Bingo City Center (BCC)',
          description: 'The largest and most modern shopping mall in the region.',
          points: [
            'Visit Bingo City Center (BCC) or RK Tuzlanka in the center',
            'Buy local products, souvenirs, local honey, and famous Tuzla salt',
            'Relax with coffee and cakes at modern cafes',
            'Scan QR codes at partner spots for rewards',
          ],
          tip: 'Tip: At BCC you have ATMs, a currency exchange office, and a large hypermarket for everything you need for your trip, plus a kids\' playroom, cinema, and many fashion brands.',
        },
        {
          id: 'd3_departure',
          day: 3,
          time: 'Late Afternoon / Evening',
          category: 'transit',
          title: 'Return to TZL Airport: Line 34, Line 11, or Taxi',
          description: 'Comfortable and timely departure for your flight.',
          points: [
            'Check your flight time — arrive at TZL Airport at least 2 hours early',
            'Call a taxi or take direct bus Line 34 from AS Istok (or Line 11 via Dubrave)',
            'Have cash ready for the ticket (2.50 – 5.50 KM depending on distance)',
          ],
          tip: 'Tip: Due to passport control during peak flight hours, keep your passport ready for the exit stamp.',
          actionLabel: 'Airport & Bus Guide',
          actionType: 'practicalInfo',
        },
      ] as Milestone[],
    },
    bs: {
      badge: 'Preporučeni 72-satni program',
      title: '3-Dnevni plan obilaska Tuzle',
      subtitle: 'Pažljivo osmišljen itinerar kroz historijske trgove, jedinstvena slana jezera u Evropi, domaću gastronomiju, izletište Ilinčica i shopping.',
      allDays: 'Sva 3 dana',
      day1: 'Dan 1: Dolazak i prvi koraci',
      day2: 'Dan 2: Panonska jezera i Stari grad',
      day3: 'Dan 3: Priroda, shopping i polazak',
      progressTitle: 'Napredak obilaska',
      resetBtn: 'Poništi kvačice',
      openPracticalGuideNotice: 'Slijećete na Aerodrom Tuzla (TZL)? Pogledajte letove, autobusku liniju 11, prijavu boravka, internet i valutu.',
      openPracticalGuideBtn: 'Pogledaj praktične info',
      thanksTitle: 'Hvala na posjeti Tuzli!',
      thanksSubtitle: 'Želimo vam siguran povratak i dođite nam ponovo. Sretan put!',
      categories: {
        transit: 'Prevoz i let',
        hotel: 'Smještaj',
        food: 'Hrana i piće',
        quest: 'Potraga i kultura',
        lakes: 'Jezera i odmor',
        nature: 'Priroda i vidikovac',
        shopping: 'Kupovina i relaksacija',
      },
      milestones: [
        // DAN 1
        {
          id: 'd1_flight',
          day: 1,
          time: 'Jutro / Dolazak',
          category: 'transit',
          title: 'Slijetanje na Međunarodni aerodrom Tuzla (TZL)',
          description: 'Slijetanje u Dubravama i brz transfer do centra grada.',
          points: [
            'Otvorite Tuzla Tour Guide aplikaciju za rute i taksi kontakte',
            'Pozovite aerodromski taksi (~30–40 KM) ili idite autobusom: direktna Linija 34 (staje na aerodromu) ili Linija 11 preko Dubrava (2.50 – 5.50 KM)',
            'Stignite u centar Tuzle za 20 do 50 minuta',
          ],
          tip: 'Savjet: Za autobuske linije 34 i 11 pripremite gotovinu (cijena karte je od 2.50 KM do 5.50 KM u zavisnosti od relacije). Detaljni red vožnje pogledajte u sekciji Korisne info.',
          actionLabel: 'Vodič za aerodrom i bus',
          actionType: 'practicalInfo',
        },
        {
          id: 'd1_hotel',
          day: 1,
          time: 'Sredina dana',
          category: 'hotel',
          title: 'Prijava u smještaj i registracija boravka',
          description: 'Smjestite se i odmorite od putovanja.',
          points: [
            'Otvorite tab "Smještaj" u aplikaciji za pregled hotela i direktan poziv',
            'Pokažite pasoš na recepciji — hoteli automatski vrše zakonsku prijavu boravka unutar 24h',
            'Koristite "Smart navigaciju" za jednostavan dolazak do hotela',
          ],
          tip: 'Savjet: Hoteli u centru (Grand Hotel Tuzla, Hotel Mellain, Heartland City) su na nekoliko koraka od glavnog šetališta.',
        },
        {
          id: 'd1_lunch',
          day: 1,
          time: '13:30 - Ručak',
          category: 'food',
          title: 'Tuzlanski ćevapi i pite',
          description: 'Probajte čuvene tuzlanske ćevape u lepini natopljenom poljevom.',
          points: [
            'Posjetite tradicionalne ćevabdžinice poput Limenke ili restorana Čaršijska Česma',
            'Naručite porciju ćevapa u lepini s kajmakom i lukom',
            'Ili naručite brzu dostavu direktno na vašu lokaciju putem taba "Hrana"',
          ],
          tip: 'Savjet: Tradicionalne ćevabdžinice preferiraju plaćanje u gotovini (KM).',
        },
        {
          id: 'd1_quest',
          day: 1,
          time: '18:00 - Popodne',
          category: 'quest',
          title: 'Interaktivna potraga i upoznavanje grada',
          description: 'Istražite historijske znamenitosti i osvojite popuste.',
          points: [
            'Otvorite tab "Potraga" i pratite mapu ka historijskim tačkama',
            'Posjetite Trg Slobode, fontanu i spomenik Ismetu Mujezinoviću i Meši Selimoviću',
            'Skenirajte QR kodove na lokacijama i sačuvajte digitalne kupone u aplikaciji',
          ],
          tip: 'Savjet: Osvojene kupone možete iskoristiti kao popust u partnerskim objektima.',
        },
        {
          id: 'd1_dinner',
          day: 1,
          time: '20:00 - Večera',
          category: 'food',
          title: 'Večera i šetnja kroz Korzo',
          description: 'Uživajte u večernjoj atmosferi gradskog šetališta.',
          points: [
            'Večerajte u restoranu Zlatnik, Kapija ili hotelskom restoranu',
            'Prošetajte pješačkom zonom Korzo okruženom austrougarskom arhitekturom',
            'Popijte tradicionalnu bosansku kafu',
          ],
        },

        // DAN 2
        {
          id: 'd2_pannonica',
          day: 2,
          time: '09:00 - Jutro',
          category: 'lakes',
          title: 'Panonska jezera — Jedinstveno slano kupalište',
          description: 'Kupanje u jedinim slanim jezerima u centru grada u Evropi.',
          points: [
            'Otvorite mapu i uputite se ka Panonskim jezerima (5 min pješke od Trga Slobode)',
            'Savjet: Dođite što ranije (08:30–09:30) dok je voda najbistrija i ima slobodnih ležaljki',
            'Radno vrijeme: 08:00 – 20:00; Cijena cjelodnevne ulaznice: 7.50 KM, vikendom 9.50 KM',
            'Besplatno obiđite Arheološki park Neolitsko sojeničko naselje i geološki muzej soli',
          ],
          tip: 'Savjet: Ponesite kupaći kostim, papuče i peškir. Slana ljekovita voda izuzetno godi koži i disajnim putevima. Prilikom prvog ulaska dozvoljeno unošenje vlastite hrane i bezalkoholnih pića isključivo u plastičnoj ambalaži. Poštujte kućni red jezera',

        },
        {
          id: 'd2_old_town',
          day: 2,
          time: '16:30 - Popodne',
          category: 'quest',
          title: 'Stari Grad i Soni Trg',
          description: 'Otkrijte tradiciju vađenja soli dugu preko 7.000 godina.',
          points: [
            'Prošetajte do Sonog Trga s replikom neolitske posude za kuhanje slanice',
            'Pogledajte Turali-begovu džamiju s jedinstvenim kamenim minaretom',
            'Potražite skrivene QR kodove za dodatna iznenađenja u aplikaciji i ostvarite popust na porciju palačinaka "Kod Bagija"',
          ],
          tip: 'Savjet: Isprobajte kombinaciju Nutella, plazma keks i svježe voće.',

        },
        {
          id: 'd2_dinner',
          day: 2,
          time: '20:00 - Večera',
          category: 'food',
          title: 'Tuzlansko pivo i večernje druženje',
          description: 'Opustite se u autentičnoj gradskoj pivnici.',
          points: [
            'Posjetite Pivnicu Tuzlanske pivare i probajte svježe točeni Tuzlanski pilsner',
            'Probajte bosansku mezu sa suhim mesom i sirom',
            'Pripremite se za sutrašnji izlet u prirodu',
          ],
        },

        // DAN 3
        {
          id: 'd3_ilincica',
          day: 3,
          time: '09:30 - Jutro',
          category: 'nature',
          title: 'Izletište i vidikovac Ilinčica',
          description: 'Uživajte u adrenalinskom parku, borovoj šumi i panorami Tuzle.',
          points: [
            'Otvorite navigaciju ka izletištu Ilinčica (10 min taksijem ili lagana šetnja uzbrdo)',
            'Uživajte u uređenim stazama za šetnju, hladovini i adrenalinskom parku',
            'Preporuka: Ponesite osvježenje i uživajte u pikniku na vidikovcu s pogledom na cijeli grad',
          ],
          tip: 'Savjet: Izvrsno mjesto za jutarnje fotografije Tuzle okupane suncem.',
        },
        {
          id: 'd3_bcc',
          day: 3,
          time: '13:30 - Popodne',
          category: 'shopping',
          title: 'Shopping i odmor u Bingo City Center (BCC)',
          description: 'Najveći i najmoderniji tržni centar u regiji.',
          points: [
            'Posjetite Bingo City Center (BCC) ili RK Tuzlanku u centru',
            'Kupite domaće proizvode, suvenire, lokalni med i poznatu tuzlansku so',
            'Opustite se uz kafu i kolače u modernim kafeterijama',
            'Skenirajte QR kodove na partnerskim lokacijama za nagrade',
          ],
          tip: 'Savjet: U BCC-u imate bankomate, mjenjačnicu i veliki hipermarket za sve što vam zatreba za put. Igraonicu za djecu, bioskop i mnoge modne brendove',
        },
        {
          id: 'd3_departure',
          day: 3,
          time: 'Kasno popodne / Večer',
          category: 'transit',
          title: 'Povratak na aerodrom TZL: Linija 34, Linija 11 ili Taksi',
          description: 'Udoban i pravovremen polazak na let.',
          points: [
            'Provjerite vrijeme leta — na aerodrom TZL stignite najmanje 2 sata ranije',
            'Pozovite taksi ili idite direktnom autobuskom Linijom 34 sa AS Istok (ili Linijom 11 preko Dubrava)',
            'Pripremite gotovinu za kartu (2.50 – 5.50 KM zavisno od udaljenosti)',
          ],
          tip: 'Savjet: Zbog pasoške kontrole u vršnim satima letova, imajte pasoš spreman za izlazni pečat.',
          actionLabel: 'Vodič za aerodrom i bus',
          actionType: 'practicalInfo',
        },
      ] as Milestone[],
    },
    de: {
      badge: 'Empfohlenes 72-Stunden-Programm',
      title: '3-Tage-Tourplan für Tuzla',
      subtitle: 'Sorgfältig zusammengestellte Reiseroute durch historische Plätze, die einzigen Salzseen Europas, lokale Gastronomie, das Ausflugsziel Ilinčica und Shopping.',
      allDays: 'Alle 3 Tage',
      day1: 'Tag 1: Ankunft und erste Schritte',
      day2: 'Tag 2: Pannonische Seen und Altstadt',
      day3: 'Tag 3: Natur, Shopping und Abreise',
      progressTitle: 'Tourfortschritt',
      resetBtn: 'Häkchen zurücksetzen',
      openPracticalGuideNotice: 'Sie landen am Flughafen Tuzla (TZL)? Sehen Sie sich Flüge, Buslinie 11, Aufenthaltsanmeldung, Internet und Währung an.',
      openPracticalGuideBtn: 'Praktische Infos anzeigen',
      thanksTitle: 'Vielen Dank für Ihren Besuch in Tuzla!',
      thanksSubtitle: 'Wir wünschen Ihnen eine sichere Heimreise und freuen uns auf ein Wiedersehen. Gute Reise!',
      categories: {
        transit: 'Transport & Flug',
        hotel: 'Unterkunft',
        food: 'Essen & Trinken',
        quest: 'Rallye & Kultur',
        lakes: 'Seen & Erholung',
        nature: 'Natur & Aussichtspunkt',
        shopping: 'Einkaufen & Entspannung',
      },
      milestones: [
        // TAG 1
        {
          id: 'd1_flight',
          day: 1,
          time: 'Morgen / Ankunft',
          category: 'transit',
          title: 'Landung am Internationalen Flughafen Tuzla (TZL)',
          description: 'Landung in Dubrave und schneller Transfer ins Stadtzentrum.',
          points: [
            'Öffnen Sie die Tuzla Tour Guide App für Routen und Taxikontakte',
            'Rufen Sie ein Flughafentaxi (~30–40 KM) oder fahren Sie mit dem Bus: direkte Linie 34 (hält am Flughafen) oder Linie 11 über Dubrave (2.50 – 5.50 KM)',
            'Erreichen Sie das Zentrum von Tuzla in 20 bis 50 Minuten',
          ],
          tip: 'Tipp: Halten Sie Bargeld für die Buslinien 34 und 11 bereit (Fahrpreis liegt je nach Strecke zwischen 2.50 KM und 5.50 KM). Den genauen Fahrplan finden Sie im Bereich Nützliche Infos.',
          actionLabel: 'Flughafen- & Busguide',
          actionType: 'practicalInfo',
        },
        {
          id: 'd1_hotel',
          day: 1,
          time: 'Mittag',
          category: 'hotel',
          title: 'Check-in & Aufenthaltsanmeldung',
          description: 'Kommen Sie an und erholen Sie sich von der Reise.',
          points: [
            'Öffnen Sie den Tab „Unterkunft“ in der App, um Hotels anzusehen und direkt anzurufen',
            'Zeigen Sie an der Rezeption Ihren Reisepass — Hotels erledigen die gesetzliche Aufenthaltsanmeldung automatisch innerhalb von 24 Stunden',
            'Nutzen Sie die „Smart Navigation“, um leicht zum Hotel zu gelangen',
          ],
          tip: 'Tipp: Hotels im Zentrum (Grand Hotel Tuzla, Hotel Mellain, Heartland City) sind nur wenige Schritte von der Hauptpromenade entfernt.',
        },
        {
          id: 'd1_lunch',
          day: 1,
          time: '13:30 - Mittagessen',
          category: 'food',
          title: 'Ćevapi & Pite aus Tuzla',
          description: 'Probieren Sie die berühmten Ćevapi aus Tuzla im Fladenbrot mit würziger Brühe (Poljeva).',
          points: [
            'Besuchen Sie traditionelle Ćevabdžinice wie Limenka oder das Restaurant Čaršijska Česma',
            'Bestellen Sie eine Portion Ćevapi im Fladenbrot mit Kajmak und Zwiebeln',
            'Oder bestellen Sie eine schnelle Lieferung direkt an Ihren Standort über den Tab „Essen“',
          ],
          tip: 'Tipp: Traditionelle Ćevabdžinice bevorzugen Barzahlung (KM).',
        },
        {
          id: 'd1_quest',
          day: 1,
          time: '18:00 - Nachmittag',
          category: 'quest',
          title: 'Interaktive Rallye & Stadterkundung',
          description: 'Entdecken Sie historische Sehenswürdigkeiten und sichern Sie sich Rabatte.',
          points: [
            'Öffnen Sie den Tab „Rallye“ und folgen Sie der Karte zu historischen Punkten',
            'Besuchen Sie den Freiheitsplatz (Trg Slobode), den Brunnen und das Denkmal für Ismet Mujezinović und Meša Selimović',
            'Scannen Sie QR-Codes an den Standorten und speichern Sie digitale Coupons in der App',
          ],
          tip: 'Tipp: Gewonnene Coupons können Sie bei Partnerbetrieben als Rabatt einlösen.',
        },
        {
          id: 'd1_dinner',
          day: 1,
          time: '20:00 - Abendessen',
          category: 'food',
          title: 'Abendessen & Spaziergang durch Korzo',
          description: 'Genießen Sie die Abendstimmung der Stadtpromenade.',
          points: [
            'Essen Sie im Restaurant Zlatnik, Kapija oder im Hotelrestaurant zu Abend',
            'Spazieren Sie durch die Fußgängerzone Korzo inmitten österreichisch-ungarischer Architektur',
            'Trinken Sie einen traditionellen bosnischen Kaffee',
          ],
        },

        // TAG 2
        {
          id: 'd2_pannonica',
          day: 2,
          time: '09:00 - Morgen',
          category: 'lakes',
          title: 'Pannonische Seen — Einzigartiges Salzwasserbad',
          description: 'Baden in den einzigen Salzwasserseen im Stadtzentrum Europas.',
          points: [
            'Öffnen Sie die Karte und gehen Sie zu den Pannonischen Seen (5 Min. zu Fuß vom Freiheitsplatz)',
            'Tipp: Kommen Sie möglichst früh (08:30–09:30), solange das Wasser am klarsten ist und Liegen frei sind',
            'Öffnungszeiten: 08:00 – 20:00; Tagesticket: 7.50 KM, am Wochenende 9.50 KM',
            'Besichtigen Sie kostenlos den Archäologischen Park Neolithische Pfahlbausiedlung und das Geologische Salzmuseum',
          ],
          tip: 'Tipp: Nehmen Sie Badesachen, Badeschuhe und ein Handtuch mit. Das heilkräftige Salzwasser tut Haut und Atemwegen besonders gut. Beim ersten Einlass ist das Mitbringen eigener Speisen und alkoholfreier Getränke ausschließlich in Plastikverpackungen erlaubt. Bitte beachten Sie die Hausordnung der Seen.',
        },
        {
          id: 'd2_old_town',
          day: 2,
          time: '16:30 - Nachmittag',
          category: 'quest',
          title: 'Altstadt & Salzplatz (Soni Trg)',
          description: 'Entdecken Sie eine über 7.000 Jahre alte Tradition der Salzgewinnung.',
          points: [
            'Gehen Sie zum Soni Trg mit einer Nachbildung eines neolithischen Sole-Siedegefäßes',
            'Sehen Sie sich die Turali-beg-Moschee mit ihrem einzigartigen Steinminarett an',
            'Suchen Sie nach versteckten QR-Codes für zusätzliche Überraschungen in der App und erhalten Sie Rabatt auf eine Portion Pfannkuchen „Kod Bagija“',
          ],
          tip: 'Tipp: Probieren Sie die Kombination aus Nutella, Plazma-Keksen und frischem Obst.',
        },
        {
          id: 'd2_dinner',
          day: 2,
          time: '20:00 - Abendessen',
          category: 'food',
          title: 'Tuzlansko-Bier & gemütlicher Abend',
          description: 'Entspannen Sie sich in einem authentischen Stadtpub.',
          points: [
            'Besuchen Sie die Pivnica Tuzlanske pivare und probieren Sie frisch gezapftes Tuzlanski Pilsner',
            'Probieren Sie bosnisches Meze mit Trockenfleisch und Käse',
            'Bereiten Sie sich auf den morgigen Ausflug in die Natur vor',
          ],
        },

        // TAG 3
        {
          id: 'd3_ilincica',
          day: 3,
          time: '09:30 - Morgen',
          category: 'nature',
          title: 'Ausflugsziel & Aussichtspunkt Ilinčica',
          description: 'Genießen Sie den Abenteuerpark, Kiefernwald und den Panoramablick über Tuzla.',
          points: [
            'Öffnen Sie die Navigation zum Ausflugsziel Ilinčica (10 Min. mit dem Taxi oder leichter Aufstieg zu Fuß)',
            'Genießen Sie gepflegte Wanderwege, Schatten und den Abenteuerpark',
            'Empfehlung: Nehmen Sie Erfrischungen mit und machen Sie ein Picknick am Aussichtspunkt mit Blick über die ganze Stadt',
          ],
          tip: 'Tipp: Ein hervorragender Ort für Morgenfotos vom sonnenüberfluteten Tuzla.',
        },
        {
          id: 'd3_bcc',
          day: 3,
          time: '13:30 - Nachmittag',
          category: 'shopping',
          title: 'Shopping & Pause im Bingo City Center (BCC)',
          description: 'Das größte und modernste Einkaufszentrum der Region.',
          points: [
            'Besuchen Sie das Bingo City Center (BCC) oder RK Tuzlanka im Zentrum',
            'Kaufen Sie regionale Produkte, Souvenirs, lokalen Honig und das bekannte Salz aus Tuzla',
            'Entspannen Sie bei Kaffee und Kuchen in modernen Cafés',
            'Scannen Sie QR-Codes an Partnerstandorten für Prämien',
          ],
          tip: 'Tipp: Im BCC finden Sie Geldautomaten, eine Wechselstube und einen großen Hypermarkt für alles, was Sie für die Reise brauchen, sowie einen Kinderspielbereich, ein Kino und viele Modemarken.',
        },
        {
          id: 'd3_departure',
          day: 3,
          time: 'Später Nachmittag / Abend',
          category: 'transit',
          title: 'Rückfahrt zum Flughafen TZL: Linie 34, Linie 11 oder Taxi',
          description: 'Bequeme und pünktliche Abreise zu Ihrem Flug.',
          points: [
            'Überprüfen Sie Ihre Flugzeit — kommen Sie mindestens 2 Stunden vorher am Flughafen TZL an',
            'Rufen Sie ein Taxi oder nehmen Sie die direkte Buslinie 34 ab AS Istok (oder Linie 11 über Dubrave)',
            'Halten Sie Bargeld für das Ticket bereit (2.50 – 5.50 KM je nach Entfernung)',
          ],
          tip: 'Tipp: Wegen der Passkontrolle zu Hauptflugzeiten halten Sie Ihren Reisepass für den Ausreisestempel bereit.',
          actionLabel: 'Flughafen- & Busguide',
          actionType: 'practicalInfo',
        },
      ] as Milestone[],
    },
    tr: {
      badge: 'Önerilen 72 Saatlik Program',
      title: '3 Günlük Tuzla Gezi Planı',
      subtitle: 'Tarihi meydanlar, Avrupa’daki tek tuz gölleri, yöresel gastronomi, İlinčica mesire alanı ve alışverişi kapsayan özenle hazırlanmış rota.',
      allDays: 'Tüm 3 Gün',
      day1: '1. Gün: Varış ve İlk Adımlar',
      day2: '2. Gün: Pannonik Göller ve Eski Şehir',
      day3: '3. Gün: Doğa, Alışveriş ve Dönüş',
      progressTitle: 'Gezi İlerlemesi',
      resetBtn: 'İşaretleri Sıfırla',
      openPracticalGuideNotice: 'Tuzla Havalimanı’na (TZL) mı iniyorsunuz? Uçuşları, 11 numaralı otobüs hattını, konaklama kaydını, interneti ve para birimini inceleyin.',
      openPracticalGuideBtn: 'Pratik Bilgileri Gör',
      thanksTitle: 'Tuzla’yı Ziyaret Ettiğiniz İçin Teşekkürler!',
      thanksSubtitle: 'Güvenli bir dönüş diler, yeniden bekleriz. İyi yolculuklar!',
      categories: {
        transit: 'Ulaşım ve Uçuş',
        hotel: 'Konaklama',
        food: 'Yeme ve İçme',
        quest: 'Görev ve Kültür',
        lakes: 'Göller ve Dinlenme',
        nature: 'Doğa ve Seyir Terası',
        shopping: 'Alışveriş ve Rahatlama',
      },
      milestones: [
        // 1. GÜN
        {
          id: 'd1_flight',
          day: 1,
          time: 'Sabah / Varış',
          category: 'transit',
          title: 'Tuzla Uluslararası Havalimanı’na (TZL) İniş',
          description: 'Dubrave’ye iniş ve şehir merkezine hızlı transfer.',
          points: [
            'Rotalar ve taksi iletişim bilgileri için Tuzla Tour Guide uygulamasını açın',
            'Havalimanı taksisi çağırın (~30–40 KM) veya otobüse binin: doğrudan 34 numaralı Hat (havalimanında durur) ya da Dubrave üzerinden 11 numaralı Hat (2.50 – 5.50 KM)',
            '20 ila 50 dakikada Tuzla merkezine ulaşın',
          ],
          tip: 'İpucu: 34 ve 11 numaralı otobüs hatları için nakit hazırlayın (bilet fiyatı güzergaha göre 2.50 KM ile 5.50 KM arasındadır). Detaylı sefer saatlerine Faydalı Bilgiler bölümünden bakın.',
          actionLabel: 'Havalimanı ve Otobüs Rehberi',
          actionType: 'practicalInfo',
        },
        {
          id: 'd1_hotel',
          day: 1,
          time: 'Öğle Saatleri',
          category: 'hotel',
          title: 'Otele Giriş ve Konaklama Kaydı',
          description: 'Yerleşin ve yolculuk yorgunluğunu atın.',
          points: [
            'Otelleri incelemek ve doğrudan aramak için uygulamadaki "Konaklama" sekmesini açın',
            'Resepsiyonda pasaportunuzu gösterin — oteller yasal konaklama kaydını 24 saat içinde otomatik olarak yapar',
            'Otele kolayca ulaşmak için "Akıllı Navigasyon" özelliğini kullanın',
          ],
          tip: 'İpucu: Merkezdeki oteller (Grand Hotel Tuzla, Hotel Mellain, Heartland City) ana yürüyüş yoluna sadece birkaç adım mesafededir.',
        },
        {
          id: 'd1_lunch',
          day: 1,
          time: '13:30 - Öğle Yemeği',
          category: 'food',
          title: 'Tuzla Ćevapi ve Börekleri',
          description: 'Lezzetli et suyuyla ıslatılmış pide (poljeva) içinde meşhur Tuzla ćevapi’sini deneyin.',
          points: [
            'Limenka veya Čaršijska Česma restoranı gibi geleneksel ćevabdžinice mekanlarına uğrayın',
            'Kaymak ve soğan eşliğinde pide içinde ćevapi porsiyonu sipariş edin',
            'Ya da "Yemek" sekmesi üzerinden bulunduğunuz konuma hızlı teslimat sipariş edin',
          ],
          tip: 'İpucu: Geleneksel ćevabdžinice mekanları nakit ödemeyi (KM) tercih eder.',
        },
        {
          id: 'd1_quest',
          day: 1,
          time: '18:00 - Öğleden Sonra',
          category: 'quest',
          title: 'Etkileşimli Görev ve Şehri Tanıma',
          description: 'Tarihi simge yapıları keşfedin ve indirim kazanın.',
          points: [
            '"Görev" sekmesini açın ve haritadaki tarihi noktalara doğru ilerleyin',
            'Özgürlük Meydanı’nı (Trg Slobode), çeşmeyi ve İsmet Mujezinović ile Meša Selimović anıtını ziyaret edin',
            'Konumlardaki QR kodları tarayın ve dijital kuponları uygulamaya kaydedin',
          ],
          tip: 'İpucu: Kazandığınız kuponları anlaşmalı mekanlarda indirim olarak kullanabilirsiniz.',
        },
        {
          id: 'd1_dinner',
          day: 1,
          time: '20:00 - Akşam Yemeği',
          category: 'food',
          title: 'Akşam Yemeği ve Korzo Yürüyüşü',
          description: 'Şehir yürüyüş yolunun akşam atmosferinin tadını çıkarın.',
          points: [
            'Zlatnik, Kapija restoranlarında veya otel restoranında akşam yemeği yiyin',
            'Avusturya-Macaristan mimarisiyle çevrili Korzo yaya bölgesinde yürüyün',
            'Geleneksel Bosna kahvesi için',
          ],
        },

        // 2. GÜN
        {
          id: 'd2_pannonica',
          day: 2,
          time: '09:00 - Sabah',
          category: 'lakes',
          title: 'Pannonik Göller — Eşsiz Tuzlu Su Plajı',
          description: 'Avrupa’da şehir merkezindeki tek tuzlu su göllerinde yüzün.',
          points: [
            'Haritayı açın ve Pannonik Göller’e yönelin (Özgürlük Meydanı’ndan 5 dk yürüme mesafesinde)',
            'İpucu: Suyun en berrak olduğu ve şezlongların boş bulunduğu saatlerde (08:30–09:30) olabildiğince erken gelin',
            'Çalışma saatleri: 08:00 – 20:00; Günlük giriş bileti: 7.50 KM, hafta sonu 9.50 KM',
            'Neolitik Kazık Evler Arkeoloji Parkı’nı ve Jeoloji Tuz Müzesi’ni ücretsiz gezin',
          ],
          tip: 'İpucu: Mayo, terlik ve havlu getirin. Şifalı tuzlu su cilde ve solunum yollarına çok iyi gelir. İlk girişte kendi yiyecek ve alkolsüz içeceklerinizi yalnızca plastik ambalajda getirmeye izin verilir. Lütfen göl kurallarına uyun.',
        },
        {
          id: 'd2_old_town',
          day: 2,
          time: '16:30 - Öğleden Sonra',
          category: 'quest',
          title: 'Eski Şehir ve Tuz Meydanı ("Soni Trg")',
          description: '7.000 yılı aşkın tuz çıkarma geleneğini keşfedin.',
          points: [
            'Neolitik salamura kaynatma kabının kopyasının bulunduğu "Soni Trg"’ye yürüyün',
            'Eşsiz taş minareye sahip Turali-beg Camii’ni görün',
            'Uygulamada ek sürprizler için gizli QR kodları arayın ve "Kod Bagija"da pankek porsiyonunda indirim kazanın',
          ],
          tip: 'İpucu: Nutella, Plazma bisküvi ve taze meyve ikilisini deneyin.',
        },
        {
          id: 'd2_dinner',
          day: 2,
          time: '20:00 - Akşam Yemeği',
          category: 'food',
          title: 'Tuzlansko Birası ve Akşam Sohbeti',
          description: 'Oturan bir şehir birahanesinde rahatlayın.',
          points: [
            'Pivnica Tuzlanske pivare’yi ziyaret edin ve taze fıçı Tuzlanski pilsner deneyin',
            'Kuru et ve peynir içeren Bosna mezelerini tadın',
            'Yarınki doğa gezisine hazırlanın',
          ],
        },

        // 3. GÜN
        {
          id: 'd3_ilincica',
          day: 3,
          time: '09:30 - Sabah',
          category: 'nature',
          title: 'İlinčica Mesire Alanı ve Seyir Terası',
          description: 'Macera parkının, çam ormanının ve Tuzla manzarasının keyfini çıkarın.',
          points: [
            'İlinčica mesire alanına navigasyonu açın (taksiyle 10 dk veya yokuş yukarı hafif yürüyüş)',
            'Düzenlenmiş yürüyüş yollarının, gölgeliklerin ve macera parkının keyfini çıkarın',
            'Öneri: Serinletici içecekler alın ve tüm şehri gören seyir terasında piknik yapın',
          ],
          tip: 'İpucu: Güneşle aydınlanmış Tuzla’nın sabah fotoğrafları için harika bir nokta.',
        },
        {
          id: 'd3_bcc',
          day: 3,
          time: '13:30 - Öğleden Sonra',
          category: 'shopping',
          title: 'Bingo City Center’da (BCC) Alışveriş ve Mola',
          description: 'Bölgenin en büyük ve en modern alışveriş merkezi.',
          points: [
            'Merkezdeki Bingo City Center’ı (BCC) veya RK Tuzlanka’yı ziyaret edin',
            'Yöresel ürünler, hediyelik eşyalar, yerel bal ve meşhur Tuzla tuzu satın alın',
            'Modern kafelerde kahve ve tatlı eşliğinde dinlenin',
            'Ödüller için anlaşmalı noktalardaki QR kodları tarayın',
          ],
          tip: 'İpucu: BCC’de yolculuğunuz için ihtiyacınız olan her şeye ulaşabileceğiniz ATM’ler, döviz bürosu ve büyük bir hipermarketin yanı sıra çocuk oyun alanı, sinema ve birçok moda markası bulunur.',
        },
        {
          id: 'd3_departure',
          day: 3,
          time: 'Öğleden Sonra Geç / Akşam',
          category: 'transit',
          title: 'TZL Havalimanı’na Dönüş: Hat 34, Hat 11 veya Taksi',
          description: 'Uçuşunuz için konforlu ve zamanında hareket.',
          points: [
            'Uçuş saatinizi kontrol edin — TZL Havalimanı’na en az 2 saat önce varın',
            'Taksi çağırın veya AS Istok’tan doğrudan 34 numaralı otobüs hattını (ya da Dubrave üzerinden 11 numaralı hattı) kullanın',
            'Bilet için nakit hazırlayın (mesafeye göre 2.50 – 5.50 KM)',
          ],
          tip: 'İpucu: Yoğun uçuş saatlerindeki pasaport kontrolü nedeniyle çıkış damgası için pasaportunuzu hazır bulundurun.',
          actionLabel: 'Havalimanı ve Otobüs Rehberi',
          actionType: 'practicalInfo',
        },
      ] as Milestone[],
    },
  };

  const t = copy[lang] ?? copy.en;

  const filteredMilestones =
    activeDay === 0 ? t.milestones : t.milestones.filter((m: { day: number; }) => m.day === activeDay);

  const completedCount = t.milestones.filter((m: { id: string; }) => completedIds.includes(m.id)).length;
  const progressPercent = Math.round((completedCount / t.milestones.length) * 100);

  const getCategoryIcon = (cat: Milestone['category']) => {
    switch (cat) {
      case 'transit':
        return <Plane className="h-4 w-4 text-blue-600" />;
      case 'hotel':
        return <Hotel className="h-4 w-4 text-indigo-600" />;
      case 'food':
        return <Utensils className="h-4 w-4 text-amber-600" />;
      case 'quest':
        return <Compass className="h-4 w-4 text-purple-600" />;
      case 'lakes':
        return <Sun className="h-4 w-4 text-cyan-600" />;
      case 'nature':
        return <Trees className="h-4 w-4 text-emerald-600" />;
      case 'shopping':
        return <ShoppingBag className="h-4 w-4 text-pink-600" />;
      default:
        return <MapPin className="h-4 w-4 text-blue-600" />;
    }
  };

  return (
    <div className="w-full space-y-6">
      {/* Top Banner Notice: Switch to Tourist Info */}
      < div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-2xl border border-cyan-200 bg-gradient-to-r from-cyan-50 via-blue-50 to-indigo-50 p-4 sm:p-5 shadow-sm" >
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-600 text-white shadow-md shadow-cyan-600/20">
            <Plane className="h-5 w-5" />
          </div>
          <div>
            <div className="text-xs font-black uppercase tracking-wider text-cyan-900">
              {lang === 'bs' ? 'Planirate dolazak letom?' : lang === 'de' ? 'Fluganreise nach Tuzla?' : lang === 'tr' ? 'Uçuşla mı geliyorsunuz?' : 'Planning Your Arrival?'}
            </div>
            <p className="mt-0.5 text-xs sm:text-sm font-semibold text-slate-700">
              {t.openPracticalGuideNotice}
            </p>
          </div>
        </div>

        {onSwitchToPracticalInfo && (
          <button
            onClick={onSwitchToPracticalInfo}
            className="inline-flex items-center gap-2 shrink-0 rounded-xl bg-blue-600 px-4 py-2.5 text-xs sm:text-sm font-black text-white shadow-md shadow-blue-600/20 hover:bg-blue-700 transition-colors"
          >
            {t.openPracticalGuideBtn}
          </button>
        )
        }
      </div >

      {/* Hero Header */}
      < div className="rounded-[2rem] border border-blue-100 bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 p-6 sm:p-8 text-white shadow-lg" >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-cyan-400/20 px-3 py-1 text-xs font-black uppercase tracking-widest text-cyan-300 border border-cyan-400/30">
              <Calendar className="h-3.5 w-3.5" />
              {t.badge}
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-black tracking-tight">{t.title}</h2>
            <p className="mt-2 max-w-2xl text-sm sm:text-base text-blue-100/80 leading-relaxed font-medium">
              {t.subtitle}
            </p>
          </div>

          {/* Progress Tracker Card */}
          <div className="rounded-2xl border border-white/10 bg-white/10 backdrop-blur-md p-4 min-w-[200px]">
            <div className="flex items-center justify-between text-xs font-black uppercase tracking-wider text-cyan-200">
              <span>{t.progressTitle}</span>
              <span>{progressPercent}%</span>
            </div>
            <div className="mt-2 text-2xl font-black text-white">
              {completedCount} <span className="text-sm font-normal text-white/60">/ {t.milestones.length}</span>
            </div>
            {/* Progress Bar */}
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/20">
              <div
                className="h-full bg-cyan-400 transition-all duration-500 rounded-full"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            {completedCount > 0 && (
              <button
                onClick={resetProgress}
                className="mt-3 flex items-center gap-1.5 text-[11px] font-bold text-white/70 hover:text-white transition-colors"
              >
                <RotateCcw className="h-3 w-3" />
                {t.resetBtn}
              </button>
            )}
          </div>
        </div>

        {/* Day Selector Pills */}
        <div className="mt-6 flex flex-wrap gap-2 pt-4 border-t border-white/10">
          <button
            onClick={() => setActiveDay(0)}
            className={`rounded-xl px-4 py-2.5 text-xs sm:text-sm font-black transition-all ${activeDay === 0
              ? 'bg-cyan-400 text-slate-950 shadow-md shadow-cyan-400/20'
              : 'bg-white/10 text-white/80 hover:bg-white/20'
              }`}
          >
            {t.allDays}
          </button>
          <button
            onClick={() => setActiveDay(1)}
            className={`rounded-xl px-4 py-2.5 text-xs sm:text-sm font-black transition-all ${activeDay === 1
              ? 'bg-cyan-400 text-slate-950 shadow-md shadow-cyan-400/20'
              : 'bg-white/10 text-white/80 hover:bg-white/20'
              }`}
          >
            {t.day1}
          </button>
          <button
            onClick={() => setActiveDay(2)}
            className={`rounded-xl px-4 py-2.5 text-xs sm:text-sm font-black transition-all ${activeDay === 2
              ? 'bg-cyan-400 text-slate-950 shadow-md shadow-cyan-400/20'
              : 'bg-white/10 text-white/80 hover:bg-white/20'
              }`}
          >
            {t.day2}
          </button>
          <button
            onClick={() => setActiveDay(3)}
            className={`rounded-xl px-4 py-2.5 text-xs sm:text-sm font-black transition-all ${activeDay === 3
              ? 'bg-cyan-400 text-slate-950 shadow-md shadow-cyan-400/20'
              : 'bg-white/10 text-white/80 hover:bg-white/20'
              }`}
          >
            {t.day3}
          </button>
        </div>
      </div >

      {/* Milestones List */}
      < div className="space-y-4" >
        {
          filteredMilestones.map((milestone: Milestone) => {
            const isDone = completedIds.includes(milestone.id);

            return (
              <div
                key={milestone.id}
                className={`rounded-[1.75rem] border transition-all p-5 sm:p-6 shadow-sm ${isDone
                  ? 'border-emerald-200 bg-emerald-50/40 opacity-90'
                  : 'border-slate-200/90 bg-white hover:border-blue-300'
                  }`}
              >
                <div className="flex flex-col sm:flex-row items-start justify-between gap-4">
                  <div className="flex items-start gap-4 flex-1">
                    {/* Interactive Completion Checkbox */}
                    <button
                      onClick={() => toggleMilestone(milestone.id)}
                      className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl transition-transform hover:scale-110 active:scale-95"
                      aria-label={isDone ? 'Mark as incomplete' : 'Mark as complete'}
                    >
                      {isDone ? (
                        <CheckCircle2 className="h-7 w-7 text-emerald-600 fill-emerald-100" />
                      ) : (
                        <Circle className="h-7 w-7 text-slate-300 hover:text-blue-500" />
                      )}
                    </button>

                    <div className="flex-1">
                      {/* Header tags: Day, Time, Category */}
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-lg bg-blue-100 px-2.5 py-0.5 text-xs font-black text-blue-800">
                          Day {milestone.day}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-500">
                          <Clock className="h-3 w-3" />
                          {milestone.time}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-700">
                          {getCategoryIcon(milestone.category)}
                          {t.categories[milestone.category]}
                        </span>
                      </div>

                      {/* Title */}
                      <h3
                        className={`mt-2 text-lg sm:text-xl font-black ${isDone ? 'text-slate-500 line-through' : 'text-slate-900'
                          }`}
                      >
                        {milestone.title}
                      </h3>

                      {/* Short Description */}
                      <p className="mt-1 text-xs sm:text-sm text-slate-600 font-medium">
                        {milestone.description}
                      </p>

                      {/* Actionable points */}
                      <ul className="mt-3 space-y-1.5 text-xs sm:text-sm text-slate-700 font-medium">
                        {milestone.points.map((pt: string | number | bigint | boolean | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | React.ReactPortal | Promise<string | number | bigint | boolean | React.ReactPortal | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | null | undefined> | null | undefined, idx: React.Key | null | undefined) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="text-blue-500 font-bold">•</span>
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Contextual Tip */}
                      {milestone.tip && (
                        <div className="mt-3 rounded-xl border border-amber-200 bg-amber-50/70 p-3 text-xs sm:text-sm font-semibold text-amber-950">
                          💡 {milestone.tip}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Optional Action Button */}
                  {milestone.actionLabel && milestone.actionType === 'practicalInfo' && onSwitchToPracticalInfo && (
                    <button
                      onClick={onSwitchToPracticalInfo}
                      className="inline-flex items-center gap-1.5 shrink-0 rounded-xl border border-blue-200 bg-blue-50 px-3.5 py-2 text-xs font-bold text-blue-700 hover:bg-blue-100 transition-colors self-end sm:self-start"
                    >
                      <Info className="h-3.5 w-3.5" />
                      <span>{milestone.actionLabel}</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })
        }
      </div >

      {/* Friendly farewell card */}
      < div className="rounded-[1.75rem] border border-blue-100 bg-gradient-to-r from-blue-50 via-indigo-50 to-slate-50 p-6 sm:p-8 text-center shadow-sm" >
        <h4 className="text-xl sm:text-2xl font-black text-slate-900">{t.thanksTitle}</h4>
        <p className="mt-1 text-sm sm:text-base font-semibold text-slate-600">
          {t.thanksSubtitle}
        </p>
      </div >
    </div >
  );
};
