import { RSSporsmal } from '../../../../types/rs-types/rs-sporsmal'
import { RSKilde, RSKjentInntektskilde } from '../../../../types/rs-types/rs-kjenteinntektskilder'
import andreInntektskilderV2 from './andre-inntektskilder-v2'
import { formatterPeriode } from './utils/backend-datoformat'

const defaultFom = '2020-04-01'
const defaultTom = '2020-05-24'
export const defaultGhostInntekter: RSKjentInntektskilde[] = [
    { navn: 'Ruter', orgnummer: '222', kilde: RSKilde.INNTEKTSKOMPONENTEN },
    { navn: 'Blomsterbutikken AS', orgnummer: '111', kilde: RSKilde.INNTEKTSKOMPONENTEN },
    {
        navn: 'Bensinstasjonen med det veldig lange navnet, Stavanger (ved det røde huset som ligger ved Shell)',
        orgnummer: '333',
        kilde: RSKilde.INNTEKTSKOMPONENTEN,
    },
]

export const flereInntektskilderGhost = (
    fom: string | null = defaultFom,
    tom: string | null = defaultTom,
    ghostInntekter: RSKjentInntektskilde[] = defaultGhostInntekter,
): RSSporsmal => {
    const effektivFom = fom ?? defaultFom
    const effektivTom = tom ?? defaultTom

    return {
        id: 'ee6a8e84-07c2-30c3-99d0-2aad85124123',
        tag: 'FLERE_INNTEKTSKILDER_GRUPPE',
        sporsmalstekst: null,
        undertekst: null,
        svartype: 'GRUPPE_AV_UNDERSPORSMAL',
        min: null,
        max: null,
        kriterieForVisningAvUndersporsmal: null,
        svar: [],
        undersporsmal: [
            {
                id: 'ee6a8e84-07c2-30c3-99d0-2aad85124867',
                tag: 'FLERE_INNTEKTSKILDER_GHOST',
                sporsmalstekst: `Har du jobbet noe mer i disse enn du vanligvis gjør, mens du var sykmeldt i perioden ${formatterPeriode(effektivFom, effektivTom)}?`,
                undertekst: null,
                svartype: 'JA_NEI',
                min: effektivFom,
                max: effektivTom,
                kriterieForVisningAvUndersporsmal: 'JA',
                svar: [],
                undersporsmal: [
                    {
                        id: '1566425',
                        tag: 'JOBBET_MER_I',
                        sporsmalstekst: 'Hvilke jobbet du mer i?',
                        undertekst: 'Du kan velge en eller flere.',
                        svartype: 'CHECKBOX_GRUPPE',
                        min: null,
                        max: null,
                        kriterieForVisningAvUndersporsmal: null,
                        svar: [],
                        undersporsmal: [
                            ...ghostInntekter.map((inntekt, index) => ({
                                id: `JOBBET_MER_I_VALG_${index}`,
                                tag: `JOBBET_MER_I_VALG${index}`,
                                sporsmalstekst: inntekt.navn,
                                undertekst: null,
                                svartype: 'CHECKBOX' as const,
                                min: null,
                                max: null,
                                kriterieForVisningAvUndersporsmal: 'CHECKED' as const,
                                svar: [],
                                undersporsmal: [],
                            })),
                        ],
                    },
                ],
            },
            andreInntektskilderV2(true),
        ],
    }
}
