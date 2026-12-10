<template>
  <nav class="flex h-10 items-center justify-between">
    <!--  이전 화면 (back)  -->
    <template v-if="back">
      <UiButton variant="ghost" size="lg" @click="emit('back')">
        <LucideChevronLeft class="size-4" />{{ title }}
      </UiButton>
    </template>
    <!--  탭 + 오른쪽 버튼  -->
    <template v-else>
      <LineTabs :tab-list="tabList.map(item => ({ ...item, active: item.value === tabValue }))" @change="changeTab" class="bg-transparent"/>

    </template>
    <div v-if="$slots.default" class="flex items-center gap-1">
      <slot />
    </div>
  </nav>
</template>

<script setup lang="ts">
import { LineTabs } from "@/markup/components/tabs"

withDefaults(defineProps<{
  back?: boolean
  title?: string
}>(), {
  title: "이전 화면으로",
})

const tabList = [
  { label: "주문/결제", value: "order" },
  { label: "결제/환불 내역", value: "history" },
]
const tabValue = defineModel<"order" | "history">("tabValue", { default: "order" })

function changeTab(value: "order" | "history") {
  tabValue.value = value
  emit("change", value)
}

const emit = defineEmits<{
  back: []
  change: [value: string]
}>()
</script>
