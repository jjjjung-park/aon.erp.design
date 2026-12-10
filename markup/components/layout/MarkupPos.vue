<template>
  <main class="bg-surface-muted relative flex w-full flex-col gap-2 h-screen min-h-[768px] min-w-[1024px]">
    <!--  상단 고정: 브라우저가 768보다 낮아 페이지가 스크롤돼도 헤더는 위에 남음 (Header의 class 프롭스로 전달)  -->
    <Header class="sticky top-0 z-10" is-pos/>
    <!--  min-h-0: 내용이 길어도 이 자리가 늘어나지 않음 → 각 영역 안의 스크롤 컴포넌트가 스크롤  -->
    <!--  gap-4: 탭 줄–분할 칸 간격 16 (Figma)  -->
    <div class="flex flex-col flex-1 min-h-0 px-6 pb-4 gap-4">
      <router-view />
    </div>
  </main>
</template>

<script setup lang="ts">

import Header from "@/markup/components/layout/Header.vue";
</script>

<style scoped>

</style>
