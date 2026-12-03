<script setup lang="ts">
import { computed, ref } from 'vue'

import { useSaveTriggerPopoverAnchor } from './useSaveTriggerAnchor'
import { RouterLink } from 'vue-router'
import { CdxButton, CdxIcon, CdxPopover } from '@wikimedia/codex'
import { cdxIconBookmarkOutline } from '@wikimedia/codex-icons'

import { globalSkin } from '@/theme'

import { SAVED_PATH } from './useCollections'

const open = defineModel<boolean>('open', { required: true })

const props = defineProps<{
  collectionId: string
  collectionName: string
  /** Codex `use-bottom-sheet`: `responsive` on mobile only, `always` on every viewport. */
  useBottomSheet?: 'never' | 'responsive' | 'always'
}>()

const emit = defineEmits<{ save: [] }>()

const fallbackAnchor = ref<HTMLElement | null>(null)
const anchor = useSaveTriggerPopoverAnchor(open, fallbackAnchor)
const collectionTo = computed(() => `${SAVED_PATH}?collection=${props.collectionId}`)

const bottomSheetMode = computed(
  () => props.useBottomSheet ?? ('never' as const),
)

const showSheetHeaderIcon = computed(() => {
  if (bottomSheetMode.value === 'always') return true
  if (bottomSheetMode.value === 'responsive') return globalSkin.value === 'mobile'
  return false
})

function onSave() {
  emit('save')
  open.value = false
}

function onNotNow() {
  open.value = false
}
</script>

<template>
  <div class="ve-exit-choose-save-popover-host">
    <span ref="fallbackAnchor" class="ve-exit-choose-save-popover-host__anchor" aria-hidden="true" />
    <CdxPopover
      v-model:open="open"
      :anchor="anchor"
      class="ve-exit-choose-save-popover"
      :use-bottom-sheet="bottomSheetMode"
      hide-backdrop
      placement="bottom-end"
    >
      <template #header>
        <CdxIcon
          v-if="showSheetHeaderIcon"
          class="cdx-popover__header__icon ve-exit-choose-save-popover__header-icon"
          :icon="cdxIconBookmarkOutline"
        />
        <p class="cdx-popover__header__title ve-exit-choose-save-popover__title">
          Want to edit this article later?
        </p>
      </template>

      <p class="ve-exit-choose-save-popover__body">
        Save it to your
        <RouterLink class="ve-exit-choose-save-popover__link" :to="collectionTo">{{
          collectionName
        }}</RouterLink>
        collection so you can easily find it and return to contribute.
      </p>

      <template #footer>
        <div class="cdx-popover__footer__actions cdx-popover__footer__actions--vertical">
          <CdxButton
            class="cdx-popover__footer__primary-action"
            weight="primary"
            action="progressive"
            @click="onSave"
          >
            Save article
          </CdxButton>
          <CdxButton class="cdx-popover__footer__default-action" @click="onNotNow">
            Not now
          </CdxButton>
        </div>
      </template>
    </CdxPopover>
  </div>
</template>

<style scoped>
.ve-exit-choose-save-popover-host {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
}

.ve-exit-choose-save-popover-host__anchor {
  position: absolute;
  top: 0;
  right: 0;
  width: 1px;
  height: 1px;
  overflow: hidden;
  pointer-events: none;
}

.ve-exit-choose-save-popover__title {
  flex: 1;
  margin: 0;
}

.ve-exit-choose-save-popover__header-icon {
  flex-shrink: 0;
  color: var(--color-base, #202122);
}

.ve-exit-choose-save-popover__link {
  color: inherit;
  font-weight: inherit;
  text-decoration: none;
}

.ve-exit-choose-save-popover__link:hover {
  text-decoration: none;
}

.ve-exit-choose-save-popover__body {
  margin: 0;
}
</style>

<style>
/* Mobile bottom sheet: match Codex rhythm (16px inset) without collapsing header/body. */
.ve-exit-choose-save-popover.cdx-popover--bottom-sheet .cdx-popover__header,
.ve-exit-choose-save-popover.cdx-popover--bottom-sheet .cdx-popover__body,
.ve-exit-choose-save-popover.cdx-popover--bottom-sheet .cdx-popover__footer {
  padding-right: var(--spacing-100, 16px);
  padding-left: var(--spacing-100, 16px);
}

.ve-exit-choose-save-popover.cdx-popover--bottom-sheet .cdx-popover__header {
  margin-bottom: 0;
  padding-top: var(--spacing-100, 16px);
  padding-bottom: 0;
}

.ve-exit-choose-save-popover.cdx-popover--bottom-sheet .cdx-popover__body {
  padding-top: var(--spacing-75, 12px);
  padding-bottom: 0;
}

.ve-exit-choose-save-popover.cdx-popover--bottom-sheet .cdx-popover__footer {
  margin-top: var(--spacing-100, 16px);
  padding-top: 0;
  padding-bottom: calc(var(--spacing-100, 16px) + env(safe-area-inset-bottom, 0px));
}

.ve-exit-choose-save-popover.cdx-popover--bottom-sheet
  .cdx-popover__footer__actions--vertical {
  gap: var(--spacing-75, 12px);
}

.ve-exit-choose-save-popover.cdx-popover:not(.cdx-popover--bottom-sheet) {
  box-sizing: border-box;
  width: 280px;
  max-width: min(280px, calc(100vw - var(--spacing-200, 32px)));
  padding: var(--spacing-100, 16px);
}

.ve-exit-choose-save-popover.cdx-popover:not(.cdx-popover--bottom-sheet) .cdx-popover__header {
  margin-bottom: var(--spacing-35, 6px);
  padding: 0;
}

.ve-exit-choose-save-popover.cdx-popover:not(.cdx-popover--bottom-sheet) .cdx-popover__body {
  padding: 0;
  font-size: var(--font-size-medium, 0.875rem);
  line-height: var(--line-height-small, 1.375);
}

.ve-exit-choose-save-popover.cdx-popover:not(.cdx-popover--bottom-sheet) .cdx-popover__footer {
  margin-top: var(--spacing-100, 16px);
  padding: 0;
}

.ve-exit-choose-save-popover.cdx-popover:not(.cdx-popover--bottom-sheet)
  .cdx-popover__footer__actions--vertical {
  gap: var(--spacing-35, 6px);
}

.ve-exit-choose-save-popover.cdx-popover:not(.cdx-popover--bottom-sheet) .cdx-popover__header__title {
  font-size: var(--font-size-medium, 0.875rem);
  line-height: var(--line-height-small, 1.375);
}
</style>