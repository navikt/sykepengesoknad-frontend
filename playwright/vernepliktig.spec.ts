import { expect, test } from '@playwright/test'

import { vernepliktigSoknad } from '../src/data/mock/data/personas/vernepliktig'
import { checkViStolerPaDeg, klikkGaVidere, klikkTilbake, sporsmalOgSvar, harSynligTittel } from './utils/utilities'
import { validerAxeUtilityWrapper } from './uuvalidering'

const soknadId = vernepliktigSoknad.id

test.describe('Vernepliktig', () => {
    test('Validerer grenser for tjenestestart og dimittering', async ({ page }) => {
        const baseUrl = `/syk/sykepengesoknad/soknader/${soknadId}`
        const tjenesteStart = page.getByRole('textbox', { name: 'Når startet du i tjenesten som vernepliktig?' })

        await page.goto(`${baseUrl}/4?testperson=vernepliktig`)
        await tjenesteStart.fill('31.03.2017')
        await page.getByRole('radio', { name: 'Ja' }).click()
        await klikkGaVidere(page, true)
        await expect(page).toHaveURL(new RegExp(`${soknadId}/4`))
        await expect(page.getByRole('link', { name: 'Datoen kan ikke være før 01.04.2017' })).toBeVisible()

        await tjenesteStart.fill('01.04.2017')
        await klikkGaVidere(page)
        await expect(page).toHaveURL(new RegExp(`${soknadId}/5`))
        await klikkTilbake(page)

        await tjenesteStart.fill('02.10.2021')
        await klikkGaVidere(page, true)
        await expect(page).toHaveURL(new RegExp(`${soknadId}/4`))
        await expect(page.getByRole('link', { name: 'Datoen kan ikke være etter 01.10.2021' })).toBeVisible()

        await tjenesteStart.fill('01.10.2021')
        await klikkGaVidere(page)
        await expect(page).toHaveURL(new RegExp(`${soknadId}/5`))

        const dimittertDato = page.getByRole('textbox', { name: 'Når ble du dimittert fra tjenesten?' })
        await dimittertDato.fill('31.03.2017')
        await klikkGaVidere(page, true)
        await expect(page).toHaveURL(new RegExp(`${soknadId}/5`))
        await expect(page.getByRole('link', { name: 'Datoen kan ikke være før 01.04.2017' })).toBeVisible()

        await dimittertDato.fill('01.04.2017')
        await klikkGaVidere(page)
        await expect(page).toHaveURL(new RegExp(`${soknadId}/6`))
        await klikkTilbake(page)

        await dimittertDato.fill('02.10.2021')
        await klikkGaVidere(page, true)
        await expect(page).toHaveURL(new RegExp(`${soknadId}/5`))
        await expect(page.getByRole('link', { name: 'Datoen kan ikke være etter 01.10.2021' })).toBeVisible()

        await dimittertDato.fill('01.10.2021')
        await klikkGaVidere(page)
        await expect(page).toHaveURL(new RegExp(`${soknadId}/6`))
    })

    for (const varighet of ['Ja', 'Nei']) {
        test(`Gjennomfører vernepliktig søknad med ${varighet.toLowerCase()} på tjenestens varighet`, async ({
            page,
        }) => {
            if (varighet === 'Ja') {
                await page.goto('/syk/sykepengesoknad?testperson=arbeidstaker')
                await page.getByRole('button', { name: 'Verktøy for testing' }).click()
                await page.getByRole('link', { name: 'Vernepliktig', exact: true }).click()
                await expect(page).toHaveURL(/testperson=vernepliktig/)
            } else {
                await page.goto('/syk/sykepengesoknad?testperson=vernepliktig')
            }

            await harSynligTittel(page, 'Søknader', 1)
            const soknad = page.locator(`a[href*="${soknadId}"]`)
            await expect(soknad).toBeVisible()
            await soknad.click()
            await expect(page).toHaveURL(new RegExp(`${soknadId}/1`))
            await checkViStolerPaDeg(page, true)

            await expect(page).toHaveURL(new RegExp(`${soknadId}/2`))
            await expect(page.getByText('Sykmeldt som: vernepliktig')).toBeVisible()
            await expect(page.getByText('Sykmeldt fra')).toBeHidden()
            await page.getByRole('radio', { name: 'Ja' }).click()
            await klikkGaVidere(page)

            await expect(page).toHaveURL(new RegExp(`${soknadId}/3`))
            await page.getByRole('radio', { name: 'Nei' }).click()
            await klikkGaVidere(page)

            await expect(page).toHaveURL(new RegExp(`${soknadId}/4`))
            await harSynligTittel(page, 'Tjenesten', 2)
            const tjenesteStart = page.getByRole('textbox', { name: 'Når startet du i tjenesten som vernepliktig?' })
            await tjenesteStart.fill('01.03.2020')
            const varighetSvar = page.getByRole('radio', { name: varighet })
            await klikkGaVidere(page, true)
            await expect(page.getByRole('link', { name: 'Du må svare på tjenestens varighet' })).toBeVisible()
            await varighetSvar.click()
            await validerAxeUtilityWrapper(page, test.info())
            await klikkGaVidere(page)

            await expect(page).toHaveURL(new RegExp(`${soknadId}/5`))
            await klikkTilbake(page)
            await expect(tjenesteStart).toHaveValue('01.03.2020')
            await expect(varighetSvar).toBeChecked()
            await klikkGaVidere(page)

            await expect(page).toHaveURL(new RegExp(`${soknadId}/5`))
            await harSynligTittel(page, 'Dimittering', 2)
            const dimittertDato = page.getByRole('textbox', { name: 'Når ble du dimittert fra tjenesten?' })
            await klikkGaVidere(page, true)
            await expect(page.getByRole('link', { name: 'Datoen følger ikke formatet dd.mm.åååå' })).toBeVisible()
            await dimittertDato.fill('01.04.2020')
            await validerAxeUtilityWrapper(page, test.info())
            await klikkGaVidere(page)

            await expect(page).toHaveURL(new RegExp(`${soknadId}/6`))
            await page.getByRole('radio', { name: 'Nei' }).click()
            await klikkGaVidere(page)

            await expect(page).toHaveURL(new RegExp(`${soknadId}/7`))
            await page.getByRole('radio', { name: 'Nei' }).click()
            await klikkGaVidere(page)

            await expect(page).toHaveURL(new RegExp(`${soknadId}/8`))
            await page.getByRole('radio', { name: 'Nei' }).click()
            await klikkGaVidere(page)

            await expect(page).toHaveURL(new RegExp(`${soknadId}/9`))
            await harSynligTittel(page, 'Oppsummering', 1)
            const oppsummering = page.getByRole('region', { name: 'Oppsummering fra søknaden' })
            await sporsmalOgSvar(oppsummering, 'Når startet du i tjenesten som vernepliktig?', '01.03.2020')
            await sporsmalOgSvar(oppsummering, 'Når ble du dimittert fra tjenesten?', '01.04.2020')
            await sporsmalOgSvar(oppsummering, 'Varer eller varte tjenesten mer enn 28 dager?', varighet)
            await validerAxeUtilityWrapper(page, test.info())

            await page.getByRole('button', { name: 'Send søknaden' }).click()
            await expect(page).toHaveURL(new RegExp(`/kvittering/${soknadId}`))
            await harSynligTittel(page, 'Søknaden er sendt', 2)
            await harSynligTittel(page, 'Nav behandler søknaden din', 3)
        })
    }
})
