import { RSSporsmal } from '../../../../types/rs-types/rs-sporsmal'

export const vernepliktigTjeneste = (): RSSporsmal => ({
    id: '1239b2b6-dfe5-4c54-866f-9f897310b73a',
    tag: 'VERNEPLIKTIG_TJENESTE_GRUPPE',
    sporsmalstekst: null,
    undertekst: null,
    svartype: 'GRUPPE_AV_UNDERSPORSMAL',
    min: null,
    max: null,
    kriterieForVisningAvUndersporsmal: null,
    svar: [],
    undersporsmal: [
        {
            id: '81d5c820-c441-4316-9116-a84c3d788b24',
            tag: 'VERNEPLIKTIG_TJENESTE_START_DATO',
            sporsmalstekst: 'Når startet du i tjenesten som vernepliktig?',
            undertekst: null,
            svartype: 'DATO',
            min: null,
            max: null,
            kriterieForVisningAvUndersporsmal: null,
            svar: [],
            undersporsmal: [],
        },
        {
            id: 'fc1b2f3c-6e9a-4f12-aebd-31243e8d7660',
            tag: 'VERNEPLIKTIG_TJENESTE_VARIGHET',
            sporsmalstekst: 'Varer eller varte tjenesten mer enn 28 dager?',
            undertekst: 'Svar ut fra planlagt lengde, også hvis du måtte avbryte.',
            svartype: 'JA_NEI',
            min: null,
            max: null,
            kriterieForVisningAvUndersporsmal: null,
            svar: [],
            undersporsmal: [],
        },
    ],
})

export const vernepliktigDimittertDato = (): RSSporsmal => ({
    id: '9cfb22bb-d7ee-40ab-81a2-42de5fb33408',
    tag: 'VERNEPLIKTIG_DIMITTERT_DATO',
    sporsmalstekst: 'Når ble du dimittert fra tjenesten?',
    undertekst:
        'Du kan få sykepenger fra og med dagen etter at du ble dimittert, også hvis det var midlertidig. Er du ikke dimittert ennå, kan du lagre søknaden og fortsette senere.',
    svartype: 'DATO',
    min: null,
    max: null,
    kriterieForVisningAvUndersporsmal: null,
    svar: [],
    undersporsmal: [],
})
