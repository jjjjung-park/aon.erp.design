<template>
  <PosModalBase v-model:open="open" size="md" :title="title" :closable="closable">
    <template #body>
      <div class="flex gap-6 flex-1 min-h-0 pb-4">
        <!--  왼쪽: 금액 요약 칸 (Figma Surface)  -->
        <aside class="flex flex-col shrink-0 justify-between w-60 rounded-md bg-surface-muted p-5">
          <slot name="left-area" />
        </aside>

        <!--  오른쪽: 입력 영역 (탭 + 금액 입력·키패드 등)  -->
        <div class="flex flex-col flex-1 justify-between">
          <slot name="right-area" />
        </div>
      </div>
    </template>
  </PosModalBase>
</template>

<script setup lang="ts">
import PosModalBase from "./PosModalBase.vue"

withDefaults(
  defineProps<{
    title?: string
    closable?: boolean
  }>(),
  {
    closable: true,
  },
)
const open = defineModel<boolean>("open", { default: false })
</script>
