<template>
  <div :class="cn(posCardVariants({ type: props.type }), props.class)">
    <slot />
  </div>
</template>

<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "@/lib/utils"
import { posCardVariants, type PosCardVariants } from "./variants"

const props = defineProps<{
  type?: PosCardVariants["type"]
  class?: HTMLAttributes["class"]
}>()
</script>
