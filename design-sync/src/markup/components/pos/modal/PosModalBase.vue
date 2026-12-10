<template>
  <UiDialog v-model:open="open">
    <UiDialogContent :class="[props.size === 'md' ? 'w-180 min-h-155' : 'w-120 min-h-60', 'max-h-[calc(100vh-4rem)]', props.class]">
      <UiDialogHeader class="shrink-0 flex-row items-center justify-between gap-2 h-14 pl-4 pr-2">
        <UiDialogTitle>
          <slot name="title">{{ title }}</slot>
        </UiDialogTitle>
        <UiDialogClose v-if="closable" as-child>
          <!--  누르는 영역만 40(터치), 아이콘은 Figma대로 16  -->
          <PosButton variant="ghost" size="icon"><LucideX class="size-4" /></PosButton>
        </UiDialogClose>
      </UiDialogHeader>

      <div :class="['flex flex-col flex-1 min-h-0 overflow-y-auto', props.size === 'md' ? 'px-4' : 'px-6']">
        <slot name="body" />
      </div>

      <UiDialogFooter v-if="$slots.footer" class="shrink-0 h-16 p-3 gap-2 justify-end">
        <slot name="footer" />
      </UiDialogFooter>
    </UiDialogContent>
  </UiDialog>
</template>

<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import PosButton from "../PosButton.vue"

const props = withDefaults(
  defineProps<{
    title?: string
    size?: "sm" | "md"
    closable?: boolean
    class?: HTMLAttributes["class"]
  }>(),
  {
    size: "sm",
    closable: true,
  },
)

const open = defineModel<boolean>("open", { default: false })
</script>
