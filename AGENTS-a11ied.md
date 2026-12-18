# a11ied i cplt

Når du blir bedt om å teste en nettside eller et WCAG-kriterium, kjør `node scripts/uu-test.mjs <URL>` fra reporoten i cplt. Legg til `--kriterium 1.4.3` for å teste ett kriterium. Bruk offentlige sider eller lokale sider med testdata, uten innlogging eller personopplysninger. Start dev-serveren etter `AGENTS.md` hvis den lokale siden ikke kjører.

Skriptet er verifisert med Node 26 og a11ied 0.4.0 på macOS. Det bruker a11ied fra `/opt/homebrew/bin/a1` og krever at Playwright Chromium for a11ied er installert. Sjekk med `a1 doctor --task scan --json` at `playwright-chromium` står blant kandidatene. Du trenger ingen kopi av skriptet i `~/.copilot`.

Kommandoen kjører axe og a11ieds virtuelle skjermleser i samme Playwright Chromium-side. Rapporter hva testen viser og hva automatikken ikke kan avgjøre.

Bruk a11ied til virtuell skjermlesertesting på en side som Playwright allerede har åpnet i Chromium. Start Chromium uten `channel: 'chrome'`, og gi siden til `screenReader({ page, sr: 'virtual' })` fra `a11ied/test`. Stopp leseren etter testen. Rapporter resultatet som simulert skjermleser, ikke som VoiceOver eller bekreftet WCAG-samsvar. Kjør Playwright-testene med `play-headless-build` via IntelliJ.

Bruk a11ied MCP til oppslag i WCAG og ARIA. I det lokale oppsettet vises a11ied som `io.github.navikt/mcp-onboarding`. Bruk `wcag_show` med kriterium `1.4.3` for å sjekke at serveren svarer. Unngå `sr_session` og `a1 sr start` i cplt når system-Chrome ikke skal åpnes: a11ied 0.4.0 prøver system-Chrome først for virtuelle nettleserøkter, og `--browser chromium` overstyrer ikke det valget.
