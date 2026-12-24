export type DiffKind = "same" | "add" | "del"

export interface DiffPart {
  text: string
  kind: DiffKind
}

function tokenize(value: string): string[] {
  return value.match(/\S+|\s+/g) || []
}

function normalizeToken(token: string): string {
  return token
    .toLowerCase()
    .normalize("NFC")
    .replace(/[¿?¡!.,;:"""'`´]/g, "")
}

function comparableChars(value: string): string[] {
  return Array.from(value.normalize("NFC"))
}

function comparableChar(value: string): string {
  return value.toLowerCase().normalize("NFC")
}

function isWhitespace(token: string): boolean {
  return /^\s+$/.test(token)
}

function tokensEqual(a: string, b: string): boolean {
  if (isWhitespace(a) && isWhitespace(b)) return true
  if (isWhitespace(a) || isWhitespace(b)) return false
  return normalizeToken(a) === normalizeToken(b)
}

function mergeParts(parts: DiffPart[]): DiffPart[] {
  if (parts.length === 0) return parts
  const merged: DiffPart[] = [{ text: parts[0].text, kind: parts[0].kind }]
  for (let i = 1; i < parts.length; i++) {
    const last = merged[merged.length - 1]
    if (last.kind === parts[i].kind) {
      last.text += parts[i].text
    } else {
      merged.push({ text: parts[i].text, kind: parts[i].kind })
    }
  }
  return merged
}

function charParts(left: string, right: string): { left: DiffPart[]; right: DiffPart[] } {
  const a = comparableChars(left)
  const b = comparableChars(right)
  const rows = a.length
  const cols = b.length
  const table: number[][] = Array.from({ length: rows + 1 }, function () {
    return Array.from({ length: cols + 1 }, function () {
      return 0
    })
  })

  for (let i = rows - 1; i >= 0; i--) {
    for (let j = cols - 1; j >= 0; j--) {
      if (comparableChar(a[i]) === comparableChar(b[j])) {
        table[i][j] = table[i + 1][j + 1] + 1
      } else {
        table[i][j] = Math.max(table[i + 1][j], table[i][j + 1])
      }
    }
  }

  const leftParts: DiffPart[] = []
  const rightParts: DiffPart[] = []
  let i = 0
  let j = 0
  while (i < rows && j < cols) {
    if (comparableChar(a[i]) === comparableChar(b[j])) {
      leftParts.push({ text: a[i], kind: "same" })
      rightParts.push({ text: b[j], kind: "same" })
      i += 1
      j += 1
    } else if (table[i + 1][j] >= table[i][j + 1]) {
      leftParts.push({ text: a[i], kind: "del" })
      i += 1
    } else {
      rightParts.push({ text: b[j], kind: "add" })
      j += 1
    }
  }
  while (i < rows) {
    leftParts.push({ text: a[i], kind: "del" })
    i += 1
  }
  while (j < cols) {
    rightParts.push({ text: b[j], kind: "add" })
    j += 1
  }
  return { left: leftParts, right: rightParts }
}

type Op =
  | { type: "same"; a: string; b: string }
  | { type: "del"; a: string }
  | { type: "add"; b: string }

function wordOps(answer: string, expected: string): Op[] {
  const a = tokenize(answer)
  const b = tokenize(expected)
  const rows = a.length
  const cols = b.length
  const table: number[][] = Array.from({ length: rows + 1 }, function () {
    return Array.from({ length: cols + 1 }, function () {
      return 0
    })
  })

  for (let i = rows - 1; i >= 0; i--) {
    for (let j = cols - 1; j >= 0; j--) {
      if (tokensEqual(a[i], b[j])) {
        table[i][j] = table[i + 1][j + 1] + 1
      } else {
        table[i][j] = Math.max(table[i + 1][j], table[i][j + 1])
      }
    }
  }

  const ops: Op[] = []
  let i = 0
  let j = 0
  while (i < rows && j < cols) {
    if (tokensEqual(a[i], b[j])) {
      ops.push({ type: "same", a: a[i], b: b[j] })
      i += 1
      j += 1
    } else if (table[i + 1][j] >= table[i][j + 1]) {
      ops.push({ type: "del", a: a[i] })
      i += 1
    } else {
      ops.push({ type: "add", b: b[j] })
      j += 1
    }
  }
  while (i < rows) {
    ops.push({ type: "del", a: a[i] })
    i += 1
  }
  while (j < cols) {
    ops.push({ type: "add", b: b[j] })
    j += 1
  }
  return ops
}

/**
 * Diff student answer vs expected correction.
 * `del` = wrong in the answer (red). `add` = fixed in the correction (green).
 */
export function diffAnswer(
  answer: string,
  expected: string
): { answer: DiffPart[]; expected: DiffPart[] } {
  if (!answer.trim()) {
    return {
      answer: [{ text: "—", kind: "del" }],
      expected: [{ text: expected, kind: "add" }],
    }
  }

  const ops = wordOps(answer, expected)
  const answerParts: DiffPart[] = []
  const expectedParts: DiffPart[] = []
  let index = 0

  while (index < ops.length) {
    const op = ops[index]
    const next = ops[index + 1]

    if (
      op.type === "del" &&
      next &&
      next.type === "add" &&
      !isWhitespace(op.a) &&
      !isWhitespace(next.b)
    ) {
      const chars = charParts(op.a, next.b)
      for (let k = 0; k < chars.left.length; k++) answerParts.push(chars.left[k])
      for (let k = 0; k < chars.right.length; k++) expectedParts.push(chars.right[k])
      index += 2
      continue
    }

    if (op.type === "same") {
      answerParts.push({ text: op.a, kind: "same" })
      expectedParts.push({ text: op.b, kind: "same" })
    } else if (op.type === "del") {
      answerParts.push({ text: op.a, kind: "del" })
    } else {
      expectedParts.push({ text: op.b, kind: "add" })
    }
    index += 1
  }

  return {
    answer: mergeParts(answerParts),
    expected: mergeParts(expectedParts),
  }
}
