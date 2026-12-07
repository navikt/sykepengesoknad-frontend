import { describe, expect, it } from 'vitest'

import { vernepliktigDimittertDato, vernepliktigTjeneste } from './vernepliktig'

describe('vernepliktig dato-grenser', () => {
    it('beregner grenser for tjenestestart og dimittering fra vanlig fom', () => {
        const tjeneste = vernepliktigTjeneste({ fom: '2020-04-01' })
        const dimittert = vernepliktigDimittertDato({ fom: '2020-04-01' })

        expect(tjeneste.undersporsmal[0].tag).toBe('VERNEPLIKTIG_TJENESTE_START_DATO')
        expect(dimittert.tag).toBe('VERNEPLIKTIG_DIMITTERT_DATO')
        expect([tjeneste.undersporsmal[0].min, tjeneste.undersporsmal[0].max]).toEqual(['2017-04-01', '2021-10-01'])
        expect([dimittert.min, dimittert.max]).toEqual(['2017-04-01', '2021-10-01'])
    })

    it('beregner dato-grenser riktig når fom er skuddårsdag', () => {
        const tjeneste = vernepliktigTjeneste({ fom: '2024-02-29' })
        const dimittert = vernepliktigDimittertDato({ fom: '2024-02-29' })

        expect([tjeneste.undersporsmal[0].min, tjeneste.undersporsmal[0].max]).toEqual(['2021-02-28', '2025-08-28'])
        expect([dimittert.min, dimittert.max]).toEqual(['2021-02-28', '2025-08-28'])
    })
})
