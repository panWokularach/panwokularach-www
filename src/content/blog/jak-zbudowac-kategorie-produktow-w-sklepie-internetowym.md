---
title: "Drzewo kategorii w sklepie internetowym – jak zbudować kategorie produktów?"
description: "Drzewo kategorii w sklepie internetowym to hierarchiczna struktura, która dzieli asortyment na kategorie, podkategorie i produkty. Decyduje o tym, jak klient…"
date: 2026-08-12
updated: 2026-09-10
categories: ["Sklepy internetowe (B2C i D2C)"]
tags: ["e-commerce", "internety", "marketing"]
segment: sklep
readingMinutes: 14
cover: "/img/blog/wp/2023/07/Jak-zorganizowac-produkty-w-sklepie-internetowym_panWokularach.webp"
coverAlt: "Organizacja produktów w sklepie internetowym"
wpId: 14005
---

**Autor:** Sebastian Śnieciński | panwokularach.pl | **Czas czytania:** ok. 14 min

Drzewo kategorii w sklepie internetowym to hierarchiczna struktura, która dzieli asortyment na kategorie, podkategorie i produkty. Decyduje o tym, jak klient porusza się po sklepie, co widzi w menu i jak wyszukiwarka rozumie ofertę. Żeby zbudować je dobrze, musisz rozdzielić trzy warstwy, które w praktyce niemal wszyscy mieszają: taksonomię (podział katalogu i adresy URL), nawigację (to, co klient widzi w menu) i atrybuty (to, czym filtruje). W tym artykule pokażę, jak zaprojektować strukturę kategorii tak, żeby działała dla użytkownika, dla wyszukiwarki i dla zespołu, który ją utrzymuje.

## Czego dowiesz się z lektury?

- Drzewo kategorii składa się z trzech osobnych warstw – taksonomii, nawigacji i filtrów – i pomylenie ich to najczęstsza przyczyna bałaganu w sklepie. Dowiesz się, jak je rozdzielić i kiedy filtr powinien stać się osobną kategorią z własnym adresem.
- Reguła trzech kliknięć, powtarzana w każdym poradniku, nie ma potwierdzenia w badaniach użyteczności. Joshua Porter przetestował ją na ponad 600 zadaniach i nie znalazł związku między liczbą kliknięć a rezygnacją użytkowników. Pokażę, czym ją zastąpić.
- Drzewo można przetestować zanim programista napisze choćby linijkę kodu. Card sorting i tree testing dają mierzalny odsetek zadań ukończonych poprawnie – i mówią wprost, która gałąź drzewa wymaga przebudowy.
- Klient hurtowy nie przegląda kategorii tak jak klient detaliczny. Szuka po indeksie, numerze katalogowym albo parametrze, a jego system zakupowy pracuje na klasyfikacji typu ETIM (elektrotechnika, instalacje) czy ECLASS (przemysł, ponad 48 tysięcy klas produktów). Dowiesz się, jak jeden katalog obsłuży B2B i B2C jednocześnie.
- Na koniec – pięć pytań z odpowiedziami o głębokości drzewa, duplikatach kategorii i tworzeniu kategorii wyłącznie pod frazy z wyszukiwarki.

**Przeczytaj również:**

- **[Jaka powinna być strona główna w serwisie e-commerce?](/jak-nazwac-swoj-sklep-internetowy/)**
- **[Chcesz zacząć sprzedawać online do B2B i nie wiesz od czego zacząć? Sklep internetowy dla B2B krok po kroku](/chcesz-zaczac-sprzedawac-online-do-b2b-i-nie-wiesz-od-czego-zaczac-sklep-internetowy-dla-b2b-krok-po-kroku/)**
- **[Sklep internetowy producenta dla klienta końcowego – kiedy to świetny pomysł, a kiedy strzał w kolano?](/sklep-internetowy-producenta-dla-klienta-koncowego-kiedy-to-swietny-pomysl-a-kiedy-strzal-w-kolano/)**
- **[Najczęstsze błędy przy wdrożeniach B2B e-commerce](/najczestsze-bledy-przy-wdrozeniach-b2b-e-commerce-czyli-lista-tego-czego-nie-robic-zeby-nie-bylo-lipy/)**
- **[Jak wystartować ze sklepem internetowym, żeby nie stracić nerwów i kasy?](/jakie-bledy-najczesciej-popelniaja-ludzie-rozpoczynajacy-biznes-online/)**

## Taksonomia, nawigacja i filtry – trzy warstwy, których nie wolno mieszać

Większość poradników o drzewie kategorii w sklepie internetowym traktuje je jako jedną rzecz. W praktyce to trzy osobne warstwy, które współpracują, ale rządzą się innymi zasadami.

Taksonomia to podział katalogu produktów na grupy i podkategorie – hierarchia, która decyduje o adresach URL poszczególnych kategorii i o tym, jak wyszukiwarka rozumie strukturę sklepu. Każda kategoria ma tu jeden kanoniczny adres i jedno miejsce w hierarchii.

Nawigacja to to, co użytkownik widzi w menu, w okruszkach (breadcrumbs) i w linkach na stronach kategorii. Menu nie musi być lustrzanym odbiciem taksonomii. Możesz pokazać tę samą kategorię w kilku miejscach nawigacji – na przykład „Buty do biegania” mogą pojawić się zarówno pod „Sport”, jak i pod „Buty” – a adresy URL prowadzą do jednej lokalizacji.

Atrybuty i filtry pozwalają użytkownikowi zawęzić listę produktów bez schodzenia głębiej w drzewo. Kolor, rozmiar, marka, przedział cenowy, parametr techniczny – to wszystko nadaje się na filtr, nie na osobną kategorię.

Rozróżnienie jest istotne, bo z niego wynika odpowiedź na dwa pytania, które w audytach pojawiają się najczęściej. Kiedy filtr powinien stać się kategorią? Wtedy, gdy ma własny popyt w wyszukiwarce (ludzie wpisują tę frazę w Google) i własną intencję – wtedy tworzy się dla niego osobną podstronę z unikalnym adresem, opisem kategorii i własnymi danymi. Jeśli tego popytu nie ma, filtr zostaje parametrem w adresie URL, a tę podstronę oznaczasz tak, żeby wyszukiwarka jej nie indeksowała.

Dokumentacja Google Search Central poświęca temu osobny artykuł – o nawigacji fasetowej (faceted navigation) i o tym, jak unikać sytuacji, w której tysiące adresów z filtrami pochłaniają budżet crawlowania i duplikują treść. Google wskazuje nawigację fasetową jako najczęstszą przyczynę problemów z nadmiernym crawlowaniem zgłaszanych przez właścicieli stron.

## Jak zaprojektować strukturę kategorii krok po kroku?

Zanim otworzysz panel sklepu i zaczniesz klikać „dodaj kategorię”, potrzebujesz trzech rzeczy: analizy asortymentu, danych o tym, jak klienci szukają produktów, i walidacji, że Twój pomysł na podział faktycznie działa.

### Zacznij od asortymentu, nie od menu

Rozłóż cały katalog na stole – dosłownie lub w arkuszu. Wypisz cechy, które łączą i dzielą produkty: rodzaj, przeznaczenie, materiał, odbiorca, parametry techniczne. Na tym etapie szukasz naturalnych grup, nie nazw kategorii. Grupa produktów to jeszcze nie kategoria – staje się nią dopiero wtedy, gdy jest na tyle duża, że użytkownik potrzebuje osobnego miejsca, żeby ją przeglądać.

### Sprawdź, jak klienci szukają produktów

Badanie słów kluczowych pokaże Ci, jakim językiem klienci opisują to, czego szukają. Narzędzia takie jak Google Keyword Planner czy Senuto podpowiedzą, ile osób miesięcznie wpisuje daną frazę i jak duża jest konkurencja. Ale nie poprzestawaj na tym. Jeśli masz działający sklep, przejrzyj logi wyszukiwarki wewnętrznej – to tam znajdziesz frazy, których żadne zewnętrzne narzędzie nie pokaże. Częste wyszukiwania, które nie zwracają wyników, wprost wskazują luki w strukturze kategorii.

Sprawdź też, jakie podpowiedzi pojawiają się w Google przy wpisywaniu fraz związanych z Twoim asortymentem, i przeanalizuj pytania, które klienci kierują do działu obsługi. Jeśli regularnie ktoś pyta „gdzie znajdę X?”, oznacza to, że X jest źle umiejscowiony albo nie ma swojej kategorii.

### Wybierz jedno dominujące kryterium podziału na każdym poziomie

Problem zaczyna się wtedy, gdy na jednym poziomie menu mieszają się różne logiki. Obok siebie lądują „Buty damskie” (odbiorca), „Nike” (marka), „Na zimę” (sezon) i „Akcesoria” (rodzaj produktu). Użytkownik nie wie, według jakiej zasady zbudowano ten poziom, i traci orientację. Na każdym poziomie drzewa trzymaj się jednego kryterium – najczęściej rodzaju produktu na poziomie pierwszym, przeznaczenia lub odbiorcy na drugim.

### Przetestuj strukturę przed wdrożeniem

Tu dochodzimy do miejsca, w którym większość projektów idzie na skróty. Drzewo kategorii powinno przejść test z użytkownikami zanim trafi do programisty.

Dwa narzędzia, które w architekturze informacji mają ugruntowaną pozycję, to card sorting i tree testing. Card sorting (sortowanie kart) polega na tym, że dajesz uczestnikom badania karty z nazwami produktów i prosisz o pogrupowanie ich w kategorie. Otwarty card sorting pokazuje, jak klienci naturalnie myślą o podziale. Zamknięty – z gotowymi nazwami kategorii – sprawdza, czy Twój podział jest dla nich zrozumiały.

Tree testing (testowanie drzewa) idzie krok dalej. Uczestnik dostaje zadanie – „znajdź laptopa gamingowego” – i samą strukturę kategorii, bez grafiki, filtrów i wyszukiwarki. Mierzy się dwa wskaźniki: jaki odsetek osób dotarł do właściwego miejsca (task success) i jaki odsetek zrobił to bez cofania się (directness). Niski wynik bezpośredniości ścieżek mówi wprost, że dana gałąź drzewa wymaga przebudowy.

Nielsen Norman Group opisuje oba narzędzia jako komplementarne metody badawcze do projektowania architektury informacji. Card sorting generuje pomysły na strukturę, tree testing je weryfikuje. Stosowanie jednego bez drugiego to połowa pracy.

## Jak nazywać kategorie, żeby trafiały w język klienta i w słowa kluczowe?

Nazwa kategorii musi spełnić dwa warunki jednocześnie: być zrozumiała dla użytkownika i odpowiadać na frazę, którą ten użytkownik wpisuje w wyszukiwarkę. Nie zawsze da się to pogodzić w jednym słowie, ale da się w jednym nagłówku.

Zacznij od danych. Porównaj, jak Twój zespół nazywa grupy produktów, z tym, jak nazywają je klienci. Firma może mówić „złączki gwintowane”, a klient wpisuje „łącznik do rury”. Google Keyword Planner pokaże, która wersja ma większy wolumen wyszukiwań. Jeśli masz wątpliwości, **[jak nazwać poszczególne elementy sklepu, żeby trafiły w język odbiorcy](/jak-nazwac-swoj-sklep-internetowy/)** – zaczynaj od perspektywy kupującego.

Unikaj nazw, które mają sens tylko wewnątrz firmy. „Produkty specjalne”, „Linia Premium”, „Seria 200” – dla pracownika oczywiste, dla osoby z zewnątrz puste. Nazwa kategorii powinna od razu mówić, co w niej znajdziesz, bez potrzeby klikania.

## Czym różni się drzewo kategorii w sklepie B2B od drzewa w B2C?

W sklepie konsumenckim użytkownik przegląda. Klika w „Elektronika”, potem „Laptopy”, potem filtruje po cenie i rozmiarze ekranu. Drzewo prowadzi go od ogółu do szczegółu i to sprawdza się świetnie – dopóki asortyment jest tego rodzaju, że przeglądanie ma sens.

W B2B klient przychodzi z własnym drzewem. Zaopatrzeniowiec w firmie produkcyjnej szuka po indeksie katalogowym producenta, po numerze referencyjnym albo po parametrze technicznym. Nie przegląda. Wie, czego potrzebuje, i chce to znaleźć w kilkanaście sekund. Jego system zakupowy – SAP Ariba, Coupa, Oracle Procurement Cloud – pracuje na klasyfikacji, w której każdy produkt ma swój kod.

Dlatego w serwisach B2B drzewo kategorii musi dać się zmapować na standardy klasyfikacyjne, z którymi przychodzą klienci. W elektrotechnice i instalacjach dominuje standard ETIM (Electro-Technical Information Model) – międzynarodowy model klasyfikacji produktów technicznych, utrzymywany przez organizację ETIM International i wdrożony w ponad dwudziestu krajach. Poza elektrotechniką obejmuje też HVAC, instalacje sanitarne i materiały budowlane. Każda klasa produktu ma przypisany zestaw cech technicznych i dopuszczalnych wartości.

W innych branżach B2B funkcjonują ECLASS – globalny standard z czterema poziomami klasyfikacji, ponad 48 tysiącami klas produktów i zgodnością z normami ISO – oraz UNSPSC, używany przede wszystkim w zamówieniach publicznych i w systemach procurement. GS1 GPC obsługuje z kolei towary konsumenckie, handel detaliczny i ochronę zdrowia.

Nie musisz wdrażać wszystkich tych standardów. Musisz wiedzieć, jakiego standardu używają Twoi najwięksi klienci, i zadbać o to, żeby Twój katalog dał się na niego zmapować.

Przy wdrożeniu platformy **[Xpartner.pl dla hurtowni opon LATEX OPONY](/xpartner-pl/)** problem wyglądał właśnie tak. Produkt – opona, felga, łańcuch – jest skomplikowany i wymaga fachowej wiedzy o parametrach. Zamówienia telefoniczne generowały błędy, bo konsultanci nie zawsze poprawnie zapisywali parametry. Zamiast zmuszać klienta do przeglądania rozbudowanego drzewa, postawiliśmy na konfiguratory doboru do modelu auta – w trzy minuty, trzema kliknięciami. Rejestrem produktów zarządzano z jednego ERP, a feedy produktowe obsługiwały zewnętrzne sklepy i portale.

Gdy producent sprzedaje jednocześnie do B2B i B2C, jeden katalog może mieć dwa widoki drzewa. Taksonomia zostaje wspólna, ale nawigacja się różni – klient detaliczny przegląda kategorie wizualnie, zaopatrzeniowiec filtruje po parametrach. To jedno z miejsc, w których **[strategia i wybór technologii dla e-commerce](/uslugi/projekt-funkcjonalny-i-wybor-wykonawcy/)** decyduje o tym, czy drzewo przetrwa rozwój oferty, czy trzeba je będzie przebudowywać za rok.

## Jak sprawdzić, czy obecne drzewo kategorii działa?

Zanim zaczniesz przebudowywać strukturę, sprawdź, czy obecna faktycznie nie działa – i w których miejscach. Intuicja zespołu to za mało. Potrzebujesz danych.

Zacznij od wyszukiwarki wewnętrznej sklepu. Jeśli duży procent użytkowników korzysta z wyszukiwarki zamiast z menu, to często sygnał, że nawigacja nie prowadzi ich tam, gdzie chcą dotrzeć. Frazy, które wpisują – a które nie zwracają wyników – to gotowa lista braków w drzewie.

Drugie źródło to Google Search Console. Sprawdź, na jakie zapytania wyświetlają się Twoje strony kategorii i jak wyglądają wyświetlenia, kliknięcia i średnia pozycja. Kategoria, która ma wyświetlenia, ale niski CTR, może mieć problem z nazwą – tytuł w wynikach wyszukiwania nie odpowiada na intencję użytkownika.

Trzecie – okruszki nawigacyjne (breadcrumbs). Jeśli ścieżka okruszkowa na karcie produktu wygląda nieintuicyjnie albo prowadzi przez kategorie, w których użytkownik nigdy się nie znajdzie – to sam produkt jest źle umiejscowiony w drzewie.

Jeśli po analizie widzisz, że kategorie przez lata rosły „na doczepkę”, że menu stało się nieczytelne, a klienci szukają wyszukiwarką, bo nawigacja przestała działać – to dobry moment na **[audyt sklepu internetowego B2C i B2B](/uslugi/audyt-sklepu-internetowego/)**, który obejmuje właśnie architekturę kategorii, strukturę adresów URL, linkowanie wewnętrzne, filtry i wyszukiwarkę. Raport z takiego audytu daje priorytety i szacowany wpływ na biznes, zamiast listy wszystkiego, co można poprawić.

## Jak drzewo kategorii wspiera SEO sklepu internetowego?

Zaprojektowane drzewo kategorii przekłada się na widoczność w wynikach wyszukiwania na kilku poziomach jednocześnie.

Każda kategoria z opisem, unikalnym adresem URL i odpowiednią nazwą to osobna podstrona, która może rankować na frazę związaną z grupą produktów. Karta produktu rankuje na nazwę konkretnego modelu, a strona kategorii zbiera ruch na frazy ogólniejsze – „buty do biegania”, „laptopy gamingowe”, „osprzęt elektryczny”. Bez dobrze zbudowanego drzewa te strony nie istnieją.

Adresy URL powinny odzwierciedlać strukturę drzewa i być czytelne zarówno dla człowieka, jak i dla wyszukiwarki. Adres typu /obuwie/buty-do-biegania/ mówi więcej niż /kategoria/327/. Spójne adresy ułatwiają też linkowanie wewnętrzne – z poziomu kategorii nadrzędnej do podkategorii, z opisu produktu do kategorii, z wpisu blogowego do strony kategorii.

Breadcrumbs (okruszki nawigacyjne) pełnią podwójną rolę. Dla użytkownika to orientacja – w każdej chwili widzi, gdzie jest w strukturze sklepu, i może cofnąć się do dowolnego poziomu. Dla wyszukiwarki to dodatkowe sygnały o hierarchii stron i kontekście, w jakim znajduje się dany produkt. Google wyświetla okruszki w wynikach wyszukiwania, co poprawia widoczność i klikalność.

Opis kategorii – nawet krótki, dwa-trzy zdania – daje wyszukiwarce kontekst. To osobny temat na osobny artykuł, ale w skrócie: kategoria bez opisu to podstrona, której jedyną treścią jest lista produktów. A lista produktów zmienia się z każdą aktualizacją asortymentu, co utrudnia wyszukiwarce zrozumienie, o czym ta strona jest.

## Reguła trzech kliknięć – mit, który przeszkadza w projektowaniu

Powtarzana od lat reguła trzech kliknięć mówi, że użytkownik powinien dotrzeć do każdej informacji w maksymalnie trzech kliknięciach. Brzmi rozsądnie. Problem w tym, że nie ma żadnego badania, które by ją potwierdzało.

Joshua Porter z User Interface Engineering przetestował tę regułę w 2003 roku. Wynik był jednoznaczny: odsetek rezygnacji nie rósł po trzecim kliknięciu, a satysfakcja użytkowników nie spadała wraz z liczbą kliknięć. Nikt nie odchodził od ekranu dlatego, że musiał kliknąć czwarty raz.

Nielsen Norman Group podsumowała ten temat w artykule „The 3-Click Rule for Navigation Is False”, pisząc wprost, że liczenie kliknięć samo w sobie nie jest miarodajną miarą użyteczności. Liczba kliknięć zależy od złożoności zadania, nie każde kliknięcie kosztuje tyle samo wysiłku (rozwinięcie akordeonu to nie to samo co załadowanie nowej strony), a dogmatyczne ograniczanie głębokości prowadzi do szerokich, płaskich menu, które wymagają od użytkownika przeskanowania dziesiątek opcji na jednym ekranie.

Co zamiast reguły trzech kliknięć? Mierz wysiłek poznawczy, nie kliknięcia. Każdy krok w nawigacji powinien być czytelny – użytkownik ma od razu wiedzieć, gdzie kliknąć, zamiast zastanawiać się, co kryje się pod daną nazwą. Cztery proste, dobrze oznaczone kliknięcia przeniosą go szybciej niż dwa, które wymagają czytania strony pełnej odnośników.

## Od czego zacząć, jeśli przebudowujesz albo stawiasz sklep od zera?

Jeśli dopiero budujesz sklep, zacznij od płytkiego drzewa – kilka szerokich kategorii głównych, podkategorie tylko tam, gdzie liczba produktów faktycznie tego wymaga. Reszta asortymentu niech żyje w filtrach. **[Podejście MVP – minimalna działająca wersja, którą rozbudowujesz z asortymentem](/dlaczeo-mvp-to-najlepszy-start-dla-twojego-serwisu-b2b-ecommerce/)** – sprawdza się tu doskonale. Strukturę drzewa zawsze łatwiej pogłębić niż spłaszczyć.

Jeśli przebudowujesz istniejący sklep, w którym kategorie rosły latami bez planu – zacznij od danych, nie od nowego arkusza z drzewem. Przeanalizuj logi wyszukiwarki wewnętrznej, raporty z Google Search Console i statystyki ruchu na poszczególnych kategoriach. Dopiero potem projektuj nową strukturę i waliduj ją tree testingiem z użytkownikami.

Pamiętaj, że budując drzewo kategorii, decydujesz jednocześnie o adresach URL. Zmiana struktury w działającym sklepie oznacza przekierowania 301, ryzyko utraty pozycji w wyszukiwarce i konieczność aktualizacji linków wewnętrznych. Dlatego lepiej zaprojektować dobrze raz niż poprawiać co kwartał.

Niezależnie od tego, czy sprzedajesz na **[Allegro, czy we własnym sklepie internetowym](/allegro-czy-wlasny-sklep-internetowy-jak-zaczac-sprzedawac-swoje-produkty-przez-internet/)** – w marketplace drzewo kategorii jest Ci narzucone. We własnym sklepie projektujesz je sam, co daje wolność, ale i odpowiedzialność.

Jeśli masz makietę sklepu z drzewem kategorii do zatwierdzenia i nie wiesz, po czym poznać, czy jest dobre, jeśli Twój obecny sklep ma kategorie, które przez lata dorastały na doczepkę, albo jeśli planujesz **[wdrożenie serwisu B2B i sklepu internetowego](/uslugi/prowadzenie-wdrozenia/)** od zera – zapisz się na **[bezpłatną konsultację](/kontakt/)**. W 30 minut przejrzymy, gdzie jesteś i co wymaga uwagi w pierwszej kolejności.

## FAQ – najczęstsze pytania o drzewo kategorii

### Co to jest drzewo kategorii w sklepie internetowym?

Drzewo kategorii to hierarchiczna struktura, która organizuje cały asortyment sklepu internetowego w kategorie, podkategorie i produkty. Działa jak mapa sklepu – prowadzi użytkownika od szerokich grup produktów do coraz węższych, aż do konkretnego produktu. Jednocześnie tworzy adresy URL poszczególnych kategorii, buduje nawigację w menu i daje wyszukiwarce sygnały o tym, jak zorganizowana jest oferta.

### Ile poziomów kategorii powinien mieć sklep internetowy?

Nie ma jednej właściwej liczby – to zależy od wielkości asortymentu. Sklep z kilkuset produktami wystarczająco obsłuży dwa poziomy (kategoria i podkategoria). Sklep z tysiącami pozycji może potrzebować trzech, a w wyjątkowych przypadkach czterech. Zamiast liczyć poziomy, mierz wysiłek użytkownika – każdy poziom musi dawać jasny wybór, a nie wymuszać zgadywanie, gdzie kliknąć.

### Czy jedna kategoria może znajdować się w kilku miejscach drzewa?

W nawigacji – tak. Możesz pokazać „Buty do biegania” zarówno pod „Sport”, jak i pod „Obuwie” w menu. W taksonomii – nie. Kategoria powinna mieć jeden kanoniczny adres URL, niezależnie od tego, w ilu miejscach menu jest widoczna. Dzięki temu wyszukiwarka nie traktuje dwóch pozycji w menu jako dwóch osobnych stron z tą samą treścią.

### Co zrobić z kategoriami, które mają mało produktów?

Jeśli kategoria ma kilka produktów i nie odpowiada na frazę, której klienci szukają w wyszukiwarce, rozważ przyłączenie jej do kategorii nadrzędnej. Puste lub prawie puste kategorie sprawiają wrażenie ubogiej oferty. Wyjątek: kategoria, która ma istotny wolumen wyszukiwań w Google – wtedy zostaje, nawet z paroma produktami, bo przyciąga ruch.

### Czy warto tworzyć kategorie pod konkretne słowa kluczowe?

Tylko wtedy, gdy za frazą stoi prawdziwa grupa produktów. Tworzenie kategorii wyłącznie po to, żeby zajmować pozycje w wyszukiwarce, bez odpowiadającego asortymentu, prowadzi do zduplikowanych treści i dezorientacji użytkownika. Jeśli fraza opisuje istniejącą grupę produktów – zrób z niej kategorię z opisem. Jeśli nie – lepiej umieść tę frazę w opisie istniejącej kategorii lub obsłuż ją filtrem.

## O autorze

Nazywam się Sebastian Śnieciński i jestem konsultantem e-commerce B2B z ponad dwudziestoletnim doświadczeniem po stronie firm produkcyjnych, dystrybucyjnych i hurtowych. Buduję markę panWokularach, internety tłumaczy – blog i serwis doradczy dla firm B2B, które chcą zacząć sprzedawać online albo robić to skuteczniej.

**Zobacz też:** [Audyt sklepu internetowego B2C i B2B](/uslugi/audyt-sklepu-internetowego/)
