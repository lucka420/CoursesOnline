# BRIEF – Nápadník

> Vzorový brief pro lekci 22. Projekt je ilustrativní – studenti si podle něj
> upraví brief svého vlastního projektu.

## 1. O projektu

**Nápadník** je jednoduchá webová služba, přes kterou studenti kurzu anonymně
posílají nápady na zlepšení výuky. Lektor si nápady prochází v Appwrite Console.

**Problém:** Studenti mají nápady, ale nechtějí je říkat nahlas před třídou
a e-mail jim přijde zbytečně formální. Nápady se proto ztrácejí.

**Cíl služby:** Umožnit studentovi odeslat nápad do 30 sekund, bez přihlášení,
a dát mu jasnou jistotu, že nápad dorazil.

## 2. Cílový uživatel

Student kurzu, který otevírá Nápadník poprvé, na notebooku nebo mobilu.
Zná základní práci s webem, nezná strukturu aplikace a nechce se registrovat.

## 3. Hlavní scénář

1. Uživatel otevře veřejnou adresu Nápadníku.
2. Do pole „Váš nápad“ napíše krátký text.
3. Klikne na „Odeslat nápad“.
4. Uvidí potvrzení, že nápad byl přijat.

**Pozorovatelný úspěch:** Po odeslání se zobrazí potvrzení a v Appwrite
vznikne právě jeden nový záznam se stavem `submitted`.

---

## 4. Current milestone (aktuální milník)

**Main flow:** Uživatel napíše nápad a odešle formulář, aby se nápad uložil
a on dostal potvrzení, že dorazil.

**Required states:**
- **validation error** – prázdné pole; pod polem text „Napište prosím svůj nápad.“,
  nic se neodesílá
- **loading** – tlačítko ukazuje „Odesílám…“ a nejde stisknout znovu
- **success** – zpráva „Děkujeme, váš nápad jsme přijali.“

**Acceptance criteria:**
1. Prázdné pole zobrazí validační chybu a nevytvoří žádný záznam.
2. Vyplněné pole během odesílání viditelně zobrazí načítání.
3. Po úspěšném odeslání vznikne právě jeden nový řádek v tabulce `items`.
4. Nový řádek má neprázdný `title` a `status` je přesně `submitted`.
5. Potvrzení se zobrazí až po potvrzeném uložení, ne dřív.
6. Formulář jde vyplnit a odeslat pouze klávesnicí.

**Definition of done:**
- všechna kritéria přijetí prošla,
- prázdná i platná cesta jsou ověřené na publikované HTTPS adrese,
- `git diff` zkontrolován, v commitu nejsou tajné hodnoty ani `.env`,
- výsledek ověření je zapsaný v BACKLOG.md.

## 5. Mimo rozsah (scope freeze)

Tyto věci **v aktuálním milníku neděláme**. Nápady zapisujeme do BACKLOG.md.

- přihlášení a uživatelské účty
- zobrazení seznamu nápadů pro studenty
- hlasování o nápadech
- úprava a mazání nápadů
- kategorie a štítky
- nový vizuální design a animace

## 6. Datový kontrakt

| Pole | Typ | Pravidlo |
|---|---|---|
| `$id` | text | Vytváří Appwrite, neprázdný a jedinečný |
| `title` | text | Neprázdný text nápadu |
| `status` | text | Po úspěšném odeslání přesně `submitted` |

- Databáze a tabulka: Appwrite, tabulka `items`.
- Jeden úspěšný odeslaný formulář = právě jeden nový řádek.
- Klient používá jen veřejné hodnoty z `.env`: `VITE_APPWRITE_ENDPOINT`,
  `VITE_APPWRITE_PROJECT_ID`, `VITE_APPWRITE_DATABASE_ID`, `VITE_APPWRITE_TABLE_ID`.
- Žádný serverový API klíč v klientu, v `.env` ani v repozitáři.
- Testovací data jen syntetická, např. „Demo nápad“.

## 7. Rizika

- Dvojklik na „Odeslat nápad“ může vytvořit dva záznamy → ověřit, že tlačítko
  je při načítání neaktivní.
- Oprávnění tabulky `items` nemusí povolit zápis anonymnímu uživateli → ověřit
  v Appwrite Console před implementací.
- Uživatel může do pole vložit osobní údaje → v textu u pole upozornit, ať je nevkládá.

## 8. Nejbližší ověřitelný krok

**V tomto kroku změním:** chování formuláře při prázdném poli.
**Ověřím:** po odeslání prázdného pole se zobrazí „Napište prosím svůj nápad.“
a v tabulce `items` nevznikne žádný řádek.
**Nebudu měnit:** vzhled stránky, ukládání do Appwrite ani nic z části Mimo rozsah.

## 9. Související soubory

- **DESIGN.md** – flow, stavy, texty a návrhová rozhodnutí
- **AGENTS.md** – pravidla pro Codex
- **BACKLOG.md** – pořadí práce, plán kroků, blokéry
- **evidence-map.md** – důkazy pro case study
