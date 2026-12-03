# Tuzla Tour Guide

**Tuzla Tour Guide** je višejezična web i Android aplikacija za istraživanje Tuzle, Bosne i Hercegovine. Aplikacija objedinjuje gradski vodič, interaktivnu mapu, GPS navigaciju, igru istraživanja **Tuzla Quest**, QR skeniranje, audio sadržaje i praktične turističke informacije.

Aplikacija je izgrađena pomoću **Reacta 18, TypeScripta i Vitea 6**. Dostupna je kao **Progressive Web App (PWA)**, a Android verzija koristi **Capacitor 8**.

Podržani jezici su bosanski, engleski, njemački i turski.

---

## Glavne mogućnosti

### Interaktivna mapa i navigacija

- Interaktivna mapa Tuzle zasnovana na **MapLibre GL**.
- Online prikaz koristi vanjske kartografske servise i Geoapify stilove.
- Lokalna vektorska mapa koristi **PMTiles** arhivu i poseban offline stil.
- Prikaz lokacije korisnika putem GPS-a.
- Prikaz interesnih tačaka (POI), detalja lokacija i udaljenosti.
- Pješačko rutiranje koristi Geoapify servis i zato zahtijeva internet vezu.
- Dostupni su prikaz kompasa i navigacija prema odabranoj lokaciji.

### Tuzla Quest – igra istraživanja grada

Tuzla Quest vodi igrača kroz četiri faze i gradske lokacije. QR kodovi služe za potvrdu posjete, a napredak i nagrade povezani su sa Supabase backendom.

- Četiri faze potrage i sistem nagrada.
- QR skener zasnovan na `html5-qrcode`.
- GPS provjera lokacije kao dio procesa potvrde.
- Anonimna gostujuća sesija putem Supabase Autha; nije potreban klasični korisnički račun s e-mailom i lozinkom.
- Server-side potvrda završetka zadatka putem Supabase RPC funkcije.
- Igrački profil, XP bodovi i pregled napretka.
- Dodatni sadržaji za otključane lokacije, uključujući 3D prikaze i digitalne vaučere.
- Jednostavan brojač koraka koji procjenjuje hodanje na osnovu GPS kretanja. Rezultati se čuvaju lokalno na uređaju, a ne u Supabase bazi.
- Lokalni podsjetnik za blizinu nezavršene lokacije, ako su potrebne dozvole dostupne.

**Napomena:** QR skeniranje može se otvoriti na uređaju, ali potvrda nagrade, prijava gostujuće sesije i sinhronizacija napretka zahtijevaju internet i dostupnost Supabase servisa.

### Proslave i dodatni sadržaji

- Animirani prozori za završetak faza.
- Umjereni konfeti efekti putem `canvas-confetti`.
- Interaktivna kartica za grebanje i otkrivanje nagrade.
- 3D prikazi Stare česme i Povelje Kulina bana.
- Audio i video sadržaji vezani za pojedine lokacije.

3D prikazi koriste WebGL/Three.js. Neki od njih učitavaju biblioteku Three.js sa vanjskog CDN-a, pa njihov rad nije zagarantovan bez prethodnog učitavanja i dostupne mrežne kopije.

### Gradski vodič i praktične informacije

- Historija i kulturno naslijeđe Tuzle.
- Audio vodič i naracije za odabrane lokacije.
- Restorani, kafići i smještaj.
- Prijevoz, autobuske informacije i praktični turistički savjeti.
- Planer putovanja, bilješke i kalendar događaja.
- Pregled sadržaja na četiri jezika.

---

## Offline rad – šta je dostupno bez interneta

Aplikacija ima offline mehanizam, ali **nije svaki sadržaj automatski dostupan offline**. Važno je razlikovati lokalnu mapu, aplikacijski okvir i sadržaje koji se preuzimaju tek kada ih korisnik prvi put otvori.

| Dio aplikacije | Trenutno ponašanje |
| --- | --- |
| Aplikacijski okvir (HTML, JavaScript i CSS) | PWA servisni radnik unaprijed kešira izgrađeni aplikacijski okvir. |
| Lokalna vektorska mapa | PMTiles arhiva je približno 4 MB. Aplikacija pokušava da je sačuva u Cache Storage i OPFS memoriju dok je uređaj online. Offline prikaz mape zavisi od uspješno preuzete i sačuvane arhive. |
| Stil offline mape i osnovni podaci POI | Lokalni stilovi, sprite datoteke i odabrani podaci uključeni su u offline konfiguraciju. |
| Fotografije i galerije | Unaprijed se keširaju svih 8 ilustracija historije (BA/EN/DE/TR), 15 bosanskih City Guide stranica, bosanska Pannonica ilustracija i `QuestMap3.webp`. Engleske City Guide stranice, ostale jezičke Pannonica ilustracije i galerijske/POI fotografije keširaju se tek nakon prvog uspješnog učitavanja. |
| Audio MP3 sadržaji | Unaprijed se keširaju 4 historijske naracije (BA/EN/DE/TR) i POI naracije na bosanskom i engleskom. City Guide audio (BA/EN) i njemačke POI naracije keširaju se nakon prvog uspješnog puštanja. |

**Pokrivenost POI audio naracijama:** u `public/audio/pois` trenutno postoji 9 bosanskih, 7 engleskih i 7 njemačkih MP3 datoteka; turske POI MP3 datoteke nisu prisutne. Nedostaju lokalne naracije za Stara Česma i Bagi na bosanskom, a u engleskom i njemačkom nedostaju i Slapovi i Bingo City Centar. Ovo ne sprečava aplikaciju da prikaže tekstualni sadržaj POI lokacija.

| 3D sadržaji | HTML 3D prikazi i vanjska Three.js biblioteka nisu dio pouzdanog unaprijed keširanog offline paketa. |
| QR nagrade i igrački napredak | Potvrda zadataka i sinhronizacija zahtijevaju Supabase vezu. |
| Pješačko rutiranje i online 3D stil | Zahtijevaju internet i vanjske servise. |

Android aplikacija sadrži lokalne web resurse u instalacijskom paketu, ali funkcije koje zavise od vanjskih servisa i dalje zahtijevaju internet.

### Veličina lokalnih resursa u repozitoriju

Približna veličina datoteka u trenutnoj grani:

- Slike u `public/assets`: **19,7 MB**.
- Audio datoteke u `public/audio`: **13,5 MB** (29 MP3 datoteka).
- Mape u `public/maps`: **7,4 MB**, uključujući PMTiles arhivu i GeoJSON podatke.

Ove brojke predstavljaju resurse u repozitoriju, a ne veličinu instalacije ili početnog preuzimanja. Odabrani sadržaji iz PWA `globPatterns` obuhvataju približno **16,25 MB** slika i audio datoteka; dodatni `includeAssets` resursi iznose približno **1,36 MB**. Ukupno je to oko **17,6 MB** unaprijed odabranih statičkih resursa, prije izgrađenog HTML/JavaScript/CSS aplikacijskog okvira. Engleske City Guide slike, City Guide audio, njemački POI audio i ostale galerije ostaju lazy-loaded i keširaju se nakon prvog uspješnog učitavanja/puštanja.

Mape, Quest ekran, QR skener i sekundarni ekrani učitavaju se kao odvojeni JavaScript chunkovi tek kada korisnik otvori odgovarajuću funkciju. To smanjuje količinu JavaScripta potrebnu za početni ekran; ukupna veličina svih funkcija aplikacije se time ne smanjuje, već se njihov kod preuzima po potrebi.

---

## Tehnologije

| Oblast | Tehnologije |
| --- | --- |
| Korisnički interfejs | React 18, TypeScript |
| Izgradnja aplikacije | Vite 6 |
| Stilovi i animacije | Tailwind CSS 4, Framer Motion |
| Ikone i efekti | Lucide React, canvas-confetti |
| Mape | MapLibre GL, PMTiles, GeoJSON |
| Rutiranje i kartografski servisi | Geoapify |
| Backend i autentifikacija | Supabase Auth, PostgreSQL i RPC |
| Mobilna aplikacija | Capacitor 8, Android |
| QR skener | html5-qrcode |
| Offline/PWA | vite-plugin-pwa i Workbox |
| Analitika | Vercel Analytics i Speed Insights (komponente se prikazuju nakon saglasnosti za analitiku) |

---

## Struktura projekta

```text
TuzlaTourApp/
├── App.tsx                    # Glavni okvir, rute i logika završetka potrage
├── index.html                 # HTML ulazna tačka i metapodaci
├── index.css                  # Globalni stilovi
├── constants.tsx              # Statički podaci i lokacije
├── constants/                 # POI podaci, faze i predlošci obavijesti
├── components/                # Ekrani, mape, modali i UI komponente
├── contexts/                  # Globalni i audio konteksti
├── hooks/                     # GPS, kompas, offline i runtime logika
├── lib/                       # Supabase klijent, sesije i tipovi baze
├── utils/                     # Geo, QR, PMTiles i offline pomoćne funkcije
├── public/
│   ├── assets/                # Fotografije, ilustracije i 3D HTML sadržaji
│   ├── audio/                 # Audio naracije
│   └── maps/                  # PMTiles arhiva, stilovi i GeoJSON
├── src/maps/                  # Izvorni stilovi lokalne mape
├── android/                   # Capacitor Android projekat
├── docs/                      # Dokumentacija
├── scripts/                   # Pomoćne razvojne skripte
├── package.json               # Zavisnosti i npm komande
├── capacitor.config.ts        # Capacitor konfiguracija
└── vite.config.ts             # Vite i PWA/Workbox konfiguracija
```

---

## Pokretanje projekta

### Preduslovi

- Node.js **24.12.0** ili noviji.
- npm.
- Git.

### Instalacija

```bash
git clone https://github.com/aisotuzla/TuzlaTourApp.git
cd TuzlaTourApp
npm ci
```

### Varijable okruženja

Kreirati lokalnu datoteku `.env.local` i postaviti najmanje:

```env
VITE_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=YOUR_SUPABASE_PUBLISHABLE_KEY
```

Za Geoapify servise mogu se postaviti odgovarajući ključevi:

```env
VITE_GEOAPIFY_GEOCODING_API=YOUR_KEY
VITE_GEOAPIFY_MAP_TILES_API=YOUR_KEY
VITE_GEOAPIFY_ROUTING_API=YOUR_KEY
VITE_GEOAPIFY_STATIC_API=YOUR_KEY
```

Ključevi koji počinju sa `VITE_` ulaze u klijentsku aplikaciju i ne smiju se tretirati kao tajni serverski ključevi. Ograničiti ih pravilima servisa i domenama gdje je to moguće.

### Razvoj i izgradnja

```bash
npm run dev
npm run build
npm run preview
```

### Android

```bash
npm run sync:android
npx cap open android
```

Komanda `sync:android` prvo izvršava produkcijsku Vite izgradnju, a zatim sinhronizuje web resurse i Capacitor dodatke u Android projekat.

---

## Poznata tehnička ograničenja i napomene

- Offline dostupnost mape zavisi od toga da li je PMTiles arhiva ranije uspješno preuzeta i sačuvana na uređaju.
- PWA unaprijed kešira odabrane historijske i bosanske/engleske POI audio sadržaje, bosanske City Guide stranice, historijske ilustracije, bosansku Pannonica ilustraciju i QuestMap3. Engleske City Guide slike, City Guide audio, njemačke POI naracije i galerije keširaju se nakon prvog korištenja.
- Quest potvrda, Supabase profil i online rutiranje zahtijevaju internet.
- Firebase Analytics, Firebase Cloud Messaging i Capacitor Push Notifications uklonjeni su iz Android konfiguracije i npm zavisnosti. Aplikacija zadržava samo lokalne obavijesti za blizinu lokacija, koje korisnik može samostalno uključiti; sistem udaljenih push obavijesti nije dio trenutne verzije.
- PWA i Android verziju treba provjeravati na stvarnim mobilnim uređajima, posebno offline pokretanje, GPS, kameru, QR skeniranje, memoriju i ponašanje pri promjeni mreže.

U repozitoriju trenutno nema konfigurisanog GitHub Actions workflowa za automatsku izgradnju i testiranje. Prije isporuke treba pokrenuti `npm run build` i obaviti ručno testiranje na Android uređaju.

---

## Dokumentacija

- [Uputstvo za igru Tuzla Quest](QUEST_GAME_MANUAL.md)
- [Korisničko uputstvo i vodič kroz Quest](docs/USER_MANUAL_AND_QUEST_GUIDE.md)
- [Privatnost po dizajnu i zaštita ličnih podataka u BiH](docs/PRIVATNOST_PO_DIZAJNU_I_ZZLP_BIH.md)
- [Politika privatnosti](PRIVACY_POLICY.md)
- [Politika kolačića](COOKIE_POLICY.md)

---

## Kontakt

Projekat: **AISO Tuzla**  
Lokacija: Tuzla, Bosna i Hercegovina  
E-mail: [aisotuzla@proton.me](mailto:aisotuzla@proton.me)
