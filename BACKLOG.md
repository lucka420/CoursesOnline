# BACKLOG – Online prodej rekvalifikačních kurzů

## Záchranný bod

- Commit:
- Ověřeno: aplikace se spustí a zobrazí prázdnou stránku (podle dříve dodaného podkladu)

## Nejbližší ověřitelný krok

V tomto kroku ověřím, že kliknutí na „Objednat kurz“ předvybere daný kurz v objednávkovém formuláři. Změním pouze předání výběru kurzu a nebudu upravovat další části objednávky.

## Aktuální milník

Uživatel vybere kurz z nabídky, zvolí termín, zadá e-mail a odešle objednávku bez přihlášení. Dostane jistotu, že jeho objednávka dorazila.

| # | Položka | Stav |
|---|---|---|
| 1 | „Objednat kurz“ předvybere kurz v objednávkovém formuláři | ⬜ |
| 2 | Výběr termínu a validace povinných údajů včetně e-mailu | ⬜ |
| 3 | Stav odesílání „Odesílám…“ a neaktivní tlačítko | ⬜ |
| 4 | Uložení právě jednoho záznamu objednávky do databáze | ⬜ |
| 5 | Potvrzení až po uložení; při chybě upozornění a možnost opakovat později | ⬜ |
| 6 | Souhrn obsahuje kurz, termín, cenu a informaci o platbě; organizátor objednávku najde | ⬜ |
| 7 | Celý formulář lze vyplnit a odeslat klávesnicí | ⬜ |

**Kritérium úspěchu:** objednávka je uložená a její srozumitelný souhrn obsahuje název kurzu, termín, cenu a informaci o platbě. Organizátor ji dokáže najít.

**Stav projektu:** předběžný brief vychází z rozhovoru se zadavatelem a jednoho pilotního rozhovoru se zájemcem o rekvalifikaci. Potřeby dalších zájemců a navržené funkce je nutné ověřit dalším výzkumem.

## Definition of Done

- Všechna akceptační kritéria jsou ověřená.
- Prázdný i platný formulář jsou ověřené na veřejné HTTPS adrese.
- Výsledek ověření je zapsaný v tomto souboru `BACKLOG.md`.

## Povinné stavy

| Stav | Očekávané chování |
|---|---|
| Validace | Při chybějících nebo neplatných údajích se zobrazí chyba; objednávka se neuloží. |
| Načítání | Tlačítko zobrazí „Odesílám…“ a je neaktivní. |
| Úspěch | Po potvrzeném uložení se zobrazí „Děkujeme, objednávku jsme přijali.“ |
| Chyba | Zobrazí se možnost „Opakujte později“; vyplněné údaje zůstanou zachované. |

## Akceptační kritéria

1. Kliknutí na „Objednat kurz“ předvyplní vybraný kurz ve formuláři.
2. Odeslání bez termínu zobrazí chybu a nevytvoří záznam.
3. Během odesílání je vidět „Odesílám…“ a tlačítko nelze znovu stisknout.
4. Po úspěšném odeslání vznikne právě jeden řádek v databázi.
5. Potvrzení se zobrazí až po uložení.
6. Celý formulář lze vyplnit a odeslat pouze klávesnicí.

## Plán kroků

### Krok 1 – Předání vybraného kurzu do objednávky
- Změna: po kliknutí na „Objednat kurz“ otevřít objednávkový formulář s předvybraným kurzem.
- Závislost: nabídka kurzů má jednoznačnou identitu a název každého kurzu.
- Soubory: nabídka a formulář v `CoursePath/src/`.
- Ověření: z každé nabídky otevřít objednávku a ověřit, že formulář obsahuje správný kurz.
- Riziko: může se předvybrat jiný kurz, než na který uživatel klikl.
- Návrat: vrátit pouze předávání výběru kurzu.
- Výsledek: čeká na implementaci a ověření.

### Krok 2 – Termín, e-mail a validace
- Změna: umožnit výběr termínu a zadání e-mailu; chybějící termín nebo neplatné povinné údaje označit chybou a neukládat objednávku.
- Závislost: krok 1 a dostupné termíny kurzů; pravidla pro ostatní povinné údaje.
- Soubory: formulář v `CoursePath/src/`.
- Ověření: odeslat formulář bez termínu a s neplatným e-mailem; zobrazí se chyba a nevznikne záznam.
- Riziko: neověřená pravidla povinných údajů mohou blokovat platné objednávky nebo přijmout neplatné.
- Návrat: vrátit pouze validační změny z tohoto kroku.
- Výsledek: čeká.

### Krok 3 – Načítání a ochrana před dvojím odesláním
- Změna: během odesílání zobrazit „Odesílám…“ a deaktivovat tlačítko.
- Závislost: validní formulář a připravené ukládání.
- Soubory: formulář v `CoursePath/src/`.
- Ověření: během požadavku ověřit stav tlačítka a nemožnost spustit druhé odeslání.
- Riziko: opakovaný požadavek může vytvořit duplicitní objednávku.
- Návrat: vrátit pouze změnu stavu načítání.
- Výsledek: čeká.

### Krok 4 – Uložení objednávky
- Změna: uložit právě jeden záznam s údaji potřebnými pro dohledání objednávky.
- Závislost: potvrzený datový model, termíny a cílové úložiště.
- Soubory: formulář a klientská vrstva úložiště v `CoursePath/src/`, podle existující struktury projektu.
- Ověření: odeslat jednu platnou objednávku a ověřit právě jeden nový záznam se správným kurzem, termínem a kontaktním e-mailem.
- Riziko: nejasné schéma nebo oprávnění databáze může zabránit uložení; opakovaný požadavek může vytvořit duplicitu.
- Návrat: vrátit pouze kód ukládání; žádná uložená data se nemažou.
- Výsledek: čeká; schéma databáze je třeba potvrdit před implementací.

### Krok 5 – Potvrzení a chyba uložení
- Změna: po potvrzeném uložení zobrazit potvrzení; při chybě oznámit problém a zachovat obsah formuláře pro pozdější opakování.
- Závislost: krok 4 rozlišuje potvrzený úspěch a chybu.
- Soubory: formulář v `CoursePath/src/`.
- Ověření: potvrzení se zobrazí jen po úspěchu; při chybě zůstane formulář vyplněný a zobrazí se upozornění.
- Riziko: předčasné potvrzení může uživatele mylně ujistit, že je objednávka uložená.
- Návrat: vrátit pouze změny úspěšného a chybového stavu.
- Výsledek: čeká.

### Krok 6 – Souhrn objednávky a dohledání organizátorem
- Změna: zobrazit nebo uložit souhrn s názvem kurzu, termínem, cenou a informací o platbě tak, aby jej organizátor našel.
- Závislost: potvrzené údaje kurzů a termínů, cena a způsob předání objednávky organizátorovi.
- Soubory: podle potvrzeného řešení v `CoursePath/src/`.
- Ověření: porovnat souhrn s vybraným kurzem a ověřit, že organizátor objednávku dohledá.
- Riziko: nesprávná cena nebo nejasná informace o platbě může uvést zájemce v omyl.
- Návrat: vrátit pouze změny souhrnu; nemažou se objednávky.
- Výsledek: čeká.

### Krok 7 – Přístupnost a ověření celého toku
- Změna: opravit pouze zjištěné překážky v ovládání klávesnicí a projít objednávku od výběru kurzu po potvrzení.
- Závislost: dokončené kroky 1–6.
- Soubory: podle konkrétního problému v `CoursePath/src/`.
- Ověření: celý formulář projít klávesami Tab, Shift+Tab, psaním a Enter; ověřit úspěšnou i chybovou cestu.
- Riziko: bez ověření mohou některé kroky zůstat nedostupné uživatelům klávesnice nebo čtečky.
- Návrat: vrátit pouze konkrétní opravu, která problém způsobila.
- Výsledek: čeká.

## Mimo rozsah pro tento milník

- Platba kurzu.
- Uživatelský profil.
- Telefonní notifikace.
- Administrace kurzů.
- Hlídání volných míst.

## Datový kontrakt

### Registrace na kurz (`items`)

| Pole | Pravidlo |
|---|---|
| `$id` | Vytváří databáze; je jedinečné. |
| `title` | Název kurzu a termín, například „Figma pro začátečníky – 20. 1. 2027“. |
| `contact_email` | Kontaktní e-mail ve správném tvaru. |
| `status` | Vždy přesně `submitted` po úspěšném odeslání. |

### Kurzy (`courses`)

| Pole | Pravidlo |
|---|---|
| `$id` | Vytváří Appwrite automaticky. |
| `title` | Název kurzu. |
| `description` | Informace o kurzu, například počet hodin a náplň. |
| `price` | Celková cena kurzu. |
| `capacity` | Maximální počet míst. |
| `term` | Datum začátku kurzu. |

Objednávkový souhrn musí vedle těchto polí ukázat cenu a informaci o platbě. Samotné zpracování platby zůstává mimo rozsah.

## Rizika

| Riziko | Jak ho hlídám |
|---|---|
| Objednávka se odešle bez termínu nebo s neplatným e-mailem. | Ověřím chybové stavy a potvrdím, že při validační chybě nevznikne záznam. |
| Opakované kliknutí vytvoří více objednávek. | Během odesílání deaktivuji tlačítko a ověřím právě jeden nový záznam. |
| Potvrzení se zobrazí dřív, než se objednávka uloží. | Potvrzení zobrazím až po potvrzené odpovědi úložiště. |
| Appwrite nepovolí zápis kvůli oprávnění, konfiguraci prostředí nebo chybným údajům připojení. | Ověřím oprávnění a konfiguraci tabulky; klient použije pouze veřejné `VITE_APPWRITE_ENDPOINT`, `VITE_APPWRITE_PROJECT_ID`, `VITE_APPWRITE_DATABASE_ID` a `VITE_APPWRITE_TABLE_ID`. |
| Úspěšná zpráva se zobrazí dřív, než se zápis dokončí. | Počkám na potvrzenou odpověď Appwrite; při chybě zobrazím chybu a zachovám data formuláře. |
| Chybí nebo nesouhlasí kurz, termín, cena či informace o platbě. | Ověřím data z `courses` a souhrn objednávky proti vybranému kurzu. |
| Návrh neodpovídá potřebám dalších zájemců o rekvalifikaci. | Další potřeby a funkce ověřím výzkumem před rozšířením rozsahu. |

## Worklog

| Datum | Změna | Ověření | Codex |
|---|---|---|---|
| 2026-12-09 | Backlog upraven podle nového podkladu: prodej kurzu, termín, e-mail, povinné stavy a kritéria | Zkontrolován obsah backlogu; aplikace ani databáze nebyly ověřovány | Ano |
| 2026-12-09 | Doplněny Definition of Done, mimo rozsah, datový kontrakt a rizika podle dalšího podkladu | Zkontrolován obsah backlogu; aplikace ani databáze nebyly ověřovány | Ano |
| 2026-12-09 | Datový kontrakt doplněn pro registrace a kurzy; rizika Appwrite a blocker upřesněny podle nových podkladů | Zkontrolován obsah backlogu; Appwrite ani `.env` nebyly otevřeny | Ano |

## Publikace

- Status: neověřeno
- HTTPS adresa:
- Výběr kurzu a předvyplnění: čeká na implementaci a ověření
- Validace termínu a e-mailu: čeká
- Uložení objednávky: čeká
- Potvrzení a chybová cesta: čeká
- Klávesnice: čeká na ověření

## Blocker for consultation

- Problem: ověřit, že Appwrite dovoluje zápis do `items` a čtení kurzů z `courses` s nastavenými oprávněními
- Expected behavior: jedna objednávka se správným kurzem, termínem, kontaktním e-mailem a stavem `submitted` je uložená a dohledatelná
- Steps: —
- Actual result: ještě neověřeno
- Checks completed: datová pole a Appwrite rizika zapsány podle dodaného podkladu; oprávnění ani databáze nebyly kontrolovány
- Relevant material: `BRIEF.md`, `DESIGN.md`, tento backlog a dodaný snímek obrazovky
- Next step: ověřit tabulky a oprávnění v Appwrite Console; nepoužívat ani nevytvářet serverový API klíč
