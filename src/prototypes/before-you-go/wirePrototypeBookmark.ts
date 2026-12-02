/** Article toolbar bookmark(s) for save popover anchoring and clicks. */
export function queryArticleHeaderBookmark(): HTMLElement | null {
  const desktop = document.querySelector<HTMLElement>(
    '.pc-article .article-header .article-header__bookmark',
  )
  if (desktop) return desktop
  const mobile = [...document.querySelectorAll<HTMLElement>('.pc-article .article-header__icon-tool')].find(
    (btn) => (btn.getAttribute('aria-label') ?? '').toLowerCase().includes('save page'),
  )
  return mobile ?? null
}

/** Point production ArticleHeader bookmark buttons at this prototype's save popover. */
export function wirePrototypeBookmark(onSave: () => void, saved: boolean) {
  const buttons: HTMLElement[] = []
  const desktop = document.querySelector<HTMLElement>(
    '.pc-article .article-header .article-header__bookmark',
  )
  if (desktop) buttons.push(desktop)
  document.querySelectorAll<HTMLElement>('.pc-article .article-header__icon-tool').forEach((btn) => {
    const label = (btn.getAttribute('aria-label') ?? '').toLowerCase()
    if (label.includes('save page') || label.includes('saved items')) buttons.push(btn)
  })

  buttons.forEach((btn) => {
    btn.dataset.saveTrigger = '1'
    btn.setAttribute('aria-pressed', saved ? 'true' : 'false')
    if (btn.dataset.pcBookmarkWired === '1') return
    btn.dataset.pcBookmarkWired = '1'
    btn.addEventListener(
      'click',
      (event) => {
        event.preventDefault()
        event.stopImmediatePropagation()
        onSave()
      },
      true,
    )
  })
}