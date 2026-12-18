# AGENTS.md - `sykepengesoknad-frontend`
Repoet `sykepengesoknad-frontend` er en React-app for søknader om sykepenger i Nav.

## 1) Kommandoer

Bruk IntelliJ MCP (`execute_run_configuration`) for alle scripts — se **`AGENTS-intellij.md`**. Scripts for referanse:

```sh
npm run dev                 # kjør lokalt (mock-backend)
npm run test:ci             # enhetstester uten watch
npm run build               # bygg for produksjon
npm run format              # formater med Prettier + ESLint
npm run play-headless-build # E2E-tester headless med bygg først
```

### Før commit (obligatorisk)

Kjør i rekkefølge via `execute_run_configuration`:

1. `format`
2. `Tests in src/` (Vitest)
3. `play-headless-build` (bygger og kjører E2E — dekker også `build`)

## 2) Testing

- Enhet/integrasjon: **Vitest** (`.test.ts` / `.test.tsx`) i `src/`
- E2E: **Playwright** i `playwright/**/*.spec.ts`
- «Kjør tester» betyr alltid begge — `Tests in src/` **og** `play-headless-build` via IntelliJ MCP. Spesifiser eksplisitt hvis bare én type ønskes.
- Foretrekk alltid `play-headless-build` fremfor `play-headless`, slik at byggfeil fanges opp før E2E-testene kjører
- Prioriter tester for endret domenelogikk

### Playwright-mønstre

- Ved bruk av Playwright MCP: start dev-serveren med `dev-ingen-dekorator`, ikke `dev`. Dekoratøren lager støy i DOM og tastaturrekkefølgen.
- Se `AGENTS-a11ied.md` for virtuell skjermlesertesting og oppslag i WCAG og ARIA i cplt.
- Naviger direkte til vedtak med `?testperson=X&id=Y` i URL — unngår `trykkPaVedtakMedId` og `beforeEach`
- Én test per `describe` er normen — slå sammen assertions som krever samme interaksjon
- Selektorer: bruk `getByRole('button', ...)` fremfor `getByText(...)` når det finnes flere treff
- `playwright/utils/` - hjelpefunksjoner for E2E-testing

### WCAG-status

Når endringen påvirker semantikk, tastatur eller fokus, skjermleser, kontrast, zoom/reflow, skjema, bilder eller annen UU, oppdater `wcag-status.md`.

- Søk etter det konkrete WCAG-kriteriet og les bare den raden, tabellhodet, statusforklaringen og endringsloggen. Last ikke hele filen som standardkontekst.
- Oppdater `Vurdering`, beskrivelse og endringslogg når det finnes kodeendring eller testresultat som dokumenterer statusen.
- Skriv beskrivelser for personer uten teknisk forkunnskap. Peke på siden, delen av søknaden, synlig tekst eller kontroll og konsekvensen for brukeren.
- Skill tydelig separate feil eller situasjoner i samme beskrivelsescelle med `<br><br>`, men behold én rad per WCAG-kriterium. Ikke del opp setninger som beskriver samme feil, og ikke endre beskrivelsen når vurderingen er `Oppfylt` eller `Ikke aktuelt`.
- Ikke oppgi filnavn, komponentnavn, kodelinjer, DOM-elementer, ARIA-attributter, testverktøy, testmetode, måleverdier eller forslag til teknisk løsning i beskrivelsen. Slike detaljer kan stå i endringslogg eller teknisk notat.
- La beskrivelsen stå tom når `Vurdering` er `Oppfylt`.
- Når vurderingen endres, oppdater også UU-rapporten i `uurapport.ansatt.nav.no` i samme arbeidsoppgave.

## 3) Prosjektstruktur

- Pages og API-ruter: `src/pages/` (`*.page.tsx`, `pages/api/**`)
- UI: `src/components/`
- Datahenting/server state: `src/hooks/` (React Query + egne hooks)
- Hjelpefunksjoner: `src/utils/`
- Mock-data i dev: `src/data/mock/` (søknader i `data/soknad/`, spørsmålsbyggere i `data/sporsmal/`, testpersoner i `data/personas/`)

Ved nytt backend-endepunkt:
1. Opprett rute i `src/pages/api/{backend}/[[...path]].api.ts`
2. Oppdater `tillatteApier`
3. Behold `beskyttetApi()` + `proxyKallTilBackend()`
4. Hent fra hook med `useQuery()` + `fetchJsonMedRequestId()`

## 4) Kodestil

- All kode, kommentarer og UI-tekst på **norsk bokmål**
- Bruk eksisterende mønstre i koden fremfor nye varianter
- Bruk props-basert dataflyt og hooks (ingen Redux/Zustand)
- Dato-strenger skal parses med `toDate()` (ikke `new Date('YYYY-MM-DD')`)

## 5) Git-workflow

- Egen branch per feature/fix, aldri direkte på `main`
- Hold commit-meldinger korte, beskrivende, én linje, uten punktum
- Ingen conventional commit-prefix og ingen issue-nummer påkrevd

Standard flyt:

```sh
git checkout -b kort-beskrivende-navn
# kjør format, tester og bygg via IntelliJ MCP (se «Før commit» i seksjon 1)
git commit -m "Kort beskrivelse"
git push origin <branch>
```

Opprett PR via GitHub MCP (`create_pull_request`) eller `gh pr create --fill`.

## 6) Grenser (aldri gjør dette)

- Aldri lekke eller logge sensitiv informasjon (fnr, tokens, session-data)
- Aldri hardkode hemmeligheter eller credentials
- Aldri bytt ut `toDate()` med `new Date('YYYY-MM-DD')`
- Aldri innfør ny global state-løsning uten eksplisitt beskjed
- Aldri kall backend direkte fra tilfeldige komponenter når hook/API-mønster finnes
- Aldri fjern sikkerhetsmekanismer i API-ruter (`beskyttetApi`, whitelist)
- Aldri commit med rød format/test/build
- Aldri bruk IntelliJ-terminalen (`execute_terminal_command`) for å omgå sandkasse-begrensninger i bash. Kjør kommandoer via `execute_run_configuration`. Se `AGENTS-intellij.md`

## Når du trenger mer kontekst

- `README.md` - prosjektformål og lokal kjøring
- `package.json` - scripts og verktøy som faktisk brukes
- `src/utils/environment.ts` - miljødeteksjon (`isProd()`, `isMockBackend()`)
- `src/pages/api/**/*.api.ts` - API-proxy, whitelist og sikkerhetsmønstre
- `src/hooks/` - anbefalt mønster for datahenting
- `src/utils/dato-utils.ts` - korrekt parsing av dato-strenger
- `playwright/utils/` - hjelpefunksjoner for E2E-testing

## Hurtigsjekk før levering

- [ ] Endringen følger eksisterende mønster i berørte filer
- [ ] Tester er oppdatert der domenelogikk er endret
- [ ] Berørte WCAG-kriterier er oppdatert i `wcag-status.md`
- [ ] Format, enhetstester, E2E-tester og bygg er grønn (se «Før commit» i seksjon 1)
