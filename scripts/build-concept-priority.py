#!/usr/bin/env python3
"""Build data/curriculum/concept-priority.json from the concept catalog and cited lists."""

from __future__ import annotations

import json
import re
import unicodedata
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CONCEPTS = ROOT / "lib/tutor/concepts.ts"
CREA = ROOT / "data/curriculum/crea-5000-forms.txt"
LARA = ROOT / "data/curriculum/lara-fundamental-lemmas.txt"
VOLUME1 = ROOT / "data/curriculum/volume1-exposure.json"
OUT = ROOT / "data/curriculum/concept-priority.json"

MEXICAN_NECESSITY = {
    "celular",
    "platicar",
    "rentar",
    "renta",
    "departamento",
    "ahorita",
    "gracias-de-antemano",
    "elevador",
    "computadora",
}

PERSONAL_GAPS = {"por-vs-para", "por", "para"}

C1_LESSONS = set(range(29, 43))
C2_LESSONS = set(range(56, 75))
CORE_REPAIR = {25, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 75, 76, 77, 78}


def strip_accents(value: str) -> str:
    return "".join(
        ch for ch in unicodedata.normalize("NFD", value) if unicodedata.category(ch) != "Mn"
    )


def tokens_for(concept_id: str, label: str) -> list[str]:
    raw = f"{concept_id.replace('-', ' ')} {label}".lower()
    raw = raw.replace("¿", " ").replace("?", " ").replace("…", " ")
    found = re.findall(r"[a-záéíóúüñ]+", raw)
    out: list[str] = []
    for tok in found:
        if tok not in out:
            out.append(tok)
    return out


def crea_rank(crea: dict[str, int], tokens: list[str]) -> int | None:
    ranks = []
    for tok in tokens:
        if tok in crea:
            ranks.append(crea[tok])
        folded = strip_accents(tok)
        if folded in crea:
            ranks.append(crea[folded])
    return min(ranks) if ranks else None


def band_for(rank: int | None) -> str:
    if rank is None:
        return "unlisted"
    if rank <= 500:
        return "1-500"
    if rank <= 1000:
        return "501-1000"
    if rank <= 2000:
        return "1001-2000"
    return "2001-5000"


def parse_concepts(text: str) -> list[dict]:
    parts = re.split(r'\n  \{\n    "?id"?: "', text)[1:]
    rows = []
    for part in parts:
        concept_id = part.split('"', 1)[0]
        label = re.search(r'"?label"?: "([^"]*)"', part)
        kind = re.search(r'"?kind"?: "([^"]*)"', part)
        meaning = re.search(r'"?meaning"?: "([^"]*)"', part)
        intro = re.search(r'"?introducedIn"?: (\d+)', part)
        rows.append(
            {
                "id": concept_id,
                "label": label.group(1) if label else concept_id,
                "kind": kind.group(1) if kind else "word",
                "meaning": meaning.group(1) if meaning else "",
                "introducedIn": int(intro.group(1)) if intro else 0,
            }
        )
    return rows


def target_band(introduced_in: int, concept_id: str) -> str:
    if concept_id in PERSONAL_GAPS or introduced_in in CORE_REPAIR:
        return "repair"
    if introduced_in in C2_LESSONS:
        return "c2"
    if introduced_in in C1_LESSONS:
        return "c1"
    return "b2"


def main() -> None:
    crea: dict[str, int] = {}
    for line in CREA.read_text(encoding="utf-8", errors="replace").splitlines():
        match = re.match(r"\s*(\d+)\.\s+(\S+)\s+", line)
        if match:
            crea[match.group(2).lower()] = int(match.group(1))

    lara = {
        line.strip().lower()
        for line in LARA.read_text(encoding="utf-8").splitlines()
        if line.strip()
    }
    volume = json.loads(VOLUME1.read_text(encoding="utf-8"))
    volume_ids = {
        family["conceptId"]
        for family in volume.get("families", [])
        if family.get("conceptId")
    }

    concepts = parse_concepts(CONCEPTS.read_text(encoding="utf-8"))
    rows = []
    for concept in concepts:
        tokens = tokens_for(concept["id"], concept["label"])
        rank = crea_rank(crea, tokens)
        in_lara = any(tok in lara or strip_accents(tok) in lara for tok in tokens)
        mexican = concept["id"] in MEXICAN_NECESSITY or any(
            tok in MEXICAN_NECESSITY for tok in tokens
        )
        sources = []
        if rank is not None:
            sources.append("crea-5000-forms")
        if in_lara:
            sources.append("lara-fundamental")
        if concept["id"] in volume_ids:
            sources.append("volume1-exposure")
        disagreement = None
        if rank is not None and rank <= 1000 and not in_lara:
            disagreement = "frequent in CREA, absent from Lara fundamental list"
        if in_lara and (rank is None or rank > 2000):
            disagreement = "in Lara fundamental list, weak or missing CREA form rank"
        generative = concept["kind"] in {"pattern", "contrast"} or concept["id"] in {
            "ser",
            "estar",
            "hay",
            "tener",
            "ir",
            "hacer",
            "poder",
            "querer",
            "gustar",
        }
        priority = 50
        if rank is not None:
            priority += max(0, 40 - rank // 50)
        if in_lara:
            priority += 12
        if mexican:
            priority += 18
        if generative:
            priority += 10
        if concept["id"] in PERSONAL_GAPS:
            priority += 25
        rows.append(
            {
                "conceptId": concept["id"],
                "label": concept["label"],
                "kind": concept["kind"],
                "introducedIn": concept["introducedIn"],
                "lemmas": tokens,
                "creaFormRank": rank,
                "frequencyBand": band_for(rank),
                "laraFundamental": in_lara,
                "mexicanNecessity": mexican,
                "generative": generative,
                "personalGap": concept["id"] in PERSONAL_GAPS,
                "volume1Exposure": concept["id"] in volume_ids,
                "targetBand": target_band(concept["introducedIn"], concept["id"]),
                "priority": priority,
                "sources": sources,
                "disagreement": disagreement,
            }
        )

    rows.sort(key=lambda row: (-row["priority"], row["conceptId"]))
    payload = {
        "version": 1,
        "builtFrom": [
            "lib/tutor/concepts.ts",
            "data/curriculum/crea-5000-forms.txt",
            "data/curriculum/lara-fundamental-lemmas.txt",
            "data/curriculum/volume1-exposure.json",
        ],
        "notes": [
            "Every catalog concept is listed. Rank never deletes a concept.",
            "Davies 2018 is cited in sources.md and is not bulk-imported here.",
            "CREA ranks are form ranks, used only as a band.",
        ],
        "concepts": rows,
    }
    OUT.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"wrote {OUT} ({len(rows)} concepts)")


if __name__ == "__main__":
    main()
