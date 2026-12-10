<template>
  <UiToggle
    v-if="!type"
    v-model="modelValue"
    :class="posToggleVariants({ size, class: props.class })"
  >
    <slot />
  </UiToggle>
  <UiToggle
    v-else
    v-model="modelValue"
    class="px-0 min-w-0 size-6 [&_svg:not([class*='size-'])]:size-6 text-muted hover:bg-transparent hover:text-primary disabled:bg-background data-[state=on]:bg-transparent data-[state=on]:text-primary data-[state=on]:hover:text-[var(--color-blue-700)] data-[state=on]:[&_svg]:fill-current">
    <LucideStar/>
  </UiToggle>


</template>

<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { posToggleVariants, type PosToggleVariants } from "./variants"

const props = withDefaults(defineProps<{
  size?: PosToggleVariants["size"]
  class?: HTMLAttributes["class"]
  type?:string
}>(), {
  size: "icon",
})

const modelValue = defineModel<boolean>({ default: false })
</script>
