import { nextTick, ref, watch, type Ref } from 'vue'

import { queryArticleHeaderBookmark } from './wirePrototypeBookmark'
import { stickyHeader, updateStickyHeaderVisibility } from './useStickyHeader'

/**
 * Where a VE-exit popover should point:
 * - `toolbar`: article header bookmark (Read/Edit row), even when the sticky bar is showing.
 * - `sticky-or-toolbar`: sticky bookmark when the title block has scrolled away, else toolbar.
 */
export type VeExitSavePopoverAnchor = 'toolbar' | 'sticky-or-toolbar'

let veExitAnchorMode: VeExitSavePopoverAnchor = 'sticky-or-toolbar'

export function setVeExitSavePopoverAnchor(mode: VeExitSavePopoverAnchor) {
  veExitAnchorMode = mode
}

function queryArticleToolbarSaveTrigger(): HTMLElement | null {
  return queryArticleHeaderBookmark()
}

function queryStickySaveTrigger(): HTMLElement | null {
  const el = document.querySelector('.pc-sticky-header [data-save-trigger]')
  return el instanceof HTMLElement ? el : null
}

/** Active bookmark control for VE-exit popovers (desktop). */
export function querySaveTriggerElement(): HTMLElement | null {
  updateStickyHeaderVisibility()

  if (veExitAnchorMode === 'toolbar') {
    return queryArticleToolbarSaveTrigger()
  }

  if (stickyHeader.visible) {
    const sticky = queryStickySaveTrigger()
    if (sticky) return sticky
  }

  return queryArticleToolbarSaveTrigger()
}

function resolvePopoverAnchor(fallback: HTMLElement | null): HTMLElement | null {
  return querySaveTriggerElement() ?? fallback
}

function bindPopoverAnchor(fallback: HTMLElement | null) {
  updateStickyHeaderVisibility()
  const resolved = resolvePopoverAnchor(fallback)
  return resolved
}

/** Binds a popover anchor ref when `open` becomes true (desktop save affordance). */
export function useSaveTriggerPopoverAnchor(
  open: Ref<boolean>,
  fallbackAnchor: Ref<HTMLElement | null>,
): Ref<HTMLElement | null> {
  const anchor = ref<HTMLElement | null>(null)

  watch(
    open,
    (isOpen) => {
      if (!isOpen) {
        anchor.value = null
        return
      }
      // Codex positions on first open; resolve before the popover paints.
      anchor.value = bindPopoverAnchor(fallbackAnchor.value)
    },
    { flush: 'sync' },
  )

  watch(open, async (isOpen) => {
    if (!isOpen) return
    await nextTick()
    anchor.value = bindPopoverAnchor(fallbackAnchor.value)
    // Sticky header remounts when VE closes; re-resolve after layout + header paint.
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        anchor.value = bindPopoverAnchor(fallbackAnchor.value)
      })
    })
  })

  return anchor
}