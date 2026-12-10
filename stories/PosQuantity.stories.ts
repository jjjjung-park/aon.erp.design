import type { Meta, StoryObj } from '@storybook/vue3'
import { ref } from 'vue'
import { PosQuantity } from '@/markup/components/pos'

const meta: Meta<typeof PosQuantity> = {
  title: 'POS/UI 패턴/Quantity',
  component: PosQuantity,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: [
          'POS 수량 입력. 기본은 상자형(Figma 주문 상품 행의 `Input-Base` lg + −/+, 주문·교환 주문·주문 상세), `underline`이면 밑줄형(Figma 분할결제 인원별).',
          '',
          '- 안: `UiNumberField` (reka-ui). −/+ 누르면 1씩 바뀌고, 최소·최대에 닿으면 버튼이 자동으로 비활성',
          '- 모양: 128×32, 회색 테두리·radius 4·흰 배경·좌우 8, 숫자 14px 굵게 가운데. 입력칸 포커스 시 테두리 파랑',
          '- 아이콘: 누를 수 있으면 회색(`text-muted`, Figma `icon/muted`), 못 누르면 연회색(`text-disabled-text`, Figma `icon/subtle`)',
          '- `v-model`: 숫자 / `min`: 최소값(기본 1) / `max`: 최대값(재고 등, 없으면 제한 없음) / `disabled`: 전체 비활성',
          '- `underline`: 밑줄형 (높이 44, 밑줄 2px, 숫자 24px). 안 주면 상자형 / `label`: 위 라벨(14px 회색)',
          '- 너비는 `w-32`. 다르게 쓰려면 class를 넘기면 된다 (바깥에 자동으로 붙음)',
        ].join('\n'),
      },
    },
  },
  argTypes: {
    underline: { control: 'boolean' },
    label: { control: 'text' },
    min: { control: 'number' },
    max: { control: 'number' },
  },
}

export default meta
type Story = StoryObj<typeof PosQuantity>

const renderWithValue = (value: number): Story['render'] => (args) => ({
  components: { PosQuantity },
  setup() {
    const quantityValue = ref(value)
    return { args, quantityValue }
  },
  template: `
    <div class="flex items-center gap-4 p-6">
      <PosQuantity v-model="quantityValue" v-bind="args" />
      <span class="text-xs text-muted">값: {{ quantityValue }}</span>
    </div>
  `,
})

export const Default: Story = {
  name: '기본 (최소값 1 → − 비활성)',
  render: renderWithValue(1),
}

export const Multiple: Story = {
  name: '여러 개',
  render: renderWithValue(3),
}

export const Max: Story = {
  name: '최대값 (max 5 → + 비활성)',
  args: { max: 5 },
  render: renderWithValue(5),
}

export const Disabled: Story = {
  name: '비활성',
  args: { disabled: true } as Record<string, unknown>,
  render: renderWithValue(0),
}

export const Underline: Story = {
  name: '밑줄형 (분할결제 인원별)',
  args: { underline: true, label: '인원 수 입력', max: 10 },
  render: (args) => ({
    components: { PosQuantity },
    setup() {
      const personValue = ref(5)
      return { args, personValue }
    },
    template: `
      <div class="flex items-end gap-1 p-6">
        <PosQuantity v-model="personValue" v-bind="args" />
        <span class="mb-3 text-md font-bold">번 나눠서 결제</span>
      </div>
    `,
  }),
}
