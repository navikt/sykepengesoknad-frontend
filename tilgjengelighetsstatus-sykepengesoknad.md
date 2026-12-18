# Tilgjengelighetsstatus for sykepengesøknad

Dokumentet samler kriteriene fra `uurapport soknad.pdf` og 2026-gjennomgangen. Nav bruker WCAG 2.1 A og AA. Status fra fjoråret er lest fra de markerte svarene i PDF-en. En kodeendring regnes ikke som ferdig før den er retestet.

**Sist vurdert:** 18. desember 2026.

## Status som må endres i årets rapport

| Prioritet | Kriterium | Status i fjorårets rapport | Status etter gjennomgangen | Status etter planlagt fiks |
|---|---|---|---|---|
| 1 | **1.4.3 Kontrast (minimum).** | Ikke oppfylt | **Oppfylt.** | Ingen fiks planlagt. |
| 2 | **4.1.1 Parsing.** | Ikke oppfylt | **Oppfylt.** | Ingen fiks planlagt. |
| 3 | **2.4.4 Formål med lenke i kontekst.** | Ikke oppfylt | **Oppfylt.** | Ingen fiks planlagt. |

## Status som beholdes, men må begrunnes på nytt

| Prioritet | Kriterium | Status i fjorårets rapport | Status etter gjennomgangen | Status etter planlagt fiks |
|---|---|---|---|---|
| 1 | **1.3.5 Identifiser formål med inndata.** På sidene for utenlandsk sykmelding og medlemskap foreslår ikke nettleseren lagrede opplysninger i feltene for adresse, telefonnummer og navn på arbeidsgiver. Du må derfor fylle ut opplysningene manuelt. | Ikke oppfylt | **Ikke oppfylt.** | Oppfylt når relevante felt har korrekt `autocomplete`-verdi og er retestet. |
| 2 | **1.3.1 Informasjon og relasjoner.** Meldingen «Informasjon om andre inntektskilder vises kun til Nav …» står etter svaralternativene. Du får ikke sammenhengen før du svarer når du går rett til alternativene.<br><br>På arbeidstakerkvitteringene, under «Hva skjer videre?» og i hjelpeteksten etter «Ja» på spørsmålet om å gå tilbake i fullt arbeid er det vanskelig for skjermleseren å skille avsnittene. | Ikke oppfylt | **Ikke oppfylt, med oppdatert begrunnelse.** | Status endres når relasjonene og avsnittsstrukturen finnes programmatisk og er retestet. |
| 3 | **2.4.3 Fokusrekkefølge.** Etter aktivering av «Legg til ekstra periode» blir fokus stående på knappen, mens den nye perioden settes inn før den. Brukeren må tabbe bakover for å nå feltene i den nye perioden. | Ikke oppfylt | **Ikke oppfylt.** Fra- og til-dato har riktig rekkefølge, og begge kalenderknapper åpner direkte. | Oppfylt etter at fokus flyttes til den nye perioden og tastaturtesten består. |
| 4 | **2.4.6 Overskrifter og ledetekster.** Under «Når var du på reise?» har periodefeltene bare ledeteksten «Tidsperiode». Når du går rett til «Fra og med» og «Til og med», hører du ikke at feltene gjelder reisen.<br><br>På kvitteringssiden blir «Kontonummer for utbetaling» presentert som en del av «Hva skjer videre?» i stedet for som en egen overskrift. Det blir vanskeligere å finne og forstå kontoinformasjonen når du navigerer etter overskrifter. | Ikke oppfylt | **Ikke oppfylt, med oppdatert begrunnelse.** | Oppfylt etter at perioden bruker spørsmålet som gruppeledetekst, kontonummer får riktig overskriftsnivå, og endringene er retestet. |
| 5 | **1.1.1 Ikke-tekstlig innhold.** På introsiden og ved spørsmålene om fravær for behandling og periode utenfor EØS leser skjermleseren den dekorative veilederillustrasjonen som «Illustrasjon av veileder». Illustrasjonen gir ingen informasjon som ikke allerede finnes i teksten. | Ikke oppfylt | **Ikke oppfylt.** | Oppfylt når illustrasjonen skjules for hjelpemidler, uten at hjelpeteksten skjules, og retest bekrefter at bare den relevante teksten leses. |
| 6 | **4.1.2 Navn, rolle, verdi.** På arbeidstakerkvitteringen blir «Sendt til arbeidsgiver» og «Sendt til Nav» lest opp som egne etiketter før dato og annen synlig informasjon. Noen brukere hører derfor samme informasjon flere ganger.<br><br>Ved opplasting av kvittering får filvalget et usynlig navn i tillegg til ledeteksten. Det blir uklart hvilken kontroll brukeren står på. | Ikke oppfylt | **Ikke oppfylt.** | Oppfylt når de generiske beholderne ikke får separate, unødvendige navn og kontrollene fortsatt er navngitt gjennom synlig semantikk. |

## Tekniske punkter fra 2026-gjennomgangen

| Punkt | Kriterium | Klassifisering | Gjeldende forhold |
|---|---|---|---|
| Bruk semantiske avsnitt eller lister i kvitterings- og hjelpetekst | **1.3.1 Informasjon og relasjoner.** | **Fortsatt brudd.** | Kvitterings- og hjelpetekster med avsnittsstruktur inneholder `span`-elementer og løse tekstnoder. |
| Fjern `aria-label` fra generiske `div`-elementer | **4.1.2 Navn, rolle, verdi.** | **Fortsatt brudd.** | `arbeidstaker-status.tsx` og `fil-opplaster.tsx` bruker `aria-label` på generiske beholdere selv om synlig tekst og feltledetekster navngir innholdet. |
| Legg til `autocomplete` på sortering hvis gammel anbefaling gjelder | **1.3.5 Identifiser formål med inndata.** | **Ikke gjeldende for sorteringen.** | Sorteringsvalget samler ikke inn personopplysninger.<br><br>Kriteriet er fortsatt ikke oppfylt på grunn av adresse-, telefon- og arbeidsgiverfelt. |
| Bruk korrekt komponent og ikon for alle lenker i ny fane | **3.2.5 Endring etter forespørsel (AAA).** | **Ikke aktuelt.** | Repoet dokumenterer ikke at alle lenker i ny fane må bruke `LenkeMedIkon`. Åpning skjer etter brukeraktivering, og kravet er utenfor WCAG 2.1 A og AA. |

## Andre nye tekniske kontroller

| Kriterium | Funn | Status etter gjennomgangen | Status etter planlagt fiks |
|---|---|---|---|
| **4.1.3 Statusbeskjeder** | Egendefinerte `Alert`-mønstre og feilmeldinger må kontrolleres etter oppgraderingen til Aksel. Rapporten sto som Oppfylt, men ny implementasjon er ikke dynamisk testet. | **Ikke testet.** | Oppfylt hvis viktige endringer annonseres uten unødvendig kontekst- eller fokusendring. |

## Begrensninger

Statusene bygger på kodegjennomgang og dokumenterte kontroller med axe og simulert skjermleser. Kontrast, zoom og reflow må fortsatt verifiseres. Ekte skjermleser er ikke testet.

## Endringslogg

| Dato | Kriterium | Endring |
|---|---|---|
| 18.12.2026 | 1.3.1, 4.1.2 | Tekniske 2026-punkter er klassifisert som fortsatt brudd ut fra gjeldende kode og rendret semantikk. |
| 18.12.2026 | 1.3.5 | Sortering er tatt ut av bruddgrunnlaget. Adresse-, telefon- og arbeidsgiverfelt står igjen som brudd. |
| 18.12.2026 | 3.2.5 (AAA) | Kravet om felles komponent og ikon for alle nye-fane-lenker er ikke dokumentert i repoet og er ikke oppført som A- eller AA-brudd. |
