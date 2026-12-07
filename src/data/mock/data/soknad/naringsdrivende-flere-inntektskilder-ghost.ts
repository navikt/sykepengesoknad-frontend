import { deepcopyMedNyId } from '../../utils/deepcopy-med-ny-id'
import { defaultGhostInntekter, flereInntektskilderGhost } from '../sporsmal/flere-inntektskilder-ghost'
import {
    naringsdrivendeNyIArbeidslivet,
    naringsdrivendeVarigEndring,
    naringsdrivendeVirksomhetenAvviklet,
} from '../sporsmal/naringsdrivende'
import { naringsdrivendeSoknad } from './naringsdrivende'

const soknad = deepcopyMedNyId(naringsdrivendeSoknad, 'c1a5f746-d910-4f45-8c23-81e2c4f8a639')
soknad.sporsmal = soknad.sporsmal.map((sporsmal) =>
    sporsmal.tag === 'ANDRE_INNTEKTSKILDER_V2'
        ? flereInntektskilderGhost(soknad.fom, soknad.tom, defaultGhostInntekter)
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

soknad.ghostInntekter = defaultGhostInntekter

export const naringsdrivendeFlereInntektskilderGhost = soknad
