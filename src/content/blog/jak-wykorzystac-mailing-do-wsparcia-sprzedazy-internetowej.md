---
title: "Kampania mailingowa – jak wykorzystać mailing do wsparcia sprzedaży internetowej?"
description: "Kampania mailingowa to jeden z najtańszych sposobów na zwiększenie sprzedaży w sklepie internetowym i w serwisie B2B – pod warunkiem, że wiadomości docierają…"
date: 2026-08-14
updated: 2026-09-11
categories: ["Email marketing w praktyce"]
tags: ["e-commerce", "emailmarketing", "internety", "mailing", "marketing", "marketingautomation"]
segment: both
readingMinutes: 12
cover: "/img/blog/wp/2024/11/mailing_panWokularach.webp"
coverAlt: ""
wpId: 14783
---

**Autor:** Sebastian Śnieciński | panwokularach.pl | **Czas czytania:** ok. 11 min

Kampania mailingowa to jeden z najtańszych sposobów na zwiększenie sprzedaży w sklepie internetowym i w serwisie B2B – pod warunkiem, że wiadomości docierają do skrzynki odbiorcy, a nie do spamu.

W tym artykule pokazuję, jak zaplanować mailing do klientów, co sprawdzić w domenie wysyłkowej przed pierwszą wysyłką i jak zmierzyć, czy kampanie mailingowe przynoszą przychód, a nie tylko statystyki otwarć.

## Czego dowiesz się z lektury?

- Google, Yahoo i Microsoft od 2024-2025 roku wymagają uwierzytelnienia domeny wysyłkowej (SPF, DKIM, DMARC). Bez tego wiadomości z Twojej kampanii mailingowej trafiają do spamu albo są odrzucane. Sprawdzisz, czy Twoja domena spełnia te wymogi.
- Prawo komunikacji elektronicznej, które obowiązuje od 10 listopada 2024 roku, zmienia zasady zbierania zgód na mailing reklamowy. Dowiesz się, jakie warunki musi spełniać zgoda, żeby wysyłka była legalna.
- Wskaźnik otwarć przestał być miarodajny od momentu, gdy Apple wprowadził Mail Privacy Protection. Pokażę, jakie miary go zastępują i jak policzyć przychód z mailingu w analityce sklepu.
- Automatyczne wiadomości wyzwalane zachowaniem klienta – powitalna, porzucony koszyk, po zakupie – generują wielokrotnie większy przychód na odbiorcę niż kampanie wysyłane ręcznie z kalendarza. Zobaczysz, które z nich warto wdrożyć i do kogo je kierować.
- Mailing do klientów B2B działa inaczej niż w sklepie konsumenckim. Przeczytasz, czym się różni i gdzie szukać szczegółów.

**Przeczytaj również:**

- **[Email marketing w B2B nie działa? Pewnie robisz te błędy. Zobacz jak je naprawić.](/email-marketing-w-b2b-nie-dziala-pewnie-robisz-te-bledy-zobacz-jak-je-naprawic/)**
- **[Marketing Automation B2B – jak przestać tracić leady i czas](/marketing-automation-b2b-jak-przestac-tracic-leady-i-czas-przewodnik-praktyka/)**
- **[Ci co wracają, kupią kolejny raz i przyniosą Ci więcej kasy!](/customer-lifetime-value-clv-dlaczego-w-b2b-go-potrzebujesz-i-warto-go-liczyc/)**
- **[Customer Lifetime Value (CLV) – dlaczego w B2B go potrzebujesz i warto go liczyć?](/customer-lifetime-value-clv-dlaczego-w-b2b-go-potrzebujesz-i-warto-go-liczyc/)**
- **[Jak reagować na negatywne opinie w sklepie internetowym?](/jak-reagowac-na-negatywne-opinie-w-sklepie-internetowym/)**

## Bez czego kampania mailingowa nie dotrze do skrzynki odbiorcy?

Możesz napisać świetną wiadomość, dobrać odpowiedni temat i wysłać ją do właściwych osób. Jeżeli Twoja domena wysyłkowa nie jest uwierzytelniona, odbiorca tej wiadomości nie zobaczy – trafi do spamu albo zostanie odrzucona przez serwer.

Od lutego 2024 roku Google i Yahoo wymagają od nadawców masowych (powyżej 5000 wiadomości dziennie) trzech rzeczy. Pierwsza – uwierzytelnienie domeny za pomocą rekordów SPF (Sender Policy Framework – lista serwerów uprawnionych do wysyłania poczty w imieniu Twojej domeny), DKIM (DomainKeys Identified Mail – podpis cyfrowy potwierdzający, że wiadomość nie została zmieniona w drodze) i DMARC (Domain-based Message Authentication, Reporting and Conformance – polityka, która mówi serwerowi odbiorcy, co zrobić z wiadomością, gdy SPF lub DKIM nie przejdą weryfikacji). Druga – wypisanie jednym kliknięciem, obsłużone w ciągu dwóch dni. Trzecia – wskaźnik skarg spamowych poniżej 0,3% w Google Postmaster Tools.

Od maja 2025 roku Microsoft wprowadził analogiczne wymogi dla Outlook.com, Hotmail.com i Live.com. Wiadomości, które nie przechodzą uwierzytelnienia SPF, DKIM i DMARC, są odrzucane z kodem błędu 550 5.7.515.

W praktyce dotyczy to każdego sklepu internetowego i serwisu B2B, który wysyła mailingi ze swojej domeny. Jeżeli nie wiesz, czy Twoja domena ma poprawne rekordy DNS, poproś osobę od IT albo dostawcę narzędzia do mailingu o weryfikację. To jednorazowa konfiguracja, ale bez niej kampania mailingowa nie ma sensu – wiadomości po prostu nie dotrą.

## Jak zbudować bazę mailingową, z której mailing do klientów ma sens?

Baza mailingowa jest tyle warta, ile jest w niej adresów osób, które świadomie zgodziły się na otrzymywanie wiadomości od Twojej firmy. Kupiona baza adresów e-mail to problem prawny i techniczny jednocześnie – wysyłka do osób, które nie wyrażały zgody, narusza przepisy i niszczy reputację domeny wysyłkowej.

Prawo komunikacji elektronicznej (PKE), które obowiązuje od 10 listopada 2024 roku, ujednoliciło zasady. Artykuł 398 PKE zakazuje przesyłania informacji handlowej, w tym marketingu bezpośredniego, bez uprzedniej zgody odbiorcy. Zgoda musi spełniać wymogi RODO – być dobrowolna, konkretna, świadoma i jednoznaczna. PKE wymaga osobnej zgody na każdy kanał komunikacji: jeżeli chcesz wysyłać e-maile i SMS-y, potrzebujesz dwóch oddzielnych zgód. Zgoda może być wyrażona przez udostępnienie adresu e-mail, ale odbiorca musi wiedzieć, na co się zapisuje i kto będzie nadawcą.

Zamiast rozbudowanego formularza zapisu z hasłem „zapisz się do newslettera”, zaproponuj coś konkretnego w zamian za adres – poradnik, listę kontrolną, zniżkę na pierwsze zamówienie albo dostęp do informacji, które mają wartość dla odbiorcy. Możesz stworzyć prosty lead magnet w jeden dzień, a zbierać z niego adresy przez miesiące.

**Trzy rzeczy, o które warto zadbać od samego początku**

- Stosuj double opt-in, czyli potwierdzenie adresu e-mail linkiem w wiadomości. Dzięki temu baza składa się z poprawnych adresów, a Ty masz dowód, że odbiorca świadomie się zapisał.
- Regularnie usuwaj adresy, na które wiadomości nie docierają (twarde zwroty), i adresy osób, które od dłuższego czasu nie reagują na żadną wysyłkę.
- Od pierwszego dnia zbieraj informacje, które pozwolą Ci później podzielić bazę na segmenty – źródło zapisu, kategoria produktów, historia zakupów. Wysyłka identycznej wiadomości do całej bazy to najszybszy sposób na spadek zaangażowania i wzrost wypisów.

Cold mailing – czyli wysyłka do osób, z którymi nie masz relacji biznesowej – to osobny temat z inną podstawą prawną i inną mechaniką. Nie mieszam go tutaj z mailingiem do własnej bazy.

## Które wiadomości w kampanii mailingowej przynoszą przychód?

Wielu właścicieli sklepów traktuje mailing jak narzędzie do wysyłania promocji – raz na kwartał, do wszystkich, z kodem rabatowym w temacie. Tymczasem wiadomości wyzwalane zachowaniem klienta (automatyzacje) generują wielokrotnie większy przychód na odbiorcę niż kampanie wysyłane ręcznie z kalendarza marketingowego. Według raportu Klaviyo z 2026 roku automatyczne wiadomości stanowią około 5% łącznej liczby wysłanych e-maili, a odpowiadają za blisko 41% przychodu z mailingu.

<div class="tabela"><table>
<thead>
<tr>
<th>Rodzaj wiadomości</th>
<th>Wyzwalacz</th>
<th>Cel</th>
<th>Miara sukcesu</th>
</tr>
</thead>
<tbody>
<tr>
<td>Powitalna</td>
<td>Zapis do bazy lub pierwsze zamówienie</td>
<td>Przedstawienie oferty, budowanie zaufania</td>
<td>Kliknięcia w link do sklepu, pierwsze zamówienie</td>
</tr>
<tr>
<td>Porzucony koszyk</td>
<td>Dodanie produktu do koszyka bez finalizacji</td>
<td>Odzyskanie zamówienia</td>
<td>Zamówienia, przychód na wysłaną wiadomość</td>
</tr>
<tr>
<td>Po zakupie</td>
<td>Zakończenie zamówienia</td>
<td>Prośba o opinię, cross-sell, instrukcja</td>
<td>Powtórne zamówienie, wystawiona opinia</td>
</tr>
<tr>
<td>Przypomnienie o powtarzalnym zamówieniu</td>
<td>Upływ czasu od ostatniego zakupu</td>
<td>Zamówienie tego samego produktu lub usługi</td>
<td>Zamówienia powtarzalne</td>
</tr>
<tr>
<td>Win-back</td>
<td>Brak aktywności przez 90-180 dni</td>
<td>Reaktywacja relacji z klientem</td>
<td>Otwarcie, kliknięcie, zamówienie po przerwie</td>
</tr>
</tbody>
</table></div>

W sklepie konsumenckim porzucone koszyki to ogromna skala – według Baymard Institute około 70% koszyków nie kończy się zamówieniem. Wiadomość przypominająca o niedokończonym zakupie, wysłana automatycznie w ciągu godziny, należy do najskuteczniejszych typów mailingu w e-commerce.

Dla serwisu B2B mechanizm jest ten sam, ale wiadomości wyglądają inaczej. Zamiast porzuconego koszyka – powiadomienie o niezłożonym zamówieniu w platformie zakupowej. Zamiast kodu rabatowego – informacja o zmianie cennika, dostępności produktu albo przypomnienie o cyklicznym zamówieniu materiałów eksploatacyjnych. **[Większość decyzji zakupowych w B2B zapada, zanim klient zadzwoni](/70-decyzji-zakupowych-w-b2b-podejmowanych-jest-przed-rozmowa-ze-sprzedawca/)** – mailing, który pojawia się w odpowiednim momencie, obsługuje ten proces zamiast handlowca. Ten wątek rozwijam szerzej we wpisie o tym, **[jak zagadać do klienta B2B, a jak do B2C](/ponoc-diabel-ubiera-sie-u-prady-i-siedzi-w-szczegolach-czyli-o-tym-dlaczego-marketing-tresc-jest-wazny/)**.

Kampanie promocyjne (mailing reklamowy – wyprzedaż, nowa kolekcja, oferta świąteczna) nadal mają swoje miejsce, ale stanowią dopełnienie automatyzacji, nie jej zamiennik. Personalizacja komunikatu – imię odbiorcy, nawiązanie do ostatniego zamówienia, rekomendacja na podstawie historii zakupów – sprawia, że wiadomość przestaje być anonimową masówką. W czwartym kwartale, gdy skrzynki odbiorców są pełne wiadomości od konkurencji, znaczenie ma wyróżniający temat wiadomości, wyraźna informacja o nadawcy i jedno, konkretne wezwanie do działania – co odbiorca ma zrobić po otwarciu maila. Testuj jeden element na raz: temat, nadawcę albo treść przycisku. O testowaniu i roli pojedynczego zdania w sprzedaży piszę szerzej w tekście o tym, **[dlaczego w content marketingu B2B diabeł tkwi w szczegółach](/ponoc-diabel-ubiera-sie-u-prady-i-siedzi-w-szczegolach-czyli-o-tym-dlaczego-marketing-tresc-jest-wazny/)**.

Wdrożenie automatyzacji – od zaprojektowania sekwencji po podłączenie do platformy e-commerce – to temat, w którym pomaga **[email marketing i marketing automation](/uslugi/email-marketing-i-marketing-automation/)**.

## Po czym poznać, że kampania mailingowa wspiera sprzedaż?

Przez lata wskaźnik otwarć (open rate) był pierwszą miarą, na którą patrzyli marketerzy. Od września 2021 roku ten wskaźnik jest zawyżony i niewiarygodny. Apple wprowadził wtedy Mail Privacy Protection w systemach iOS 15 i macOS Monterey – mechanizm, który automatycznie pobiera obrazki śledzące z każdego maila, zanim odbiorca go otworzy. W efekcie system raportowy narzędzia do mailingu rejestruje otwarcie, którego nie było. Według danych Litmus, Apple Mail odpowiada za blisko połowę wszystkich otwarć e-maili na rynku, więc skala zawyżenia jest duża.

**Zamiast patrzeć na otwarcia, mierz to, co prowadzi do sprzedaży**

- **Współczynnik kliknięć (CTR)** – ile osób kliknęło w link w wiadomości. Kliknięcie to świadoma decyzja odbiorcy, której Apple MPP nie zawyża.
- **Przychód na wysłaną wiadomość (RPR – revenue per recipient)** – ile zarabiasz na każdej wysłanej wiadomości. To miara, która łączy mailing z wynikiem finansowym sklepu.
- **Udział przychodu z mailingu w przychodzie sklepu** – jaki procent sprzedaży generuje kanał e-mail. Śledzisz to w analityce sklepu przez parametry UTM w linkach wychodzących z kampanii.

Jeżeli Twój sklep nie ma poprawnie skonfigurowanych parametrów w linkach mailowych, nie wiesz, ile sprzedaży pochodzi z mailingu – nawet jeśli narzędzie pokazuje otwarcia i kliknięcia. O tym, dlaczego **[dane to Twoja super moc, o której bardzo często zapominasz](/jak-mierzenie-wynikow-wplywa-na-ich-wzrost/)**, piszę w osobnym tekście.

Warto też sprawdzić, co dzieje się po kliknięciu. Odbiorca klika link w mailu, trafia na stronę produktu – i co dalej? Jeżeli ścieżka od kliknięcia do zamówienia się urywa, problem leży w sklepie, nie w mailingu. To jest dokładnie ten moment, w którym pomaga **[audyt sklepu internetowego B2C i B2B](/uslugi/audyt-sklepu-internetowego/)**.

## Z czego składa się koszt kampanii mailingowej?

Kampania mailingowa nie jest darmowa, nawet jeśli narzędzie do wysyłki ma plan bezpłatny.

**Koszt składa się z trzech elementów**

- **Narzędzie** – platforma do tworzenia i wysyłania wiadomości, zarządzania bazą i analizy wyników. Na rynku są rozwiązania polskie (GetResponse, dawny FreshMail) i zagraniczne (MailerLite, Mailchimp, Klaviyo, Brevo). Wybór zależy od tego, czy potrzebujesz prostego narzędzia do newslettera, czy zaawansowanej platformy z automatyzacjami i integracją z systemem e-commerce. Zamiast porównywać cenniki, sprawdź, czy narzędzie ma integrację z Twoją platformą sklepową, czy oferuje segmentację i automatyzacje, i czy daje poprawne dane o kliknięciach i konwersjach.
- **Czas** – ktoś musi zaplanować kampanię, napisać wiadomość, przygotować grafikę, ustawić segmenty, przetestować wysyłkę i przeanalizować wyniki. Jeżeli w firmie nie ma osoby odpowiedzialnej za komunikację z bazą, mailingi albo nie wychodzą wcale, albo wychodzą jako „promocja do wszystkich” raz na kwartał. W takich sytuacjach sprawdza się **[interim marketing manager](/uslugi/interim-manager/)** – osoba, która przez kilka miesięcy ułoży proces i go uruchomi.
- **Treść** – tekst, grafiki, szablon wiadomości. Przygotowanie mailingu reklamowego z jednym kodem rabatowym to godzina pracy. Sekwencja powitalna z pięcioma wiadomościami, które pomagają Twojej marce budować zaufanie – to kilka dni. Koszt treści rośnie proporcjonalnie do tego, ile automatyzacji chcesz uruchomić.

W porównaniu z kosztem dotarcia do nowego klienta przez reklamy (na przykład Google Ads), wysyłka wiadomości do własnej bazy jest tańsza na kontakt – pod warunkiem, że ta baza jest aktywna i budowana zgodnie z przepisami. **[Pogoń tylko za nowym klientem to strzał w kolano](/email-marketing-w-b2b-nie-dziala-pewnie-robisz-te-bledy-zobacz-jak-je-naprawic/)** – mailing do klientów, których już masz, to jeden z tańszych kanałów generowania powtarzalnych zamówień. O wartości powtarzalnego klienta piszę w tekście o **[CLV](/customer-lifetime-value-clv-dlaczego-w-b2b-go-potrzebujesz-i-warto-go-liczyc/)**.

## Co zrobić, żeby mailing zaczął wspierać sprzedaż w Twojej firmie?

Jeżeli dzisiaj wysyłasz mailingi „do wszystkich” raz na kwartał i nie wiesz, czy generują zamówienia – zacznij od trzech rzeczy. Sprawdź, czy Twoja domena wysyłkowa ma poprawne rekordy SPF, DKIM i DMARC. Sprawdź, czy formularz zapisu na newsletter zbiera zgody zgodnie z PKE i RODO. I uruchom jedną automatyzację – wiadomość powitalną albo przypomnienie o porzuconym koszyku – zamiast planować od razu dziesięć kampanii.

Jeżeli nie wiesz, od czego zacząć, albo potrzebujesz kogoś, kto popatrzy na Twój mailing z zewnątrz – zapraszam na **[bezpłatną konsultację](/#kontakt)**. Porozmawiamy o tym, co w Twoim przypadku ma sens, co wymaga **[doradztwa e-commerce](/oferta/)**, a co jest gotowe do wdrożenia.

Jeżeli potrzebujesz wsparcia w zaprojektowaniu i uruchomieniu automatyzacji, sekwencji powitalnych i kampanii win-back – sprawdź ofertę **[email marketingu i marketing automation](/uslugi/email-marketing-i-marketing-automation/)**.

## FAQ – najczęstsze pytania o kampanię mailingową

### Na czym polega kampania mailingowa i czym różni się od newslettera?

Kampania mailingowa to jednorazowa wysyłka wiadomości e-mail do wybranej grupy odbiorców z konkretnym celem – promocja produktu, informacja o wyprzedaży, zaproszenie na wydarzenie. Newsletter to cykliczna forma komunikacji wysyłana regularnie, najczęściej co tydzień lub co miesiąc, która buduje relację z odbiorcą przez wartościowe treści, nowości i porady. Kampania ma wyraźne wezwanie do działania, newsletter utrzymuje kontakt między kampaniami.

### Co to jest mailing reklamowy i czy wolno go wysłać bez zgody odbiorcy?

Mailing reklamowy to wiadomość e-mail zawierająca informację handlową – ofertę, promocję, kod rabatowy. Zgodnie z art. 398 Prawa komunikacji elektronicznej, obowiązującym od 10 listopada 2024 roku, wysyłka informacji handlowej e-mailem wymaga uprzedniej zgody odbiorcy, spełniającej wymogi RODO. Zgoda musi być dobrowolna, konkretna i jednoznaczna. Bez niej wysyłka jest nielegalna, niezależnie od tego, skąd masz adres.

### Jak często wysyłać mailingi, żeby nie zniechęcić odbiorców?

Nie ma jednej częstotliwości, która działa w każdej branży. Zamiast ustalać stały rytm z kalendarza – obserwuj wskaźnik wypisów i kliknięć po każdej wysyłce. Jeżeli po zwiększeniu częstotliwości z dwóch do czterech wiadomości miesięcznie rośnie liczba wypisów i spada CTR, cofnij się. Sklepy e-commerce wysyłają zwykle od dwóch do czterech kampanii miesięcznie, plus automatyzacje wyzwalane zachowaniem klienta.

### Jaki wskaźnik otwarć mailingu można uznać za dobry?

Od września 2021 roku wskaźnik otwarć jest zawyżony przez Apple Mail Privacy Protection, które automatycznie pobiera obrazki śledzące, rejestrując otwarcia, których nie było. Apple Mail odpowiada za blisko połowę otwarć na rynku, więc raportowany open rate jest wyższy od rzeczywistego. Zamiast go oceniać, patrz na współczynnik kliknięć (CTR), przychód na wysłaną wiadomość i liczbę zamówień wygenerowanych przez kampanię.

### Czy warto stosować double opt-in przy zapisie na newsletter?

Tak. Double opt-in wymaga od osoby zapisującej się kliknięcia linku potwierdzającego w wiadomości e-mail. Dzięki temu baza mailingowa składa się wyłącznie z poprawnych, zweryfikowanych adresów, a Ty masz dowód wyrażenia zgody wymagany przez RODO. Mniejsza baza z potwierdzonymi adresami daje lepsze wyniki niż duża baza z niepotwierdzonym zapisem, bo unikasz twardych zwrotów i skarg spamowych, które psują reputację domeny.

## O autorze

Nazywam się Sebastian Śnieciński i jestem konsultantem e-commerce B2B z ponad dwudziestoletnim doświadczeniem po stronie firm produkcyjnych, dystrybucyjnych i hurtowych. Buduję markę panWokularach, internety tłumaczy – blog i serwis doradczy dla firm B2B, które chcą zacząć sprzedawać online albo robić to skuteczniej.

**Zobacz też:** [Email marketing i marketing automation](/uslugi/email-marketing-i-marketing-automation/)
