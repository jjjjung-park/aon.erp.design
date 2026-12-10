import type { Meta, StoryObj } from '@storybook/vue3'
import { PosCard } from '@/markup/components/pos'

const meta: Meta<typeof PosCard> = {
  title: 'POS/UI 패턴/Card',
  component: PosCard,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: [
          'POS 바닥 화면의 **흰 상자** — 분할 칸(`.pos-split__wide`·`__fix`) 안에 놓이는 흰 본문 (Figma `Panel`의 흰 부분). 흰 배경 · 모서리 8 · 세로 flex · `min-h-0`, **테두리 없음** (공용 `UiCard`는 테두리와 ERP 크기 프리셋이 있어서 쓰지 않는다)',
          '',
          '```html',
          '<PosCard>…</PosCard>                              <!-- wide 기본 p-6 -->',
          '<PosCard type="fix">…</PosCard>                   <!-- fix 기본 px-6 py-3 -->',
          '<PosCard type="fix" class="flex-1 py-5">…</PosCard> <!-- 다른 화면은 class로 덮어씀 -->',
          '```',
          '',
          '- `type`: 놓이는 칸 — `wide`(기본) 패딩 `p-6`(24) / `fix` 패딩 `px-6 py-3`(24·12) (사용자 결정 2026-12-10)',
          '- `class`: 기본 패딩과 다른 화면만 넘긴다. `cn`(tailwind-merge)으로 합쳐서 **겹치는 패딩은 넘긴 값이 이긴다** — `py-5`를 넘기면 `px-6 py-5`, `p-3`을 넘기면 `p-3`만 남는다',
          '',
          '| 화면 · 칸 | 쓰는 법 |',
          '|---|---|',
          '| 결제 완료 넓은 칸 · 결제/환불 내역 넓은 칸 | `<PosCard>` (기본) |',
          '| 주문 넓은 칸(장바구니) | `<PosCard class="py-3">` |',
          '| 결제 고정 칸 | `<PosCard type="fix">` (기본) |',
          '| 주문 고정 칸 · 결제 완료 고정 칸 | `<PosCard type="fix" class="py-5">` |',
          '| 결제/환불 내역 고정 칸 (목록) | `<PosCard type="fix" class="p-3">` |',
          '',
          '- 높이: 칸을 채우려면 `class="flex-1"`, 내용만큼이면 `shrink-0`. 안의 목록만 스크롤하려면 목록(`UiScrollArea`)에 `flex-1 min-h-0`',
          '- 상자 위 제목 줄(제목 + 건수·버튼)은 포함하지 않는다 — 칸에서 `gap-2`로 상자 위에 둔다 (`POS/템플릿/Split` 참고)',
          '- 예시의 파란 점선 상자가 내용 영역, 그 바깥 흰 부분이 패딩이다',
        ].join('\n'),
      },
    },
  },
  argTypes: {
    type: { control: 'inline-radio', options: ['wide', 'fix'] },
    class: { control: 'text' },
  },
}

export default meta
type Story = StoryObj<typeof PosCard>

export const Default: Story = {
  name: '기본 (controls로 type·class 바꿔 보기)',
  args: { type: 'wide', class: '' },
  render: (args) => ({
    components: { PosCard },
    setup() {
      return { args }
    },
    template: `
      <div class="w-[480px] p-6 bg-surface-muted">
        <PosCard v-bind="args">
          <div class="rounded-sm border border-dashed border-primary bg-primary-light p-2 text-sm">내용</div>
        </PosCard>
      </div>
    `,
  }),
}

export const ScreenList: Story = {
  name: '화면별 패딩',
  render: () => ({
    components: { PosCard },
    setup() {
      const cardList = [
        { type: 'wide', class: '', code: '<PosCard>', where: '결제 완료 · 내역 넓은 칸' },
        { type: 'wide', class: 'py-3', code: '<PosCard class="py-3">', where: '주문 넓은 칸' },
        { type: 'fix', class: '', code: '<PosCard type="fix">', where: '결제 고정 칸' },
        { type: 'fix', class: 'py-5', code: '<PosCard type="fix" class="py-5">', where: '주문 · 결제 완료 고정 칸' },
        { type: 'fix', class: 'p-3', code: '<PosCard type="fix" class="p-3">', where: '내역 고정 칸' },
      ]
      return { cardList }
    },
    template: `
      <div class="grid grid-cols-2 gap-4 w-[800px] p-6 bg-surface-muted">
        <PosCard v-for="item in cardList" :key="item.code" :type="item.type" :class="item.class">
          <div class="flex flex-col gap-1 rounded-sm border border-dashed border-primary bg-primary-light p-2">
            <p class="text-sm font-semibold">{{ item.code }}</p>
            <p class="text-xs text-muted">{{ item.where }}</p>
          </div>
        </PosCard>
      </div>
    `,
  }),
}
