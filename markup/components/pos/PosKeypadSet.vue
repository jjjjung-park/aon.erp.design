<template>
  <div class="flex flex-col justify-between gap-4 h-full">
    <!--  input 영역  -->
    <div class="flex flex-col gap-2">
      <UiLabel v-if="label" class="text-sm font-normal text-muted">{{ label }}</UiLabel>
      <UiInputGroup :class="['h-10.5 gap-2 !px-0 rounded-none border-0 border-b-2 bg-transparent', {'border-b-2 border-primary':modelValue}]">
        <UiInputGroupInput v-model="modelValue" inputmode="none" class="text-xl font-bold" />
        <UiInputGroupAddon v-if="unit" align="inline-end" class="text-md font-bold text-default">{{ unit }}</UiInputGroupAddon>
        <UiInputGroupAddon v-if="modelValue" align="inline-end" >
          <UiInputGroupButton class="text-muted" @mousedown.prevent @click="modelValue = ''"><LucideX /></UiInputGroupButton>
        </UiInputGroupAddon>
      </UiInputGroup>
      <p v-if="description" class="text-xs text-muted">{{ description }}</p>
    </div>

    <!--  기타 + keypad 영역 (같이 묶여서 바닥에 붙음)  -->
    <div class="flex flex-col gap-4">
      <!--  기타 영역 (예: 현금결제 10원 절삭)  -->
      <div v-if="$slots.option" class="flex items-center justify-end gap-1">
        <slot name="option" />
      </div>

      <!--  keypad 영역  -->
      <div class="grid grid-cols-3 gap-2" @mousedown.prevent>
        <PosButton
            v-for="key in keys"
            :key="key"
            class="pos-keypad-key"
            @click="press(key)"
        >
          {{ key }}
        </PosButton>

        <PosButton class="pos-keypad-key" @click="press(etcKey)" >{{ etcKey }}</PosButton>
        <PosButton  class="pos-keypad-key" @click="press('0')">0</PosButton>
        <PosButton  class="pos-keypad-key" @click="press('backspace')">
          <LucideArrowLeft class="size-4" />
        </PosButton>

        <!-- 맨 아래 동작 버튼 (화면마다 다름). 3열 그리드 안이라 col-span-2 등으로 너비 조절 -->
        <slot name="footer" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import PosButton from "./PosButton.vue"

const props = withDefaults(defineProps<{
  label?: string
  description?: string
  type?: "amount" | "percent" | "phone"
  maxLength?: number
}>(), {
  type: "amount",
  label: "금액 입력",
})

const modelValue = defineModel<string>({ default: "" })

const emit = defineEmits<{
  press: [key: string]
}>()

const keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9"]

const etcKey = computed(() =>{
  if (props.type === "amount") return "00"
  if (props.type === "percent") return "."
  if (props.type === "phone") return "010"
  return ""
})

const unit = computed(() => {
  if (props.type === "amount") return "원"
  if (props.type === "percent") return "%"
  if (props.type === "phone") return ""
  return ""
})

function press(key: string) {
  emit("press", key)

  if (key === "backspace") {
    modelValue.value = modelValue.value.slice(0, -1)
    return
  }

  const next = modelValue.value + key
  if (props.maxLength && next.length > props.maxLength) return
  modelValue.value = next
}
</script>
