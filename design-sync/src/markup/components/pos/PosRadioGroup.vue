<template>
  <UiRadioGroup v-model="modelValue" class="!mx-0 flex gap-0">
    <RadioGroupItem
      v-for="item in itemList"
      :key="item.value"
      :value="item.value"
      :class="[
        'relative -ml-px flex-1 cursor-pointer whitespace-nowrap border border-border bg-background px-padding-sm font-bold text-muted outline-none first:ml-0 first:rounded-l-sm last:rounded-r-sm',
        'data-[state=checked]:z-10 data-[state=checked]:border-primary data-[state=checked]:bg-primary-light data-[state=checked]:text-primary',
        'focus-visible:z-10 focus-visible:ring-[2px] focus-visible:ring-ring/50',
        size === 'sm' ? 'h-8 text-xs' : 'h-10 text-sm',
      ]"
    >
      {{ item.label }}
    </RadioGroupItem>
  </UiRadioGroup>
</template>

<script setup lang="ts">
import { RadioGroupItem } from "reka-ui"

withDefaults(defineProps<{
  itemList: { label: string, value: string }[]
  size?: "md" | "sm"
}>(), {
  size: "md",
})

const modelValue = defineModel<string>()
</script>
