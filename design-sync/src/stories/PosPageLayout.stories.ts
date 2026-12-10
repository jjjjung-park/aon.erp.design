import type { Meta, StoryObj } from '@storybook/vue3'
import { markRaw, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import MarkupPos from '@/markup/components/layout/MarkupPos.vue'
import { PosButton, PosCard, PosNavigation } from '@/markup/components/pos'

const meta: Meta = {
  title: 'POS/레이아웃/PageLayout',
  component: MarkupPos,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      story: { inline: false, height: '768px' },
      description: {
        component: [
          'POS 화면 전체 틀 `MarkupPos`(`markup/components/layout/MarkupPos.vue`) — 라우트 레이아웃이라 화면은 `<router-view />` 자리에 들어간다.',
          '',
          '- 구성: 헤더(`Header is-pos`, 높이 40) → 간격 8 → 화면(좌우 24·아래 16). 바탕 `bg-surface-muted`',
          '- 크기: 화면 높이를 꽉 채우고(`h-screen`), **최소 1024×768** — 그보다 작으면 스크롤',
          '- 헤더 `isPos`: 사이드바 버튼·브랜드 선택 대신 브랜드명 | 매장명을 보여 준다. 알림·설정·프로필은 ERP와 같음',
          '- 화면 안(스토리 예시, erp-fe 주문 화면과 같은 구조): `PosNavigation`(40) 바로 아래 `.pos-split` — 화면 자리가 세로 flex(`gap-4`)라 감싸는 div 없이 둘을 나란히 두면 탭 줄–칸 간격 16, 분할 칸이 남은 높이를 채운다. 1024×768에서 칸 104부터 높이 648 (Figma와 같음)',
          '- **스크롤 (사용자 결정 2026-12-10)**: 브라우저가 1024×768보다 작으면 페이지가 스크롤되고 **헤더는 상단 고정**(`sticky`). 그 밖에는 페이지가 스크롤되지 않고 **각 영역 안에서 스크롤 컴포넌트(`UiScrollArea class="flex-1 min-h-0"`)로 스크롤**. 브라우저가 크면 너비·높이 모두 늘어난다',
          '- 헤더 고정은 `<Header class="sticky top-0 z-10" is-pos />` — `Header`는 최상위 요소가 둘(header + PushAlert)이라 class를 자동으로 못 받아서 `class` 프롭스를 추가함(사용자 2026-12-10). 화면 자리에 `min-h-0`이 있어야 긴 내용이 화면 자리를 늘리지 않고 영역 안 스크롤로 간다',
          '- 화면별 탭 줄·칸 구성은 `POS/레이아웃/Navigation`, `POS/템플릿/Split` 참고. 스토리의 칸 안은 자리 표시만 했다',
        ].join('\n'),
      },
    },
  },
}

export default meta
type Story = StoryObj

// MarkupPos의 <router-view /> 자리에 화면을 넣기 위해 스토리에서만 임시 라우트를 붙였다가 떼어 냄
const withPage = (page: object) => () => ({
  components: { MarkupPos },
  setup() {
    const router = useRouter()
    const removeRoute = router.addRoute({ path: '/pos-page-story', component: markRaw(page) })
    router.replace('/pos-page-story')
    onUnmounted(() => {
      removeRoute()
      router.replace('/')
    })
  },
  template: '<MarkupPos />',
})

export const Order: Story = {
  name: '주문 (탭 + 넓은 칸 왼쪽)',
  render: withPage({
    components: { PosButton, PosCard, PosNavigation },
    template: `
      <PosNavigation>
        <PosButton variant="ghost" size="sm"><LucideSearch class="size-3" />상품 검색</PosButton>
        <UiSeparator orientation="vertical" size="sm" />
        <PosButton variant="ghost" size="sm"><LucideTrash class="size-3" />목록 비우기</PosButton>
      </PosNavigation>
      <div class="pos-split">
        <div class="pos-split__wide">
          <PosCard class="py-3">
            <UiScrollArea class="flex-1 min-h-0">
              <ul class="pos-data-list">
                <li v-for="n in 20" :key="n" class="pos-data-list__item min-h-20">주문 상품 {{ n }} — 칸 안에서만 스크롤</li>
              </ul>
            </UiScrollArea>
          </PosCard>
        </div>
        <div class="pos-split__fix">
          <PosCard size="sm" class="items-center justify-center text-sm text-muted">고정 칸 380 (금액·결제 버튼)</PosCard>
        </div>
      </div>
    `,
  }),
}

export const Detail: Story = {
  name: '상세 (이전 화면 + 고정 칸 왼쪽)',
  render: withPage({
    components: { PosCard, PosNavigation },
    template: `
      <PosNavigation back />
      <div class="pos-split">
        <div class="pos-split__fix">
          <PosCard size="sm" class="p-3">
            <UiScrollArea class="flex-1 min-h-0">
              <ul class="pos-data-list">
                <li v-for="n in 20" :key="n" class="pos-data-list__item min-h-20">결제 내역 {{ n }}</li>
              </ul>
            </UiScrollArea>
          </PosCard>
        </div>
        <div class="pos-split__wide">
          <PosCard class="items-center justify-center text-sm text-muted">넓은 칸 (상세)</PosCard>
        </div>
      </div>
    `,
  }),
}
