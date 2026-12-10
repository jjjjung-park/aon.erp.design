<template>
  <div :class="cn(posCardVariants({ size: props.size }), props.class)">
    <slot />
  </div>
</template>

<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "@/lib/utils"
import { posCardVariants, type PosCardVariants } from "./variants"

const props = defineProps<{
  size?: PosCardVariants["size"]
  class?: HTMLAttributes["class"]
}>()
</script>
