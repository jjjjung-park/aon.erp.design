<template>
  <UiNumberField v-model="modelValue" :min="min" :max="max" class="w-32 gap-2">
    <UiLabel v-if="label" class="text-sm font-normal text-muted">{{ label }}</UiLabel>
    <UiNumberFieldContent :class="[
      'flex items-center bg-background border-border',
      !underline?'rounded-sm h-8 border has-[input:focus-visible]:border-primary':
      'h-11 gap-2 border-b-2 has-[input:focus-visible]:border-primary'
      ]">
      <UiNumberFieldDecrement />
      <UiNumberFieldInput :class="['h-full flex-1 py-0 border-0 shadow-none text-sm font-bold focus-visible:ring-0', {'text-xl':underline}]" />
      <UiNumberFieldIncrement />
    </UiNumberFieldContent>
  </UiNumberField>
</template>

<script setup lang="ts">
withDefaults(defineProps<{
  min?: number
  max?: number
  underline?: boolean
  label?: string
}>(), {
  min: 1,
  underline: false
})

const modelValue = defineModel<number>({ default: 1 })
</script>
