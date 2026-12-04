import { expect, test, type Page } from '@playwright/test'
import { frilanserFlereInntektskilderGhost } from '../src/data/mock/data/soknad/frilanser-flere-inntektskilder-ghost'
import { naringsdrivendeFlereInntektskilderGhost } from '../src/data/mock/data/soknad/naringsdrivende-flere-inntektskilder-ghost'

import {
    harFlereFeilISkjemaet,
    harSynligTekst,
    klikkGaVidere,
    sporsmalOgSvar,
    svarCheckboxSporsmal,
    svarNeiHovedsporsmal,
    svarRadioSporsmal,
} from './utils/utilities'

test.describe('Ghost-inntekter for selvstendig næringsdrivende', () => {
    const soknad = naringsdrivendeFlereInntektskilderGhost
    const testperson = 'selvstendig-naringsdrivende'
    const ghostSteg = 5
    const antallSporsmalEtterGhost = 5

    test('Fullfører søknad med ghost-inntekter', async ({ page }) => {
        await gjennomforGhostFlyt(page, soknad.id, testperson, ghostSteg, antallSporsmalEtterGhost)
    })
})

test.describe('Ghost-inntekter for frilanser', () => {
    const soknad = frilanserFlereInntektskilderGhost
    const testperson = 'frilanser'
    const ghostSteg = 5
    const antallSporsmalEtterGhost = 1

    test('Fullfører søknad med ghost-inntekter', async ({ page }) => {
        await gjennomforGhostFlyt(page, soknad.id, testperson, ghostSteg, antallSporsmalEtterGhost)
    })
})

async function gjennomforGhostFlyt(
    page: Page,
    soknadId: string,
    testperson: string,
    ghostSteg: number,
    antallSporsmalEtterGhost: number,
) {
    await page.goto(`/syk/sykepengesoknad/soknader/${soknadId}/${ghostSteg}?testperson=${testperson}&id=${soknadId}`)

    await test.step('Viser ghost-inntekter og validerer obligatorisk svar', async () => {
        await harSynligTekst(page, 'Andre arbeidsforhold vi har registrert på deg:')
        await harSynligTekst(page, 'Ruter')
        await harSynligTekst(page, 'Blomsterbutikken AS')
        await harSynligTekst(
            page,
            'Bensinstasjonen med det veldig lange navnet, Stavanger (ved det røde huset som ligger ved Shell)',
        )

        await klikkGaVidere(page, true)
        await harFlereFeilISkjemaet(page, 2, [
            'Du må svare på om du har jobbet mer enn du pleier i et eller flere arbeidsforhold',
            'Du må svare på om du har annen inntekt eller oppdrag',
        ])
    })

    await test.step('Svarer på ghost-inntekter og annen inntekt', async () => {
        await svarRadioSporsmal(
            page,
            'Har du jobbet noe mer i disse enn du vanligvis gjør, mens du var sykmeldt i perioden 1. - 24. april 2020?',
            'Ja',
        )
        await svarCheckboxSporsmal(page, 'Hvilke jobbet du mer i?', 'Ruter')
        await harSynligTekst(page, 'Har du annen inntekt eller oppdrag i tillegg til dette?')

        await svarRadioSporsmal(page, 'Har du annen inntekt eller oppdrag i tillegg til dette?', 'Ja')
        await svarCheckboxSporsmal(page, 'Hva slags arbeid eller inntekt gjelder dette?', 'Styreverv')
        await klikkGaVidere(page)
    })

    await test.step('Går til oppsummering', async () => {
        for (let index = 0; index < antallSporsmalEtterGhost; index++) {
            await svarNeiHovedsporsmal(page)
            await klikkGaVidere(page)
        }

        const oppsummering = page.getByRole('region', { name: 'Oppsummering fra søknaden' })
        await sporsmalOgSvar(
            oppsummering,
            'Har du jobbet noe mer i disse enn du vanligvis gjør, mens du var sykmeldt i perioden 1. - 24. april 2020?',
            'Ja',
        )
        await sporsmalOgSvar(oppsummering, 'Hvilke jobbet du mer i?', 'Ruter')
        await sporsmalOgSvar(oppsummering, 'Har du annen inntekt eller oppdrag i tillegg til dette?', 'Ja')
        await sporsmalOgSvar(oppsummering, 'Hva slags arbeid eller inntekt gjelder dette?', 'Styreverv')
    })

    await test.step('Sender søknaden og ser kvittering', async () => {
        await page.getByRole('button', { name: 'Send søknaden' }).click()
        await expect(page).toHaveURL(new RegExp(`/kvittering/${soknadId}`))
        await expect(page.getByText('Søknaden er sendt')).toBeVisible()
    })
}
