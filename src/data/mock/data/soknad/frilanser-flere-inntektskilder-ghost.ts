import { deepcopyMedNyId } from '../../utils/deepcopy-med-ny-id'
import { defaultGhostInntekter, flereInntektskilderGhost } from '../sporsmal/flere-inntektskilder-ghost'
import { frilanser } from './frilanser'

const soknad = deepcopyMedNyId(frilanser, '8d5fa75e-b13e-4ac4-b0e7-cc644647a2c8')
const arbeidUtenforNorge = soknad.sporsmal.find((sporsmal) => sporsmal.tag === 'ARBEID_UTENFOR_NORGE')

soknad.sporsmal = soknad.sporsmal
    .filter((sporsmal) => sporsmal.tag !== 'ARBEID_UTENFOR_NORGE')
    .map((sporsmal) =>
        sporsmal.tag === 'ANDRE_INNTEKTSKILDER_V2'
            ? flereInntektskilderGhost(soknad.fom, soknad.tom, defaultGhostInntekter)
            : sporsmal,
    )

const ghostGruppeIndex = soknad.sporsmal.findIndex((sporsmal) => sporsmal.tag === 'FLERE_INNTEKTSKILDER_GRUPPE')
if (arbeidUtenforNorge) {
    soknad.sporsmal.splice(ghostGruppeIndex, 0, arbeidUtenforNorge)
}

soknad.ghostInntekter = defaultGhostInntekter

export const frilanserFlereInntektskilderGhost = soknad
