import { RSKilde, RSKjentInntektskilde } from '../../../../types/rs-types/rs-kjenteinntektskilder'
import { deepcopyMedNyId } from '../../utils/deepcopy-med-ny-id'
import { flereInntektskilderGhost } from '../sporsmal/flere-inntektskilder-ghost'
import {
    naringsdrivendeNyIArbeidslivet,
    naringsdrivendeVarigEndring,
    naringsdrivendeVirksomhetenAvviklet,
} from '../sporsmal/naringsdrivende'
import { naringsdrivendeSoknad } from './naringsdrivende'

const ghostInntekter: RSKjentInntektskilde[] = [
    { navn: 'Ruter', orgnummer: '222', kilde: RSKilde.INNTEKTSKOMPONENTEN },
    { navn: 'Blomsterbutikken AS', orgnummer: '111', kilde: RSKilde.INNTEKTSKOMPONENTEN },
    {
        navn: 'Bensinstasjonen med det veldig lange navnet, Stavanger (ved det røde huset som ligger ved Shell)',
        orgnummer: '333',
        kilde: RSKilde.INNTEKTSKOMPONENTEN,
    },
]

const soknad = deepcopyMedNyId(naringsdrivendeSoknad, 'c1a5f746-d910-4f45-8c23-81e2c4f8a639')
soknad.sporsmal = soknad.sporsmal.map((sporsmal) =>
    sporsmal.tag === 'ANDRE_INNTEKTSKILDER_V2'
        ? flereInntektskilderGhost(soknad.fom, soknad.tom, ghostInntekter)
        : sporsmal,
)

const tilSluttIndex = soknad.sporsmal.findIndex((sporsmal) => sporsmal.tag === 'TIL_SLUTT')
soknad.sporsmal.splice(
    tilSluttIndex,
    0,
    naringsdrivendeVirksomhetenAvviklet(),
    naringsdrivendeNyIArbeidslivet(),
    naringsdrivendeVarigEndring(),
)

soknad.ghostInntekter = ghostInntekter

export const naringsdrivendeFlereInntektskilderGhost = soknad
