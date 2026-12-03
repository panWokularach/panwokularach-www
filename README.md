# panwokularach.pl

Nowa strona panwokularach.pl. Zmiany wprowadza Claude, a GitHub sam wysyła gotową stronę na serwer.

## Jak to działa

1. Piszesz do Claude, co zmienić.
2. Claude zmienia pliki w tym repozytorium.
3. Po każdej zmianie GitHub buduje stronę i wysyła ją na hosting cyber_Folks (zakładka **Actions** pokazuje postęp).

## Jednorazowa konfiguracja wysyłki

W repozytorium: **Settings → Secrets and variables → Actions**.

Sekrety (zakładka *Secrets*):

| Nazwa | Co wpisać |
|---|---|
| `FTP_SERVER` | adres serwera FTP z panelu cyber_Folks |
| `FTP_USERNAME` | login konta FTP |
| `FTP_PASSWORD` | hasło konta FTP |
| `FTP_SERVER_DIR` | folder strony na serwerze, zakończony ukośnikiem |

Zmienne (zakładka *Variables*):

| Nazwa | Wartość |
|---|---|
| `PUBLIC_NOINDEX` | `true` na czas testów, `false` po starcie strony |

Hasła wpisujesz tylko w GitHubie. Nie wysyłaj ich w czacie.

## Lokalnie (opcjonalnie)

```
npm install
npm run dev
```
