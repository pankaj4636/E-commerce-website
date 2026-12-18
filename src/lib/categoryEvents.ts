const EVENT = 'skylark:select-category'

/** Ask the services section to show a category (used by the category tiles). */
export function selectServiceCategory(id: string) {
  window.dispatchEvent(new CustomEvent<string>(EVENT, { detail: id }))
}

export function onSelectServiceCategory(handler: (id: string) => void) {
  const listener = (e: Event) => handler((e as CustomEvent<string>).detail)
  window.addEventListener(EVENT, listener)
  return () => window.removeEventListener(EVENT, listener)
}
