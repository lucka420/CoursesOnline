# DESIGN – Nápadník

> Vzorový DESIGN.md pro lekci 22. Popisuje, co uživatel zažije: průchod, stavy,
> texty a návrhová rozhodnutí.

## 1. Hlavní flow (vertikální řez)

```
Uživatel napíše nápad
        ↓
Kontrola: je pole neprázdné?
   ├── NE  → validační chyba → konec (nic se neodesílá)
   └── ANO → načítání → uložení do Appwrite (items) → potvrzení
```

Pořadí je pevné: **kontrola vždy před načítáním**, **potvrzení až po uložení**.

## 2. Obrazovka

Jedna stránka, jeden formulář:

| Prvek | Obsah |
|---|---|
| Nadpis | Nápadník |
| Úvodní text | Máte nápad, jak zlepšit výuku? Napište ho sem. Je to anonymní. |
| Popisek pole | Váš nápad |
| Nápověda pod polem | Nepište prosím jména ani osobní údaje. |
| Tlačítko | Odeslat nápad |

## 3. Systémové stavy

| Stav | Kdy nastane | Co uživatel vidí | Co se děje v datech |
|---|---|---|---|
| Výchozí | Po otevření stránky | Prázdný formulář, tlačítko aktivní | Nic |
| Validační chyba | Odeslání prázdného pole | Pod polem červený text a ikona: „Napište prosím svůj nápad.“ Fokus zůstane v poli. | Žádný požadavek, žádný řádek |
| Načítání | Odeslání vyplněného pole | Tlačítko „Odesílám…“, neaktivní | Probíhá zápis do `items` |
| Úspěch | Appwrite potvrdí uložení | „Děkujeme, váš nápad jsme přijali.“ Pole se vyprázdní. | Právě jeden nový řádek, `status` = `submitted` |
| Chyba odeslání | Zápis selže (síť, oprávnění) | „Nápad se nepodařilo odeslat. Zkontrolujte připojení a zkuste to znovu.“ Text v poli zůstane. | Žádný řádek |

## 4. Návrhová rozhodnutí

| ID | Rozhodnutí | Proč |
|---|---|---|
| D-01 | Bez přihlášení | Cílem je odeslat nápad do 30 s; registrace by studenty odradila. |
| D-02 | Chyba je pod polem textem i ikonou, ne jen barvou | Přístupnost (WCAG) – barvu nevnímá každý. |
| D-03 | Tlačítko je při načítání neaktivní | Zabrání dvojímu odeslání. |
| D-04 | Po chybě odeslání zůstane text v poli | Uživatel nepřijde o napsaný nápad. |
| D-05 | Nápověda „Nepište jména ani osobní údaje“ u pole | Nápadník je anonymní; chráníme data. |

## 5. Přístupnost

- Pole má viditelný `<label>`, placeholder ho nenahrazuje.
- Chyba je propojená s polem (`aria-describedby`) a čtečka ji přečte.
- Celý formulář jde vyplnit a odeslat klávesnicí, fokus je viditelný.
- Kontrast textu min. 4,5 : 1, rámečky pole a fokus min. 3 : 1.
