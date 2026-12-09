## Než začneš

1. Přečti v tomto pořadí: AGENTS.md → DESIGN.md → BRIEF.md → BACKLOG.md.  
2. Pracuj jen na kroku, který je v BACKLOG.md označený jako aktuální.  
3. Když dostaneš žádost o plán, **nic neměň** – jen navrhni kroky.

## Jak pracovat

- Jeden krok \= jedna změna. Neměň více věcí najednou.  
- U každého kroku uveď: změnu, závislost, soubory, ověření, riziko a návrat.  
- Neměň nic, co je v BRIEF.md v části **Mimo rozsah**.  
- Neprováděj redesign, neměň barvy, fonty ani layout, pokud to krok výslovně nežádá.  
- Po změně vypiš seznam změněných souborů a napiš, jak změnu ověřit.  
- Neoznačuj práci jako hotovou – ověření dělá student.

## Bezpečnost

- **Nikdy** nevytvářej ani nepoužívej serverový API klíč.  
- Nečti ani nevypisuj obsah `.env`. Nežádej hesla, tokeny ani klíče.  
- V klientu používej jen proměnné `VITE_APPWRITE_ENDPOINT`, `VITE_APPWRITE_PROJECT_ID`, `VITE_APPWRITE_DATABASE_ID`, `VITE_APPWRITE_TABLE_ID`.  
- Nemaž soubory, tabulky ani data bez výslovného souhlasu.  
- Do kódu ani testů nedávej osobní údaje. Testovací text: „Demo nápad“.

## Datový kontrakt (neměnit)

- Tabulka `items`: `$id` (vytváří Appwrite), `title` (neprázdný), `status` (`submitted`).  
- Jedno úspěšné odeslání \= právě jeden nový řádek.  
- Potvrzení zobrazit až po potvrzené odpovědi od Appwrite.

## Příkazy

```
npm run dev      # lokální spuštění
npm run build    # kontrola sestavení
```

## Commity

- Malé commity, jedna změna \= jeden commit.  
- Formát: `feat: add empty idea validation`, `fix: keep text after failed submit`.  
- Necommituj `.env`, `node_modules`, `dist/`.