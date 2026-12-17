# Kalkulator Sieciowy IPv4

Zaprojektował Paweł Kaprian.

Mały pomocnik do nauki **CCNA** – kalkulator podsieci IPv4 działający w przeglądarce, także jako aplikacja PWA na telefonie.

## Funkcje

- wpisanie adresu z maską (`10.10.10.0/29`) lub wybór maski z listy (`/0`–`/32`)
- adres sieci, maska, **wildcard** (ACL / OSPF), pierwszy i ostatni host, broadcast
- liczba wszystkich adresów i użytecznych hostów (z obsługą `/31` – RFC 3021 i `/32`)
- klasa adresu (A–E) oraz typ: prywatny (RFC 1918), loopback, link-local (APIPA), CGNAT, multicast, publiczny
- **zapis binarny** z kolorowym podziałem na bity sieci i hosta
- kopiowanie pojedynczych wartości oraz całego raportu
- osobna zakładka **Komendy Cisco** (do wklejenia w CLI Packet Tracera: `enable`, `configure terminal`, … `write memory`; konfigurowalna nazwa interfejsu; lista ustawień komputerów: maska, brama, adresy PC) z podglądem i kopiowaniem (przejście z kalkulatora i z podziału VLSM jednym przyciskiem): `ip address`, OSPF `network … area 0`, standardowa ACL i trasa statyczna (także zbiorczo dla podziału VLSM, z obiema stronami łączy /30)
- **Podział / VLSM:** podział sieci według liczby hostów (np. `LAN A: 100`) lub na N równych podsieci; wpis z łańcuchem routerów (`Łącze R1-R2-R3`) można rozbić na osobne łącza punkt-punkt `/30` (bez switcha) albo potraktować jako jeden wspólny segment (przez switch) – wybór przełącznikiem
- **Konwerter:** dziesiętnie ↔ binarnie ↔ hex ↔ liczba całkowita, `/CIDR` ↔ maska, sprawdzanie poprawności maski
- motyw jasny / ciemny (zapamiętywany, domyślnie wg systemu), interfejs po polsku, układ dopasowany do telefonu
- wszystkie obliczenia wykonują się lokalnie w przeglądarce

## Uruchomienie

Wystarczy otworzyć `index.html`. Aby działał service worker (PWA), plik musi być serwowany przez **HTTPS** lub `localhost`:

```bash
python3 -m http.server 8080
```

i wejść na `http://localhost:8080`.

## Instalacja jako aplikacja (PWA)

1. Opublikuj repozytorium np. na **GitHub Pages** (Settings → Pages → Deploy from branch).
2. Otwórz stronę na telefonie:
   - **Android / Chrome:** menu ⋮ → „Zainstaluj aplikację” / „Dodaj do ekranu głównego”,
   - **iPhone / Safari:** Udostępnij → „Dodaj do ekranu początkowego”.
3. Po pierwszym wczytaniu aplikacja działa offline.

Wszystkie zasoby (CSS, czcionki, ikony) są lokalne, więc po pierwszym wczytaniu aplikacja działa w pełni offline.

## Struktura

| Plik | Opis |
|---|---|
| `index.html` | aplikacja (HTML + JS) |
| `style.css` | zbudowany Tailwind CSS (generowany, commitowany) |
| `fonts/` | czcionki Inter i JetBrains Mono (woff2) |
| `src/input.css`, `tailwind.config.js`, `package.json` | źródła do budowy CSS |
| `manifest.webmanifest` | manifest PWA |
| `sw.js` | service worker (cache offline) |
| `icons/` | ikony aplikacji (192, 512, maskable, apple-touch) |

Po zmianie klas Tailwinda w `index.html` przebuduj CSS:

```bash
npm install
npm run build:css
```

Po zmianie plików zwiększ `VERSION` w `sw.js`, aby użytkownicy dostali świeżą wersję z cache.

## Przydatne w CCNA

- Rozmiar bloku = `2^(32 − prefiks)`, hosty = rozmiar − 2
- Wildcard = odwrócona maska (`255.255.255.248` → `0.0.0.7`)
- Prywatne: `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`
