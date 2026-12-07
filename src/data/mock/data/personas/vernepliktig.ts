import type { Persona } from './personas'
import type { RSSoknad } from '../../../../types/rs-types/rs-soknad'
import type { Sykmelding } from '../../../../types/sykmelding'
import { arbeidsledig } from '../soknad/arbeidsledig'
import { arbeidsledig100Syk } from '../sykmeldinger'
import { ansvarserklaring } from '../sporsmal/ansvarserklaring'
import { arbeidUtenforNorge } from '../sporsmal/arbeid-utenfor-norge'
import andreInntektskilderV2 from '../sporsmal/andre-inntektskilder-v2'
import { friskmeldt } from '../sporsmal/friskmeldt'
import { oppholdUtenforEos } from '../sporsmal/opphold-utenfor-eos'
import { oppsummering } from '../sporsmal/oppsummering'
import { permisjonV2 } from '../sporsmal/permisjon-v2'
import { vernepliktigDimittertDato, vernepliktigTjeneste } from '../sporsmal/vernepliktig'

const fom = '2020-04-01'
const tom = '2020-04-24'

const vernepliktigSykmelding: Sykmelding = {
    ...arbeidsledig100Syk,
    id: 'ecd2148b-087e-46ae-95aa-f3a6e804e018',
    sykmeldingStatus: {
        ...arbeidsledig100Syk.sykmeldingStatus,
        statusEvent: 'BEKREFTET',
        sporsmalOgSvarListe: arbeidsledig100Syk.sykmeldingStatus.sporsmalOgSvarListe.map((sporsmalOgSvar) =>
            sporsmalOgSvar.shortName === 'ARBEIDSSITUASJON'
                ? {
                      ...sporsmalOgSvar,
                      svar: {
                          ...sporsmalOgSvar.svar,
                          svar: 'VERNEPLIKTIG',
                      },
                  }
                : sporsmalOgSvar,
        ),
    },
}

export const vernepliktigSoknad: RSSoknad = {
    ...arbeidsledig,
    id: '3559a636-1f91-4fa8-83d6-b6911fba9c0f',
    sykmeldingId: vernepliktigSykmelding.id,
    soknadstype: 'ANNET_ARBEIDSFORHOLD',
    status: 'NY',
    arbeidssituasjon: 'VERNEPLIKTIG',
    arbeidsgiver: null,
    forstegangssoknad: true,
    demoinfo: 'Vernepliktig med spørsmål om dimittering og tjenestetid',
    fom,
    tom,
    soknadPerioder: [{ ...arbeidsledig.soknadPerioder[0], fom, tom }],
    sporsmal: [
        ansvarserklaring(),
        friskmeldt({ fom, tom }),
        permisjonV2({ fom, tom }),
        vernepliktigTjeneste({ fom }),
        vernepliktigDimittertDato({ fom }),
        arbeidUtenforNorge(),
        andreInntektskilderV2(),
        oppholdUtenforEos({ fom, tom }),
        oppsummering(),
    ],
}

export const vernepliktigPerson: Persona = {
    soknader: [vernepliktigSoknad],
    sykmeldinger: [vernepliktigSykmelding],
    beskrivelse: 'Vernepliktig',
}
