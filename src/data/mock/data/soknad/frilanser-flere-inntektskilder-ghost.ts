import { RSKilde, RSKjentInntektskilde } from '../../../../types/rs-types/rs-kjenteinntektskilder'
import { deepcopyMedNyId } from '../../utils/deepcopy-med-ny-id'
import { frilanser } from './frilanser'
import { flereInntektskilderGhost } from '../sporsmal/flere-inntektskilder-ghost'

const ghostInntekter: RSKjentInntektskilde[] = [
    { navn: 'Ruter', orgnummer: '222', kilde: RSKilde.INNTEKTSKOMPONENTEN },
    { navn: 'Blomsterbutikken AS', orgnummer: '111', kilde: RSKilde.INNTEKTSKOMPONENTEN },
    {
        navn: 'Bensinstasjonen med det veldig lange navnet, Stavanger (ved det røde huset som ligger ved Shell)',
        orgnummer: '333',
        kilde: RSKilde.INNTEKTSKOMPONENTEN,
    },
]

const soknad = deepcopyMedNyId(frilanser, '8d5fa75e-b13e-4ac4-b0e7-cc644647a2c8')
const arbeidUtenforNorge = soknad.sporsmal.find((sporsmal) => sporsmal.tag === 'ARBEID_UTENFOR_NORGE')

soknad.sporsmal = soknad.sporsmal
    .filter((sporsmal) => sporsmal.tag !== 'ARBEID_UTENFOR_NORGE')
    .map((sporsmal) =>
        sporsmal.tag === 'ANDRE_INNTEKTSKILDER_V2'
            ? flereInntektskilderGhost(soknad.fom, soknad.tom, ghostInntekter)
            : sporsmal,
    )

const ghostGruppeIndex = soknad.sporsmal.findIndex((sporsmal) => sporsmal.tag === 'FLERE_INNTEKTSKILDER_GRUPPE')
if (arbeidUtenforNorge) {
    soknad.sporsmal.splice(ghostGruppeIndex, 0, arbeidUtenforNorge)
}

soknad.ghostInntekter = ghostInntekter

export const frilanserFlereInntektskilderGhost = soknad
