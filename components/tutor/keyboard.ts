export function isTextEntryTarget(target: EventTarget | null): boolean {
  const element = target as HTMLElement | null
  if (!element || typeof element.closest !== "function") return false
  return Boolean(element.closest("input, textarea, select")) || element.isContentEditable
}

export function isInteractiveTarget(target: EventTarget | null): boolean {
  const element = target as HTMLElement | null
  if (!element || typeof element.closest !== "function") return false
  if (isTextEntryTarget(element)) return true
  return Boolean(
    element.closest(
      "a[href], button, summary, [role='button'], [role='link'], [role='menuitem'], [role='option'], [role='tab'], [role='switch']"
    )
  )
}
