<template>
  <Primitive
    data-slot="button"
    type="button"
    :as="as"
    :as-child="asChild"
    :class="cn(posButtonVariants({ variant, size }), props.class)"
  >
    <slot />
  </Primitive>
</template>

<script setup lang="ts">
import type { PrimitiveProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { Primitive } from "reka-ui"
import { cn } from "@/lib/utils"
import { posButtonVariants, type PosButtonVariants } from "./variants"

// UiButton을 감싸지 않고 직접 만듦(2026-12-10) — 모양은 posButtonVariants가 전부 정함.
// 감쌌을 때는 UiButton의 같은 이름 size(lg 등) min-w가 붙어서 size를 걸러 넘겨야 했음
interface Props extends PrimitiveProps {
  variant?: PosButtonVariants["variant"]
  size?: PosButtonVariants["size"]
  class?: HTMLAttributes["class"]
}

const props = withDefaults(defineProps<Props>(), {
  as: "button",
})
</script>
