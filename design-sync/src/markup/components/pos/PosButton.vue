<template>
  <UiButton
    :variant="null"
    :size="uiSize"
    :class="posButtonVariants({ variant: props.variant, size: props.size, class: props.class })"
  >
    <slot />
  </UiButton>
</template>

<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { posButtonVariants, type PosButtonVariants } from "./variants"

const props = defineProps<{
  variant?: PosButtonVariants["variant"]
  size?: PosButtonVariants["size"]
  class?: HTMLAttributes["class"]
}>()

// 아이콘 크기일 때만 UiButton에 size를 넘김 → UiButton이 아이콘 버튼에서 span 래퍼를 뺌.
// 텍스트 크기는 UiButton 쪽 같은 이름(lg 등)의 min-w가 붙지 않게 null 유지
const uiSize = computed(() => (props.size === "icon" || props.size === "icon-sm" ? props.size : null))
</script>
