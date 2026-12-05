# panwokularach-www

Strona panwokularach.pl Sebastiana Śniecińskiego (niezależny konsultant e-commerce). Strona statyczna w Astro, zarządzana przez Claude. Każdy push do `main` buduje stronę i wysyła ją przez FTP na hosting cyber_Folks.

## Zasady pisania (obowiązkowe)

- Tylko po polsku, w pierwszej osobie liczby pojedynczej („pomagam”, nie „pomagamy”).
- Sposób pracy: Sebastian prowadzi projekty osobiście i wykonuje około 80% pracy; do zadań wymagających wąskiej specjalizacji (SEO, kampanie reklamowe) zaprasza sprawdzonych specjalistów. Nie pisać „pracuję sam”.
- Zwracamy się do jednej osoby („masz”, „Twoja firma”), nigdy do wielu („macie”, „Wasza”). Forma neutralna płciowo: bez form typu „zrobiłeś”, „gotowy”, „sam”; zamiast tego „samodzielnie”, „czym się zajmujesz?”, „masz pewność”.
- Newsletter wychodzi raz na dwa tygodnie.
- Logo: tylko wariant z nagłówka (komponent `src/components/Logo.astro`). Na ciemnym tle ten sam układ w wersji białej, kropka zostaje czerwona (`<Logo onDark />`), bez plakietki.
- Prosty język dla mniej wprawnego odbiorcy, bez żargonu (zamiast „software house” piszemy „firma programistyczna”, zamiast „integracja z ERP” piszemy o programach, które mają się ze sobą łączyć).
- Nie używać pauz ani półpauz jako znaków interpunkcyjnych. Zamiast myślnika: przecinek, dwukropek, nawias albo nowe zdanie. Półpauza tylko w zakresach (2–3 tygodnie, 5–50 tys.).
- Nie wymyślać liczb ani faktów. Każda liczba musi mieć źródło albo pochodzić od Sebastiana.
- Nazwa klienta: „Lancerto” (nie „Lancero”).
- Ceny zawsze netto.

## Struktura

- `src/layouts/Base.astro`: szablon strony (fonty, meta, nagłówek, stopka).
- `src/components/Header.astro`, `Footer.astro`: menu i stopka. Menu: Współpraca (rozwija się: Oferta, Sklepy internetowe, Producenci i dystrybutorzy, Tajemniczy klient z drugą listą: w sklepie internetowym i w dziale handlowym, Szkolenia z drugą listą: szkolenie w sklepie internetowym i w dziale handlowym, Cennik), Tajemniczy klient (rozwija się: strona główna tematu, dwa badania, dwa szkolenia), Jak pracuję, Realizacje (rozwija się: wszystkie realizacje i opisane case study: Xpartner, Feelgood, EURO-tools; nowe case study dopisz w `caseMenu` w Header.astro), O mnie, Blog, Media, Newsletter, Kontakt. Linki w stopce (usługi, poradniki, podstrony, social media) edytuje się w `src/data/stopka.json`.
- `src/styles/global.css`: wspólne style (klasy `.w`, `.sec`, `.num`, `.a`, `.m`, `.row`).
- `src/pages/index.astro`: strona główna.
- `src/pages/<zakładka>/index.astro`: oferta, tajemniczy-klient, jak-pracuje, realizacje, cennik, o-mnie, blog, media, newsletter, kontakt, polityka-prywatnosci-panwokularach. Wszystkie przyciski „Umów rozmowę” prowadzą do /kontakt/.
- Blog: wpisy w `src/content/blog/<adres>.md` (Markdown z nagłówkiem: tytuł, opis, data, kategorie, segment, okładka). Szablon wpisu: `src/pages/[slug].astro`, adres wpisu to `/<adres>/`, tak jak w starym WordPressie. Nowy wpis = nowy plik .md. Obrazki wpisów: `public/img/blog/wp/`.
- `src/content/strony/`: teksty prostych stron (polityka prywatności).
- `src/data/przekierowania.json`: stare adresy podstron WordPressa i ich nowe odpowiedniki (do przekierowań 301 przy starcie).
- `.github/workflows/pobierz-wordpress.yml`: ponowne pobranie wpisów ze starego bloga (gałąź `wp-import`), np. tuż przed startem, jeśli doszły nowe wpisy.
- `src/components/Filters.astro`: filtry na Blogu, w Realizacjach i Mediach oraz wybór roli i zapis w newsletterze.
- `src/pages/uslugi/[slug].astro` + `src/data/uslugi.json`: podstrony usług. Żeby zmienić cenę albo zakres usługi, edytuj tylko `uslugi.json`. Usługi 1.6, 1.7, 2.5, 2.6 to tajemniczy klient i szkolenia z obsługi klienta (pole `formats`: trzy formy szkolenia: wideo, online, w firmie klienta). Ich ceny to propozycja Claude do zatwierdzenia przez Sebastiana. Szkolenie wideo i online mają stałą cenę i zakres; szkolenie w firmie klienta jest wyceniane indywidualnie, bo jego program wynika z diagnozy.
- `public/img/`: zdjęcia (WebP), `public/img/blog/`: okładki wpisów.

## Paleta i typografia

Tło #F3EFE6, tekst #111, czerwony #FF3B1F (tekst na jasnym tle #c42a12), niebieski #1238F0, żółty #F2EE3B. Fonty: Anton (nagłówki), Archivo (tekst), IBM Plex Mono (etykiety), Poppins 700 (tylko logo). Fonty są lokalne (@fontsource), bez Google Fonts.

## Praca

- Duże nagłówki (h1, h2, Anton): interlinia co najmniej 1.2, żeby polskie znaki (Ą, Ę, Ł, Ż, Ś, Ó) nie nachodziły na siebie.

- Przed pushem: `npm run build` musi przejść bez błędów.
- Wersja robocza: każda strona ma meta `noindex, nofollow`, `robots.txt` blokuje wszystkie roboty, a mapa strony nie powstaje. Tak zostaje, dopóki zmienna repozytorium `PUBLIC_NOINDEX` nie jest ustawiona na `false` (dopiero przy starcie na panwokularach.pl).
- Wysyłka nigdy nie nadpisuje `.htaccess` ani `.htpasswd` na serwerze (tam jest ochrona hasłem podglądu).
- Nigdy nie zapisywać haseł ani danych FTP w repozytorium. Dane FTP są w sekretach GitHub.
