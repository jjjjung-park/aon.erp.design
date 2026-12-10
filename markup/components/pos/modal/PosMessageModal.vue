<template>
  <PosModalBase v-model:open="open" :title="title" :closable="closable">
    <template #body>
      <div class="flex flex-col mt-2">
        <div class="flex items-start gap-4">
          <!--  상태 아이콘  -->
          <p :class="['flex items-center justify-center shrink-0 size-12 rounded-full', iconClassMap[status]]">
            <LucideTriangleAlert v-if="status === 'error'" class="size-6" />
            <LucideCheck v-else-if="status === 'confirm'" class="size-6" />
            <LucideCheckCheck v-else class="size-6" />
          </p>

          <div class="flex flex-col flex-1 min-w-0 gap-2">
            <slot />
          </div>
        </div>
      </div>
    </template>

    <template v-if="$slots.footer" #footer>
      <slot name="footer" />
    </template>
  </PosModalBase>
</template>

<script setup lang="ts">
import PosModalBase from "./PosModalBase.vue"

withDefaults(
  defineProps<{
    title?: string
    status?: "success" | "error" | "confirm"
    closable?: boolean
  }>(),
  {
    status: "confirm",
    closable: true,
  },
)
const open = defineModel<boolean>("open", { default: false })

// 상태별 아이콘 원 색 — 디자인 Figma 「성공/실패/확인」 모달(2026-12-10)
const iconClassMap = {
  success: "bg-success-light text-success",
  error: "bg-danger-light text-danger",
  confirm: "bg-primary-light text-primary",
}
</script>
