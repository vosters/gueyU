# Frequency and exposure sources

The tutor stores a concept-priority inventory in `concept-priority.json`. Rank is evidence, not the syllabus. Teaching order also uses Mexican usefulness, generative value, personal gaps, register, and prerequisites.

## Checked-in lists

- RAE CREA form frequencies, 5,000 most frequent forms: [corpus.rae.es/lfrecuencias.html](https://corpus.rae.es/lfrecuencias.html) and [corpus.rae.es/frec/5000_formas.txt](https://corpus.rae.es/frec/5000_formas.txt). Stored as `crea-5000-forms.txt`. Pan-Hispanic, mainly 1975–2004. Word forms, not pedagogical concepts.
- Luis Fernando Lara, *Vocabulario fundamental del español de México*, El Colegio de México. 842 lemmas covering about 75% of Mexican usage in the CEMC corpus (texts from 1921–1974). Source: [dem.colmex.mx/Vocabulario/Fundamental](https://dem.colmex.mx/Vocabulario/Fundamental). Stored as lemma names only in `lara-fundamental-lemmas.txt`.

## Cited, not bulk-imported

- Mark Davies and Kathy Hayward Davies, *A Frequency Dictionary of Spanish*, 2nd edition, Routledge, 2018. Top 5,000 lemmas from a corpus of more than 2 billion words across 21 countries. The free top-5,000 file at [wordfrequency.info](https://www.wordfrequency.info/spanish.asp) was not retrieved in this build, so Davies ranks are not stored. If that list is added later, credit `www.wordfrequency.info` and store bands rather than a paid 40,000-lemma dataset.

## Supporting maps

- Volume 1 dictionary: prior exposure and placement pool. See `volume1-exposure.json`.
- Existing concept catalog: every current concept stays. Missing high-frequency core concepts are added; none are deleted.

## Cross-check

An item is high priority when it is frequent in CREA and present in Lara, or when it is a Mexican conversational necessity such as `celular`, `platicar`, `rentar`, `departamento`, `ahorita`, or `gracias de antemano`. Phrases and contrasts such as `por` versus `para` outrank a single lemma when they block accurate production. Disagreements stay flagged on the concept row.
