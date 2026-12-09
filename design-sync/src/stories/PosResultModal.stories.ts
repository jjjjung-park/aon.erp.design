import type { Meta, StoryObj } from '@storybook/vue3'
import { ref } from 'vue'
import { PosButton, PosResultModal } from '@/markup/components/pos'

const meta: Meta<typeof PosResultModal> = {
  title: 'POS/템플릿/ResultModal',
  component: PosResultModal,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: [
          'POS 결과 알림 모달 — **상태 아이콘 + 결과 문구**를 보여주고 버튼으로 이어 가거나 닫는다. Figma 결제 실패·분할 결제 완료·분할 환불 완료 ×3, 5개가 같은 틀이다. `PosModalBase`(480)를 감싼 것이고, 구조는 ERP `ConfirmModal`·`DeleteModal`(원형 아이콘 + 문구)을 따랐다.',
          '',
          '- 크기: 가로 480, 최소 높이 **240**(`PosModalBase`의 sm 최소값 — Figma와 같음). 설명 줄이 길어지면 늘어난다',
          '- 본문: 위 8, 좌우 24(`PosModalBase`의 sm 여백). 아이콘(원형 48, 안의 아이콘 24)과 글 사이 16, 글 안 간격 8',
          '- `status`: `success`(기본) 파랑 원 + 체크 / `error` 빨강 원 + 경고 삼각형. ERP는 확인·삭제가 컴포넌트 둘이지만 여기선 모양만 다르고 구조가 같아서 prop으로 갈랐다',
          '- `title`: 모달 제목(헤더)',
          '- **기본 슬롯: 아이콘 오른쪽의 글 전부.** 결과 한 줄은 `<UiDialogDescription>`(16px 굵게 — 접근성 설명이 잡혀서 콘솔 경고도 안 난다), 부가 설명은 `<div class="text-sm text-muted">` 안에 줄마다 `<p>`로 넣는다',
          '- `#footer` 슬롯: 버튼. ERP처럼 버튼을 컴포넌트가 정하지 않는다 — 화면마다 `이어서 결제`(primary)·`확인`(outline)으로 달라서. variant 기준은 `POS/레이아웃/ModalBase` 참고: 흐름을 이어 가는 버튼은 primary, 단순 확인은 outline',
          '- `closable`: X 표시 (기본 켜짐). 흐름상 못 나가게 할 모달은 끈다 (분할 환불은 1회차 후 이탈 불가라 `이어서 환불` 스토리가 꺼 둠) — 바깥 클릭·ESC로 닫히는지는 개발이 정한다',
          '- **하단 안내 줄(정보 아이콘 + 12px 회색)은 이 컴포넌트에 없다.** Figma 분할 환불 전체 완료의 「현금영수증 발행 건은 자동 취소됩니다.」는 아직 자리가 없음 — `PosModalBase`의 `note` 슬롯으로 처리하기로 정했다 (6~7개 모달이 같은 줄을 씀, 아직 미반영)',
          '- ERP와 다른 점: 확인을 누르면 닫히고 토스트가 뜨는 동작을 넣지 않았다 (동작은 개발 영역). 스토리에서는 버튼이 모달만 닫는다',
          '- 스토리는 「모달 열기」 버튼으로 연다',
        ].join('\n'),
      },
    },
  },
  argTypes: {
    title: { control: 'text' },
    status: { control: 'inline-radio', options: ['success', 'error'] },
    closable: { control: 'boolean' },
  },
}

export default meta
type Story = StoryObj<typeof PosResultModal>

export const Failure: Story = {
  name: '결제 실패 (error · 확인)',
  args: { title: '카드 결제', status: 'error', closable: true },
  render: (args) => ({
    components: { PosResultModal, PosButton },
    setup() {
      const openValue = ref(false)
      return { args, openValue }
    },
    template: `
      <div class="p-6">
        <PosButton variant="outline" size="md" @click="openValue = true">모달 열기</PosButton>
        <PosResultModal v-model:open="openValue" v-bind="args">
          <UiDialogDescription>카드 결제에 실패했습니다.</UiDialogDescription>
          <div class="text-sm text-muted">
            <p>[NICE 응답 메시지] 예) 한도가 초과된 카드입니다.</p>
            <p>다시 결제하거나 다른 결제 수단을 선택해 주세요.</p>
          </div>
          <template #footer>
            <UiButton variant="outline" size="lg" @click="openValue = false">확인</UiButton>
          </template>
        </PosResultModal>
      </div>
    `,
  }),
}

export const PaymentDone: Story = {
  name: '분할 결제 완료 (success · 이어서 결제)',
  args: { title: '분할 결제 완료', status: 'success', closable: true },
  render: (args) => ({
    components: { PosResultModal, PosButton },
    setup() {
      const openValue = ref(false)
      return { args, openValue }
    },
    template: `
      <div class="p-6">
        <PosButton variant="outline" size="md" @click="openValue = true">모달 열기</PosButton>
        <PosResultModal v-model:open="openValue" v-bind="args">
          <UiDialogDescription>35,000원 결제 완료</UiDialogDescription>
          <div class="text-sm text-muted">
            <p>남은 금액 1,300,000원</p>
          </div>
          <template #footer>
            <UiButton size="lg" @click="openValue = false">이어서 결제</UiButton>
          </template>
        </PosResultModal>
      </div>
    `,
  }),
}

export const RefundContinue: Story = {
  name: '분할 환불 (success · 이어서 환불)',
  args: { title: '분할 환불', status: 'success', closable: false },
  render: (args) => ({
    components: { PosResultModal, PosButton },
    setup() {
      const openValue = ref(false)
      return { args, openValue }
    },
    template: `
      <div class="p-6">
        <PosButton variant="outline" size="md" @click="openValue = true">모달 열기</PosButton>
        <PosResultModal v-model:open="openValue" v-bind="args">
          <UiDialogDescription>10,000,000원 환불이 완료되었습니다.</UiDialogDescription>
          <div class="text-sm text-muted">
            <p>현대(개인) · 26.11.20 10:15:30</p>
            <p>남은 금액 1,300,000원</p>
          </div>
          <template #footer>
            <UiButton size="lg" @click="openValue = false">이어서 환불</UiButton>
          </template>
        </PosResultModal>
      </div>
    `,
  }),
}

export const RefundAllDone: Story = {
  name: '분할 환불 전체 완료 (확인)',
  args: { title: '분할 환불', status: 'success', closable: true },
  render: (args) => ({
    components: { PosResultModal, PosButton },
    setup() {
      const openValue = ref(false)
      return { args, openValue }
    },
    template: `
      <div class="p-6">
        <PosButton variant="outline" size="md" @click="openValue = true">모달 열기</PosButton>
        <PosResultModal v-model:open="openValue" v-bind="args">
          <UiDialogDescription>10,000,000원 환불이 완료되었습니다.</UiDialogDescription>
          <div class="text-sm text-muted">
            <p>현대(개인) · 26.11.20 10:15:30</p>
            <p>분할 결제 3건 전체 환불 완료 (총 2,300,000원)</p>
          </div>
          <template #footer>
            <UiButton variant="outline" size="lg" @click="openValue = false">확인</UiButton>
          </template>
        </PosResultModal>
      </div>
    `,
  }),
}
