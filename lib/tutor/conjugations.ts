export type ConjugationJob =
  | "present"
  | "preterite"
  | "imperfect"
  | "future"
  | "conditional"
  | "subjunctive"
  | "imperfect-subjunctive"
  | "commands"
  | "negative-command"
  | "infinitive"
  | "gerund"
  | "participle"

export interface ConjugationRow {
  person: string
  form: string
}

export interface ConjugationTableData {
  verbId: string
  job: ConjugationJob
  title: string
  rows: ConjugationRow[]
}

const PERSONS = ["yo", "tú", "él / ella / usted", "nosotros", "ellos / ellas / ustedes"]
const COMMAND_PERSONS = ["tú", "usted", "nosotros", "ustedes"]
const TENSE_JOB =
  /-(infinitive|preterite|imperfect|future|conditional|gerund|participle|subjunctive|imperfect-subjunctive|commands|negative-command)$/

const JOB_TITLE: Record<ConjugationJob, string> = {
  present: "Present",
  preterite: "Preterite",
  imperfect: "Imperfect",
  future: "Future",
  conditional: "Conditional",
  subjunctive: "Present subjunctive",
  "imperfect-subjunctive": "Imperfect subjunctive",
  commands: "Affirmative commands",
  "negative-command": "Negative commands",
  infinitive: "Infinitive",
  gerund: "Gerund",
  participle: "Past participle",
}

type Forms = [string, string, string, string, string]
type CommandForms = [string, string, string, string]

interface VerbForms {
  infinitive: string
  gerund: string
  participle: string
  present: Forms
  preterite: Forms
  imperfect: Forms
  future: Forms
  conditional: Forms
  subjunctive: Forms
  imperfectSubjunctive: Forms
  commands: CommandForms
  negativeCommands: CommandForms
  skipCommands?: boolean
}

function five(yo: string, tu: string, el: string, nos: string, ellos: string): Forms {
  return [yo, tu, el, nos, ellos]
}

function cmds(tu: string, usted: string, nos: string, ustedes: string): CommandForms {
  return [tu, usted, nos, ustedes]
}

function regular(infinitive: string): VerbForms {
  const reflexive = infinitive.slice(-2) === "se"
  const base = reflexive ? infinitive.slice(0, -2) : infinitive
  const ending = base.slice(-2)
  const stem = base.slice(0, -2)
  const yoPresent =
    ending === "ar" || ending === "er" || ending === "ir"
      ? stem.slice(-1) === "g" && (ending === "er" || ending === "ir")
        ? stem.slice(0, -1) + "jo"
        : stem.slice(-2) === "c" + ending.charAt(0) || /[aeiouáéíóú]c$/.test(stem)
          ? stem.slice(0, -1) + "zco"
          : stem + "o"
      : stem + "o"
  const present =
    ending === "ar"
      ? five(yoPresent, stem + "as", stem + "a", stem + "amos", stem + "an")
      : ending === "er"
        ? five(yoPresent, stem + "es", stem + "e", stem + "emos", stem + "en")
        : five(yoPresent, stem + "es", stem + "e", stem + "imos", stem + "en")
  const yoPreterite =
    ending === "ar"
      ? stem.slice(-1) === "c"
        ? stem.slice(0, -1) + "qué"
        : stem.slice(-1) === "g"
          ? stem.slice(0, -1) + "gué"
          : stem.slice(-1) === "z"
            ? stem.slice(0, -1) + "cé"
            : stem + "é"
      : stem + "í"
  const preterite =
    ending === "ar"
      ? five(yoPreterite, stem + "aste", stem + "ó", stem + "amos", stem + "aron")
      : five(yoPreterite, stem + "iste", stem + "ió", stem + "imos", stem + "ieron")
  const imperfect =
    ending === "ar"
      ? five(stem + "aba", stem + "abas", stem + "aba", stem + "ábamos", stem + "aban")
      : five(stem + "ía", stem + "ías", stem + "ía", stem + "íamos", stem + "ían")
  const future = five(base + "é", base + "ás", base + "á", base + "emos", base + "án")
  const conditional = five(base + "ía", base + "ías", base + "ía", base + "íamos", base + "ían")
  const subStem =
    ending === "ar"
      ? stem.slice(-1) === "c"
        ? stem.slice(0, -1) + "qu"
        : stem.slice(-1) === "g"
          ? stem.slice(0, -1) + "gu"
          : stem.slice(-1) === "z"
            ? stem.slice(0, -1) + "c"
            : stem
      : stem.slice(-1) === "g" && (ending === "er" || ending === "ir")
        ? stem.slice(0, -1) + "j"
        : /[aeiouáéíóú]c$/.test(stem)
          ? stem.slice(0, -1) + "zc"
          : stem
  const subjunctive =
    ending === "ar"
      ? five(subStem + "e", subStem + "es", subStem + "e", subStem + "emos", subStem + "en")
      : five(subStem + "a", subStem + "as", subStem + "a", subStem + "amos", subStem + "an")
  const ra = preterite[4].slice(0, -3)
  const imperfectSubjunctive = five(ra + "ra", ra + "ras", ra + "ra", ra + "ramos", ra + "ran")
  const forms: VerbForms = {
    infinitive: infinitive,
    gerund: ending === "ar" ? stem + "ando" : stem + "iendo",
    participle: ending === "ar" ? stem + "ado" : stem + "ido",
    present: present,
    preterite: preterite,
    imperfect: imperfect,
    future: future,
    conditional: conditional,
    subjunctive: subjunctive,
    imperfectSubjunctive: imperfectSubjunctive,
    commands: cmds(present[2], subjunctive[2], subjunctive[3], subjunctive[4]),
    negativeCommands: cmds("no " + subjunctive[1], "no " + subjunctive[2], "no " + subjunctive[3], "no " + subjunctive[4]),
  }
  return reflexive ? reflexivize(forms) : forms
}

function reflexivize(forms: VerbForms): VerbForms {
  function add(list: Forms): Forms {
    return five("me " + list[0], "te " + list[1], "se " + list[2], "nos " + list[3], "se " + list[4])
  }
  const bareNos = forms.commands[2]
  return {
    infinitive: forms.infinitive,
    gerund: forms.gerund + (forms.gerund.slice(-4) === "ando" || forms.gerund.slice(-5) === "iendo" ? "" : ""),
    participle: forms.participle,
    present: add(forms.present),
    preterite: add(forms.preterite),
    imperfect: add(forms.imperfect),
    future: add(forms.future),
    conditional: add(forms.conditional),
    subjunctive: add(forms.subjunctive),
    imperfectSubjunctive: add(forms.imperfectSubjunctive),
    commands: cmds(forms.commands[0] + "te", "se " + forms.subjunctive[2], bareNos.replace(/s$/, "") + "nos", "se " + forms.subjunctive[4]),
    negativeCommands: cmds(
      "no te " + forms.subjunctive[1],
      "no se " + forms.subjunctive[2],
      "no nos " + forms.subjunctive[3],
      "no se " + forms.subjunctive[4]
    ),
    skipCommands: forms.skipCommands,
  }
}

function irregular(partial: Partial<VerbForms> & { infinitive: string }): VerbForms {
  const base = regular(partial.infinitive)
  return {
    infinitive: partial.infinitive,
    gerund: partial.gerund || base.gerund,
    participle: partial.participle || base.participle,
    present: partial.present || base.present,
    preterite: partial.preterite || base.preterite,
    imperfect: partial.imperfect || base.imperfect,
    future: partial.future || base.future,
    conditional: partial.conditional || base.conditional,
    subjunctive: partial.subjunctive || base.subjunctive,
    imperfectSubjunctive: partial.imperfectSubjunctive || base.imperfectSubjunctive,
    commands: partial.commands || base.commands,
    negativeCommands: partial.negativeCommands || base.negativeCommands,
    skipCommands: partial.skipCommands,
  }
}

const VERBS: Record<string, VerbForms> = {
  ser: irregular({
    infinitive: "ser",
    gerund: "siendo",
    participle: "sido",
    present: five("soy", "eres", "es", "somos", "son"),
    preterite: five("fui", "fuiste", "fue", "fuimos", "fueron"),
    imperfect: five("era", "eras", "era", "éramos", "eran"),
    future: five("seré", "serás", "será", "seremos", "serán"),
    conditional: five("sería", "serías", "sería", "seríamos", "serían"),
    subjunctive: five("sea", "seas", "sea", "seamos", "sean"),
    imperfectSubjunctive: five("fuera", "fueras", "fuera", "fuéramos", "fueran"),
    commands: cmds("sé", "sea", "seamos", "sean"),
    negativeCommands: cmds("no seas", "no sea", "no seamos", "no sean"),
  }),
  estar: irregular({
    infinitive: "estar",
    present: five("estoy", "estás", "está", "estamos", "están"),
    preterite: five("estuve", "estuviste", "estuvo", "estuvimos", "estuvieron"),
    subjunctive: five("esté", "estés", "esté", "estemos", "estén"),
    imperfectSubjunctive: five("estuviera", "estuvieras", "estuviera", "estuviéramos", "estuvieran"),
    commands: cmds("está", "esté", "estemos", "estén"),
    negativeCommands: cmds("no estés", "no esté", "no estemos", "no estén"),
  }),
  hay: irregular({
    infinitive: "haber",
    gerund: "habiendo",
    participle: "habido",
    present: five("he", "has", "hay", "hemos", "han"),
    preterite: five("hube", "hubiste", "hubo", "hubimos", "hubieron"),
    imperfect: five("había", "habías", "había", "habíamos", "habían"),
    future: five("habré", "habrás", "habrá", "habremos", "habrán"),
    conditional: five("habría", "habrías", "habría", "habríamos", "habrían"),
    subjunctive: five("haya", "hayas", "haya", "hayamos", "hayan"),
    imperfectSubjunctive: five("hubiera", "hubieras", "hubiera", "hubiéramos", "hubieran"),
    skipCommands: true,
  }),
  tener: irregular({
    infinitive: "tener",
    present: five("tengo", "tienes", "tiene", "tenemos", "tienen"),
    preterite: five("tuve", "tuviste", "tuvo", "tuvimos", "tuvieron"),
    future: five("tendré", "tendrás", "tendrá", "tendremos", "tendrán"),
    conditional: five("tendría", "tendrías", "tendría", "tendríamos", "tendrían"),
    subjunctive: five("tenga", "tengas", "tenga", "tengamos", "tengan"),
    imperfectSubjunctive: five("tuviera", "tuvieras", "tuviera", "tuviéramos", "tuvieran"),
    commands: cmds("ten", "tenga", "tengamos", "tengan"),
    negativeCommands: cmds("no tengas", "no tenga", "no tengamos", "no tengan"),
  }),
  dar: irregular({
    infinitive: "dar",
    present: five("doy", "das", "da", "damos", "dan"),
    preterite: five("di", "diste", "dio", "dimos", "dieron"),
    subjunctive: five("dé", "des", "dé", "demos", "den"),
    imperfectSubjunctive: five("diera", "dieras", "diera", "diéramos", "dieran"),
    commands: cmds("da", "dé", "demos", "den"),
    negativeCommands: cmds("no des", "no dé", "no demos", "no den"),
  }),
  ver: irregular({
    infinitive: "ver",
    participle: "visto",
    present: five("veo", "ves", "ve", "vemos", "ven"),
    imperfect: five("veía", "veías", "veía", "veíamos", "veían"),
    subjunctive: five("vea", "veas", "vea", "veamos", "vean"),
    commands: cmds("ve", "vea", "veamos", "vean"),
    negativeCommands: cmds("no veas", "no vea", "no veamos", "no vean"),
  }),
  venir: irregular({
    infinitive: "venir",
    gerund: "viniendo",
    present: five("vengo", "vienes", "viene", "venimos", "vienen"),
    preterite: five("vine", "viniste", "vino", "vinimos", "vinieron"),
    future: five("vendré", "vendrás", "vendrá", "vendremos", "vendrán"),
    conditional: five("vendría", "vendrías", "vendría", "vendríamos", "vendrían"),
    subjunctive: five("venga", "vengas", "venga", "vengamos", "vengan"),
    imperfectSubjunctive: five("viniera", "vinieras", "viniera", "viniéramos", "vinieran"),
    commands: cmds("ven", "venga", "vengamos", "vengan"),
    negativeCommands: cmds("no vengas", "no venga", "no vengamos", "no vengan"),
  }),
  saber: irregular({
    infinitive: "saber",
    present: five("sé", "sabes", "sabe", "sabemos", "saben"),
    preterite: five("supe", "supiste", "supo", "supimos", "supieron"),
    future: five("sabré", "sabrás", "sabrá", "sabremos", "sabrán"),
    conditional: five("sabría", "sabrías", "sabría", "sabríamos", "sabrían"),
    subjunctive: five("sepa", "sepas", "sepa", "sepamos", "sepan"),
    imperfectSubjunctive: five("supiera", "supieras", "supiera", "supiéramos", "supieran"),
    commands: cmds("sabe", "sepa", "sepamos", "sepan"),
    negativeCommands: cmds("no sepas", "no sepa", "no sepamos", "no sepan"),
  }),
  ir: irregular({
    infinitive: "ir",
    gerund: "yendo",
    present: five("voy", "vas", "va", "vamos", "van"),
    preterite: five("fui", "fuiste", "fue", "fuimos", "fueron"),
    imperfect: five("iba", "ibas", "iba", "íbamos", "iban"),
    subjunctive: five("vaya", "vayas", "vaya", "vayamos", "vayan"),
    imperfectSubjunctive: five("fuera", "fueras", "fuera", "fuéramos", "fueran"),
    commands: cmds("ve", "vaya", "vamos", "vayan"),
    negativeCommands: cmds("no vayas", "no vaya", "no vayamos", "no vayan"),
  }),
  hacer: irregular({
    infinitive: "hacer",
    participle: "hecho",
    present: five("hago", "haces", "hace", "hacemos", "hacen"),
    preterite: five("hice", "hiciste", "hizo", "hicimos", "hicieron"),
    future: five("haré", "harás", "hará", "haremos", "harán"),
    conditional: five("haría", "harías", "haría", "haríamos", "harían"),
    subjunctive: five("haga", "hagas", "haga", "hagamos", "hagan"),
    imperfectSubjunctive: five("hiciera", "hicieras", "hiciera", "hiciéramos", "hicieran"),
    commands: cmds("haz", "haga", "hagamos", "hagan"),
    negativeCommands: cmds("no hagas", "no haga", "no hagamos", "no hagan"),
  }),
  poder: irregular({
    infinitive: "poder",
    gerund: "pudiendo",
    present: five("puedo", "puedes", "puede", "podemos", "pueden"),
    preterite: five("pude", "pudiste", "pudo", "pudimos", "pudieron"),
    future: five("podré", "podrás", "podrá", "podremos", "podrán"),
    conditional: five("podría", "podrías", "podría", "podríamos", "podrían"),
    subjunctive: five("pueda", "puedas", "pueda", "podamos", "puedan"),
    imperfectSubjunctive: five("pudiera", "pudieras", "pudiera", "pudiéramos", "pudieran"),
    skipCommands: true,
  }),
  querer: irregular({
    infinitive: "querer",
    present: five("quiero", "quieres", "quiere", "queremos", "quieren"),
    preterite: five("quise", "quisiste", "quiso", "quisimos", "quisieron"),
    future: five("querré", "querrás", "querrá", "querremos", "querrán"),
    conditional: five("querría", "querrías", "querría", "querríamos", "querrían"),
    subjunctive: five("quiera", "quieras", "quiera", "queramos", "quieran"),
    imperfectSubjunctive: five("quisiera", "quisieras", "quisiera", "quisiéramos", "quisieran"),
    commands: cmds("quiere", "quiera", "queramos", "quieran"),
    negativeCommands: cmds("no quieras", "no quiera", "no queramos", "no quieran"),
  }),
  gustar: irregular({ infinitive: "gustar", skipCommands: true }),
  doler: irregular({
    infinitive: "doler",
    present: five("duelo", "dueles", "duele", "dolemos", "duelen"),
    subjunctive: five("duela", "duelas", "duela", "dolamos", "duelan"),
    commands: cmds("duele", "duela", "dolamos", "duelan"),
    negativeCommands: cmds("no duelas", "no duela", "no dolamos", "no duelan"),
    skipCommands: true,
  }),
  decir: irregular({
    infinitive: "decir",
    gerund: "diciendo",
    participle: "dicho",
    present: five("digo", "dices", "dice", "decimos", "dicen"),
    preterite: five("dije", "dijiste", "dijo", "dijimos", "dijeron"),
    future: five("diré", "dirás", "dirá", "diremos", "dirán"),
    conditional: five("diría", "dirías", "diría", "diríamos", "dirían"),
    subjunctive: five("diga", "digas", "diga", "digamos", "digan"),
    imperfectSubjunctive: five("dijera", "dijeras", "dijera", "dijéramos", "dijeran"),
    commands: cmds("di", "diga", "digamos", "digan"),
    negativeCommands: cmds("no digas", "no diga", "no digamos", "no digan"),
  }),
  poner: irregular({
    infinitive: "poner",
    participle: "puesto",
    present: five("pongo", "pones", "pone", "ponemos", "ponen"),
    preterite: five("puse", "pusiste", "puso", "pusimos", "pusieron"),
    future: five("pondré", "pondrás", "pondrá", "pondremos", "pondrán"),
    conditional: five("pondría", "pondrías", "pondría", "pondríamos", "pondrían"),
    subjunctive: five("ponga", "pongas", "ponga", "pongamos", "pongan"),
    imperfectSubjunctive: five("pusiera", "pusieras", "pusiera", "pusiéramos", "pusieran"),
    commands: cmds("pon", "ponga", "pongamos", "pongan"),
    negativeCommands: cmds("no pongas", "no ponga", "no pongamos", "no pongan"),
  }),
  salir: irregular({
    infinitive: "salir",
    present: five("salgo", "sales", "sale", "salimos", "salen"),
    future: five("saldré", "saldrás", "saldrá", "saldremos", "saldrán"),
    conditional: five("saldría", "saldrías", "saldría", "saldríamos", "saldrían"),
    subjunctive: five("salga", "salgas", "salga", "salgamos", "salgan"),
    commands: cmds("sal", "salga", "salgamos", "salgan"),
    negativeCommands: cmds("no salgas", "no salga", "no salgamos", "no salgan"),
  }),
  seguir: irregular({
    infinitive: "seguir",
    gerund: "siguiendo",
    present: five("sigo", "sigues", "sigue", "seguimos", "siguen"),
    preterite: five("seguí", "seguiste", "siguió", "seguimos", "siguieron"),
    subjunctive: five("siga", "sigas", "siga", "sigamos", "sigan"),
    imperfectSubjunctive: five("siguiera", "siguieras", "siguiera", "siguiéramos", "siguieran"),
    commands: cmds("sigue", "siga", "sigamos", "sigan"),
    negativeCommands: cmds("no sigas", "no siga", "no sigamos", "no sigan"),
  }),
  encontrar: irregular({
    infinitive: "encontrar",
    present: five("encuentro", "encuentras", "encuentra", "encontramos", "encuentran"),
    subjunctive: five("encuentre", "encuentres", "encuentre", "encontremos", "encuentren"),
    commands: cmds("encuentra", "encuentre", "encontremos", "encuentren"),
    negativeCommands: cmds("no encuentres", "no encuentre", "no encontremos", "no encuentren"),
  }),
  perder: irregular({
    infinitive: "perder",
    present: five("pierdo", "pierdes", "pierde", "perdemos", "pierden"),
    subjunctive: five("pierda", "pierdas", "pierda", "perdamos", "pierdan"),
    commands: cmds("pierde", "pierda", "perdamos", "pierdan"),
    negativeCommands: cmds("no pierdas", "no pierda", "no perdamos", "no pierdan"),
  }),
  costar: irregular({
    infinitive: "costar",
    present: five("cuesto", "cuestas", "cuesta", "costamos", "cuestan"),
    subjunctive: five("cueste", "cuestes", "cueste", "costemos", "cuesten"),
    commands: cmds("cuesta", "cueste", "costemos", "cuesten"),
    negativeCommands: cmds("no cuestes", "no cueste", "no costemos", "no cuesten"),
  }),
  buscar: irregular({
    infinitive: "buscar",
    preterite: five("busqué", "buscaste", "buscó", "buscamos", "buscaron"),
    subjunctive: five("busque", "busques", "busque", "busquemos", "busquen"),
    commands: cmds("busca", "busque", "busquemos", "busquen"),
    negativeCommands: cmds("no busques", "no busque", "no busquemos", "no busquen"),
  }),
  reconocer: irregular({
    infinitive: "reconocer",
    present: five("reconozco", "reconoces", "reconoce", "reconocemos", "reconocen"),
    subjunctive: five("reconozca", "reconozcas", "reconozca", "reconozcamos", "reconozcan"),
    commands: cmds("reconoce", "reconozca", "reconozcamos", "reconozcan"),
    negativeCommands: cmds("no reconozcas", "no reconozca", "no reconozcamos", "no reconozcan"),
  }),
  parecer: irregular({
    infinitive: "parecer",
    present: five("parezco", "pareces", "parece", "parecemos", "parecen"),
    subjunctive: five("parezca", "parezcas", "parezca", "parezcamos", "parezcan"),
    commands: cmds("parece", "parezca", "parezcamos", "parezcan"),
    negativeCommands: cmds("no parezcas", "no parezca", "no parezcamos", "no parezcan"),
  }),
  pedir: irregular({
    infinitive: "pedir",
    gerund: "pidiendo",
    present: five("pido", "pides", "pide", "pedimos", "piden"),
    preterite: five("pedí", "pediste", "pidió", "pedimos", "pidieron"),
    subjunctive: five("pida", "pidas", "pida", "pidamos", "pidan"),
    imperfectSubjunctive: five("pidiera", "pidieras", "pidiera", "pidiéramos", "pidieran"),
    commands: cmds("pide", "pida", "pidamos", "pidan"),
    negativeCommands: cmds("no pidas", "no pida", "no pidamos", "no pidan"),
  }),
  preferir: irregular({
    infinitive: "preferir",
    gerund: "prefiriendo",
    present: five("prefiero", "prefieres", "prefiere", "preferimos", "prefieren"),
    preterite: five("preferí", "preferiste", "prefirió", "preferimos", "prefirieron"),
    subjunctive: five("prefiera", "prefieras", "prefiera", "prefiramos", "prefieran"),
    imperfectSubjunctive: five("prefiriera", "prefirieras", "prefiriera", "prefiriéramos", "prefirieran"),
    commands: cmds("prefiere", "prefiera", "prefiramos", "prefieran"),
    negativeCommands: cmds("no prefieras", "no prefiera", "no prefiramos", "no prefieran"),
  }),
  dormir: irregular({
    infinitive: "dormir",
    gerund: "durmiendo",
    present: five("duermo", "duermes", "duerme", "dormimos", "duermen"),
    preterite: five("dormí", "dormiste", "durmió", "dormimos", "durmieron"),
    subjunctive: five("duerma", "duermas", "duerma", "durmamos", "duerman"),
    imperfectSubjunctive: five("durmiera", "durmieras", "durmiera", "durmiéramos", "durmieran"),
    commands: cmds("duerme", "duerma", "durmamos", "duerman"),
    negativeCommands: cmds("no duermas", "no duerma", "no durmamos", "no duerman"),
  }),
  pensar: irregular({
    infinitive: "pensar",
    present: five("pienso", "piensas", "piensa", "pensamos", "piensan"),
    subjunctive: five("piense", "pienses", "piense", "pensemos", "piensen"),
    commands: cmds("piensa", "piense", "pensemos", "piensen"),
    negativeCommands: cmds("no pienses", "no piense", "no pensemos", "no piensen"),
  }),
  empezar: irregular({
    infinitive: "empezar",
    present: five("empiezo", "empiezas", "empieza", "empezamos", "empiezan"),
    preterite: five("empecé", "empezaste", "empezó", "empezamos", "empezaron"),
    subjunctive: five("empiece", "empieces", "empiece", "empecemos", "empiecen"),
    commands: cmds("empieza", "empiece", "empecemos", "empiecen"),
    negativeCommands: cmds("no empieces", "no empiece", "no empecemos", "no empiecen"),
  }),
  volver: irregular({
    infinitive: "volver",
    participle: "vuelto",
    present: five("vuelvo", "vuelves", "vuelve", "volvemos", "vuelven"),
    subjunctive: five("vuelva", "vuelvas", "vuelva", "volvamos", "vuelvan"),
    commands: cmds("vuelve", "vuelva", "volvamos", "vuelvan"),
    negativeCommands: cmds("no vuelvas", "no vuelva", "no volvamos", "no vuelvan"),
  }),
  cerrar: irregular({
    infinitive: "cerrar",
    present: five("cierro", "cierras", "cierra", "cerramos", "cierran"),
    subjunctive: five("cierre", "cierres", "cierre", "cerremos", "cierren"),
    commands: cmds("cierra", "cierre", "cerremos", "cierren"),
    negativeCommands: cmds("no cierres", "no cierre", "no cerremos", "no cierren"),
  }),
  jugar: irregular({
    infinitive: "jugar",
    present: five("juego", "juegas", "juega", "jugamos", "juegan"),
    preterite: five("jugué", "jugaste", "jugó", "jugamos", "jugaron"),
    subjunctive: five("juegue", "juegues", "juegue", "juguemos", "jueguen"),
    commands: cmds("juega", "juegue", "juguemos", "jueguen"),
    negativeCommands: cmds("no juegues", "no juegue", "no juguemos", "no jueguen"),
  }),
  marcar: irregular({
    infinitive: "marcar",
    preterite: five("marqué", "marcaste", "marcó", "marcamos", "marcaron"),
    subjunctive: five("marque", "marques", "marque", "marquemos", "marquen"),
    commands: cmds("marca", "marque", "marquemos", "marquen"),
    negativeCommands: cmds("no marques", "no marque", "no marquemos", "no marquen"),
  }),
}

function verbForms(verbId: string): VerbForms | null {
  if (VERBS[verbId]) return VERBS[verbId]
  if (verbId === "verse") {
    return reflexivize(
      irregular({
        infinitive: "ver",
        participle: "visto",
        present: five("veo", "ves", "ve", "vemos", "ven"),
        imperfect: five("veía", "veías", "veía", "veíamos", "veían"),
        subjunctive: five("vea", "veas", "vea", "veamos", "vean"),
        commands: cmds("ve", "vea", "veamos", "vean"),
        negativeCommands: cmds("no veas", "no vea", "no veamos", "no vean"),
      })
    )
  }
  if (verbId === "ponerse") return reflexivize(VERBS.poner)
  if (verbId === "mudarse") return regular("mudarse")
  if (verbId === "apartar") return regular("apartar")
  if (verbId === "reservar") return regular("reservar")
  if (verbId === "madrugar") {
    return irregular({
      infinitive: "madrugar",
      preterite: five("madrugué", "madrugaste", "madrugó", "madrugamos", "madrugaron"),
      subjunctive: five("madrugue", "madrugues", "madrugue", "madruguemos", "madruguen"),
      commands: cmds("madruga", "madrugue", "madruguemos", "madruguen"),
      negativeCommands: cmds("no madrugues", "no madrugue", "no madruguemos", "no madruguen"),
    })
  }
  if (verbId === "decidir") return regular("decidir")
  if (verbId === "intentar") return regular("intentar")
  if (verbId === "extranar" || verbId === "extrañar") return regular("extrañar")
  if (verbId === "enojarse") return regular("enojarse")
  if (verbId === "desear") return regular("desear")
  if (verbId === "mirar") return regular("mirar")
  if (verbId === "escuchar") return regular("escuchar")
  if (verbId === "entrar") return regular("entrar")
  if (verbId === "ayudar") return regular("ayudar")
  if (verbId === "comprar") return regular("comprar")
  if (verbId === "comer") return regular("comer")
  if (verbId === "deber") return regular("deber")
  if (verbId === "necesitar") return regular("necesitar")
  if (verbId === "quedar") return regular("quedar")
  if (verbId === "fallar") return regular("fallar")
  if (verbId === "contestar") return regular("contestar")
  if (verbId === "rendirse") {
    return reflexivize(
      irregular({
        infinitive: "rendir",
        gerund: "rindiendo",
        present: five("rindo", "rindes", "rinde", "rendimos", "rinden"),
        preterite: five("rendí", "rendiste", "rindió", "rendimos", "rindieron"),
        subjunctive: five("rinda", "rindas", "rinda", "rindamos", "rindan"),
        imperfectSubjunctive: five("rindiera", "rindieras", "rindiera", "rindiéramos", "rindieran"),
        commands: cmds("rinde", "rinda", "rindamos", "rindan"),
        negativeCommands: cmds("no rindas", "no rinda", "no rindamos", "no rindan"),
      })
    )
  }
  if (verbId === "volverse") {
    return reflexivize(
      irregular({
        infinitive: "volver",
        participle: "vuelto",
        present: five("vuelvo", "vuelves", "vuelve", "volvemos", "vuelven"),
        subjunctive: five("vuelva", "vuelvas", "vuelva", "volvamos", "vuelvan"),
        commands: cmds("vuelve", "vuelva", "volvamos", "vuelvan"),
        negativeCommands: cmds("no vuelvas", "no vuelva", "no volvamos", "no vuelvan"),
      })
    )
  }
  if (verbId === "hacerse") return reflexivize(VERBS.hacer)
  if (verbId === "cerrarse") {
    return reflexivize(
      irregular({
        infinitive: "cerrar",
        present: five("cierro", "cierras", "cierra", "cerramos", "cierran"),
        subjunctive: five("cierre", "cierres", "cierre", "cerremos", "cierren"),
        commands: cmds("cierra", "cierre", "cerremos", "cierren"),
        negativeCommands: cmds("no cierres", "no cierre", "no cerremos", "no cierren"),
      })
    )
  }
  if (verbId === "arrepentirse") {
    return reflexivize(
      irregular({
        infinitive: "arrepentir",
        gerund: "arrepintiendo",
        present: five("arrepiento", "arrepientes", "arrepiente", "arrepentimos", "arrepienten"),
        preterite: five("arrepentí", "arrepentiste", "arrepintió", "arrepentimos", "arrepintieron"),
        subjunctive: five("arrepienta", "arrepientas", "arrepienta", "arrepintamos", "arrepientan"),
        imperfectSubjunctive: five("arrepintiera", "arrepintieras", "arrepintiera", "arrepintiéramos", "arrepintieran"),
        commands: cmds("arrepiente", "arrepienta", "arrepintamos", "arrepientan"),
        negativeCommands: cmds("no arrepientas", "no arrepienta", "no arrepintamos", "no arrepientan"),
      })
    )
  }
  return null
}

export function verbIdForConcept(conceptId: string): string | null {
  if (conceptId === "haya") return "hay"
  if (verbForms(conceptId)) return conceptId
  const match = conceptId.match(TENSE_JOB)
  if (!match) return null
  const parent = conceptId.slice(0, conceptId.length - match[0].length)
  return verbForms(parent) ? parent : null
}

export function jobForConcept(conceptId: string): ConjugationJob | null {
  if (conceptId === "haya") return "subjunctive"
  if (verbForms(conceptId)) return "present"
  const match = conceptId.match(TENSE_JOB)
  if (!match) return null
  return match[1] as ConjugationJob
}

function rowsFor(forms: VerbForms, job: ConjugationJob): ConjugationRow[] {
  if (job === "infinitive") return [{ person: "infinitive", form: forms.infinitive }]
  if (job === "gerund") return [{ person: "gerund", form: forms.gerund }]
  if (job === "participle") return [{ person: "participle", form: forms.participle }]
  if (job === "commands" || job === "negative-command") {
    if (forms.skipCommands) return []
    const list = job === "commands" ? forms.commands : forms.negativeCommands
    return COMMAND_PERSONS.map(function (person, index) {
      return { person: person, form: list[index] }
    })
  }
  const list =
    job === "present"
      ? forms.present
      : job === "preterite"
        ? forms.preterite
        : job === "imperfect"
          ? forms.imperfect
          : job === "future"
            ? forms.future
            : job === "conditional"
              ? forms.conditional
              : job === "subjunctive"
                ? forms.subjunctive
                : forms.imperfectSubjunctive
  if (forms.infinitive === "haber" && job === "present") {
    return [
      { person: "impersonal", form: "hay" },
      { person: "yo", form: "he" },
      { person: "tú", form: "has" },
      { person: "él / ella / usted", form: "ha" },
      { person: "nosotros", form: "hemos" },
      { person: "ellos / ellas / ustedes", form: "han" },
    ]
  }
  if (forms.infinitive === "haber") {
    return PERSONS.map(function (person, index) {
      return { person: person, form: list[index] }
    })
  }
  if (forms.infinitive === "gustar" || forms.infinitive === "doler") {
    const third = list[2]
    const plural = list[4]
    const pronouns = ["me", "te", "le", "nos", "les"]
    return PERSONS.map(function (person, index) {
      return { person: person, form: pronouns[index] + " " + third + " / " + pronouns[index] + " " + plural }
    })
  }
  return PERSONS.map(function (person, index) {
    return { person: person, form: list[index] }
  })
}

export function conjugationTable(conceptId: string): ConjugationTableData | null {
  const verbId = verbIdForConcept(conceptId)
  const job = jobForConcept(conceptId)
  if (!verbId || !job) return null
  const forms = verbForms(verbId)
  if (!forms) return null
  const rows = rowsFor(forms, job)
  if (rows.length === 0) return null
  return {
    verbId: verbId,
    job: job,
    title: JOB_TITLE[job],
    rows: rows,
  }
}

export function lemmaTables(lemma: string): ConjugationTableData[] {
  const known = conjugationTablesForVerb(lemma)
  if (known.length) return known
  if (!/(arse|erse|irse|ar|er|ir)$/.test(lemma)) return []
  const forms = regular(lemma)
  const jobs: ConjugationJob[] = [
    "present",
    "infinitive",
    "preterite",
    "imperfect",
    "future",
    "conditional",
    "gerund",
    "participle",
    "subjunctive",
    "imperfect-subjunctive",
    "commands",
    "negative-command",
  ]
  const tables: ConjugationTableData[] = []
  for (let i = 0; i < jobs.length; i++) {
    const rows = rowsFor(forms, jobs[i])
    if (!rows.length) continue
    tables.push({
      verbId: lemma,
      job: jobs[i],
      title: JOB_TITLE[jobs[i]],
      rows: rows,
    })
  }
  return tables
}

export function conjugationTablesForVerb(verbId: string): ConjugationTableData[] {
  const forms = verbForms(verbId)
  if (!forms) return []
  const jobs: ConjugationJob[] = [
    "present",
    "infinitive",
    "preterite",
    "imperfect",
    "future",
    "conditional",
    "gerund",
    "participle",
    "subjunctive",
    "imperfect-subjunctive",
  ]
  if (!forms.skipCommands) {
    jobs.push("commands")
    jobs.push("negative-command")
  }
  const tables: ConjugationTableData[] = []
  for (let i = 0; i < jobs.length; i++) {
    const table = conjugationTable(jobs[i] === "present" ? verbId : verbId + "-" + jobs[i])
    if (table) tables.push(table)
  }
  return tables
}

export function isVerbConcept(conceptId: string): boolean {
  return verbIdForConcept(conceptId) !== null
}
