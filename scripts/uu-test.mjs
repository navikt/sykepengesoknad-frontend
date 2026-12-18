import { readFileSync, realpathSync } from 'node:fs'
import { createRequire } from 'node:module'
import { parseArgs } from 'node:util'
import { pathToFileURL } from 'node:url'

async function lastA11ied() {
    const cli = pathToFileURL(realpathSync('/opt/homebrew/bin/a1'))
    const pakkefil = new URL('../package.json', cli)
    const { exports: eksporter, name } = JSON.parse(readFileSync(pakkefil, 'utf8'))
    if (name !== 'a11ied') throw new Error('Fant ikke a11ied i Homebrew-oppsettet.')

    const last = (nøkkel) => import(new URL(eksporter[nøkkel].import, pakkefil))
    const [{ runAxe, showWcagCriterion }, { screenReader }] = await Promise.all([last('.'), last('./test')])
    const { chromium } = createRequire(cli)('playwright')
    return { chromium, runAxe, screenReader, showWcagCriterion }
}

async function testSide() {
    const { positionals, values } = parseArgs({
        allowPositionals: true,
        options: { kriterium: { type: 'string' } },
    })
    if (positionals.length !== 1) {
        throw new Error('Bruk: node scripts/uu-test.mjs <URL> [--kriterium 1.4.3]')
    }
    const adresse = URL.parse(positionals[0])
    if (!adresse || !['http:', 'https:'].includes(adresse.protocol) || adresse.username || adresse.password) {
        throw new Error('Oppgi en HTTP- eller HTTPS-adresse uten brukernavn eller passord.')
    }
    const kriterium = values.kriterium
    if (kriterium !== undefined && !/^\d+\.\d+\.\d+$/u.test(kriterium)) {
        throw new Error('Oppgi et WCAG-kriterium som 1.4.3.')
    }

    const { chromium, runAxe, screenReader, showWcagCriterion } = await lastA11ied()
    const oppslag = kriterium ? showWcagCriterion(kriterium, '2.2') : undefined
    if (kriterium && !oppslag?.criterion) throw new Error('Ukjent WCAG 2.2-kriterium.')

    const nettleser = await chromium.launch({ timeout: 10_000 })
    try {
        const side = await nettleser.newPage()
        side.setDefaultTimeout(10_000)
        const svar = await side.goto(adresse.href, { waitUntil: 'domcontentloaded' })
        if (!svar?.ok()) throw new Error(`Siden svarte med HTTP ${svar?.status() ?? 'uten statuskode'}.`)

        const regelvalg = oppslag ? { ruleIds: oppslag.testMethod.axeRuleIds } : { level: 'AA' }
        const skanning =
            regelvalg.ruleIds?.length === 0
                ? null
                : await runAxe({ kind: 'goto', url: side.url() }, { ...regelvalg, page: side, wcagVersion: '2.2' })
        await using leser = await screenReader({ page: side, sr: 'virtual' })
        const opplesning = await leser.walk({ max: 30 })

        console.log(
            JSON.stringify(
                {
                    nettleser: 'Playwright Chromium',
                    kriterium: oppslag?.criterion.id ?? 'WCAG 2.2 AA',
                    axe: skanning
                        ? {
                              regler: skanning.ruleIds,
                              funn: skanning.violations.map(({ id, impact, nodes }) => ({
                                  id,
                                  impact,
                                  antall: nodes.length,
                              })),
                              uavklarte: skanning.incomplete.map(({ id }) => id),
                          }
                        : { status: 'Ingen axe-regler er koblet til kriteriet.' },
                    simulertOpplesning: opplesning.map(({ phrase, role, name }) => ({ phrase, role, name })),
                    begrensning:
                        'Resultatet gjelder den åpne sidetilstanden og bekrefter ikke WCAG-samsvar eller VoiceOver-atferd.',
                },
                null,
                2,
            ),
        )
    } finally {
        await nettleser.close()
    }
}

try {
    await testSide()
} catch (feil) {
    console.error(`UU-testen feilet: ${feil instanceof Error ? feil.message.split('\n')[0] : String(feil)}`)
    process.exitCode = 1
}
