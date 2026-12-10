import{cp as o}from"./iframe-EzxZ9YvN.js";import{_ as a,i as s}from"./PosToggle-CJms94GW.js";import"./preload-helper-FI0fEOG2.js";import"./PageTabs-Dm7f6c0m.js";const A={title:"POS/템플릿/MessageModal",component:s,tags:["autodocs"],parameters:{layout:"centered",docs:{description:{component:["POS 메시지 모달 — **상태 아이콘 + 문구 + 버튼**. 일이 끝난 뒤 알리는 **결과 알림**(Figma 「결과알림 모달」 결제 실패·분할 결제 완료·분할 환불 완료 ×3)과 일이 일어나기 전에 묻는 **확인창**(기획서 18곳 — 주문 보류·전체 삭제·이전 화면 이동 등)을 같은 틀로 쓴다 (이름은 시점과 상관없이 모양을 가리키도록 `PosResultModal`에서 바꿈, 사용자 결정 2026-12-10). `PosModalBase`(480)를 감싼 것이고, 구조는 ERP `ConfirmModal`·`DeleteModal`(원형 아이콘 + 문구)을 따랐다.","","- 크기: 가로 480, 최소 높이 **240**(`PosModalBase`의 sm 최소값 — Figma와 같음). 설명 줄이 길어지면 늘어난다","- 본문: 위 8, 좌우 24(`PosModalBase`의 sm 여백). 아이콘(원형 48, 안의 아이콘 24)과 글 사이 16, 글 안 간격 8","- `status`: **성공·실패·확인 셋**(사용자 결정 2026-12-10, 모양은 디자인 Figma 「성공/실패/확인」 모달) — `success` 초록 원 + 이중 체크(`bg-success-light text-success`, `LucideCheckCheck`) / `error` 빨강 원 + 경고 삼각형(`bg-danger-light text-danger`) / `confirm`(기본, 사용자 erp-fe 수정 2026-12-10) 파랑 원 + 체크(`bg-primary-light text-primary`, `LucideCheck`). 확인창은 삭제든 아니든 전부 `confirm`이고, 위험한 동작은 아이콘이 아니라 동작 버튼 색(destructive)으로 구분한다","- `title`: 모달 제목(헤더)",'- **기본 슬롯: 아이콘 오른쪽의 글 전부.** 결과 한 줄·확인 질문은 `<UiDialogDescription>`(16px 굵게 — 접근성 설명이 잡혀서 콘솔 경고도 안 난다), 부가 설명은 `<div class="text-sm text-muted">` 안에 줄마다 `<p>`로 넣는다. **확인창 문구 기준**(사용자 결정 2026-12-10): 헤더(`title`) = 동작 이름(짧게, 예: 이전 화면으로 이동) / 굵은 줄 = 질문 하나(이 줄만 읽어도 무엇을 묻는지 알게, 예: 이전 화면으로 이동하시겠습니까?) / 회색 줄 = 누르면 생기는 결과·이유("~됩니다", 예: 적용된 분할 결제 방식이 초기화됩니다.) — 없으면 생략. ERP `ConfirmModal`처럼 굵은 줄에 동작 이름을 넣지 않는다(헤더와 겹치고 질문이 작은 회색 글씨가 됨)','- `#footer` 슬롯: 버튼. ERP처럼 버튼을 컴포넌트가 정하지 않는다 — 화면마다 `이어서 결제`(primary)·`확인`(outline)으로 달라서. variant 기준은 `POS/레이아웃/ModalBase` 참고: 흐름을 이어 가는 버튼은 primary, 단순 확인은 outline. **확인창은 `[닫기] [동작명]`**(사용자 결정 2026-12-10 — POS 모달 중 확인창만 푸터 닫기를 둔다): **[닫기]는 왼쪽 끝(`class="mr-auto"`), 동작은 오른쪽 끝**(디자인 Figma) — 닫기 outline + 동작 primary, 되돌릴 수 없는 삭제는 destructive, 라벨은 「취소」가 아니라 「닫기」',"- `closable`: X 표시 (기본 켜짐). 흐름상 못 나가게 할 모달은 끈다 (분할 환불은 1회차 후 이탈 불가라 `이어서 환불` 스토리가 꺼 둠) — 바깥 클릭·ESC로 닫히는지는 개발이 정한다","- **하단 안내 줄(정보 아이콘 + 12px 회색)은 이 컴포넌트에 없다.** Figma 분할 환불 전체 완료의 「현금영수증 발행 건은 자동 취소됩니다.」는 아직 자리가 없음 — `PosModalBase`의 `note` 슬롯으로 처리하기로 정했다 (6~7개 모달이 같은 줄을 씀, 아직 미반영)","- ERP와 다른 점: 확인을 누르면 닫히고 토스트가 뜨는 동작을 넣지 않았다 (동작은 개발 영역). 스토리에서는 버튼이 모달만 닫는다","- 스토리는 「모달 열기」 버튼으로 연다"].join(`
`)}}},argTypes:{title:{control:"text"},status:{control:"inline-radio",options:["success","error","confirm"]},closable:{control:"boolean"}}},i={name:"결제 실패 (error · 확인)",args:{title:"카드 결제",status:"error",closable:!0},render:e=>({components:{PosMessageModal:s,PosButton:a},setup(){const t=o(!1);return{args:e,openValue:t}},template:`
      <div class="p-6">
        <PosButton variant="outline" size="md" @click="openValue = true">모달 열기</PosButton>
        <PosMessageModal v-model:open="openValue" v-bind="args">
          <UiDialogDescription>카드 결제에 실패했습니다.</UiDialogDescription>
          <div class="text-sm text-muted">
            <p>[NICE 응답 메시지] 예) 한도가 초과된 카드입니다.</p>
            <p>다시 결제하거나 다른 결제 수단을 선택해 주세요.</p>
          </div>
          <template #footer>
            <UiButton variant="outline" size="lg" @click="openValue = false">확인</UiButton>
          </template>
        </PosMessageModal>
      </div>
    `})},l={name:"분할 결제 완료 (success · 이어서 결제)",args:{title:"분할 결제 완료",status:"success",closable:!0},render:e=>({components:{PosMessageModal:s,PosButton:a},setup(){const t=o(!1);return{args:e,openValue:t}},template:`
      <div class="p-6">
        <PosButton variant="outline" size="md" @click="openValue = true">모달 열기</PosButton>
        <PosMessageModal v-model:open="openValue" v-bind="args">
          <UiDialogDescription>35,000원 결제 완료</UiDialogDescription>
          <div class="text-sm text-muted">
            <p>남은 금액 1,300,000원</p>
          </div>
          <template #footer>
            <UiButton size="lg" @click="openValue = false">이어서 결제</UiButton>
          </template>
        </PosMessageModal>
      </div>
    `})},n={name:"분할 환불 (success · 이어서 환불)",args:{title:"분할 환불",status:"success",closable:!1},render:e=>({components:{PosMessageModal:s,PosButton:a},setup(){const t=o(!1);return{args:e,openValue:t}},template:`
      <div class="p-6">
        <PosButton variant="outline" size="md" @click="openValue = true">모달 열기</PosButton>
        <PosMessageModal v-model:open="openValue" v-bind="args">
          <UiDialogDescription>10,000,000원 환불이 완료되었습니다.</UiDialogDescription>
          <div class="text-sm text-muted">
            <p>현대(개인) · 26.11.20 10:15:30</p>
            <p>남은 금액 1,300,000원</p>
          </div>
          <template #footer>
            <UiButton size="lg" @click="openValue = false">이어서 환불</UiButton>
          </template>
        </PosMessageModal>
      </div>
    `})},r={name:"분할 환불 전체 완료 (확인)",args:{title:"분할 환불",status:"success",closable:!0},render:e=>({components:{PosMessageModal:s,PosButton:a},setup(){const t=o(!1);return{args:e,openValue:t}},template:`
      <div class="p-6">
        <PosButton variant="outline" size="md" @click="openValue = true">모달 열기</PosButton>
        <PosMessageModal v-model:open="openValue" v-bind="args">
          <UiDialogDescription>10,000,000원 환불이 완료되었습니다.</UiDialogDescription>
          <div class="text-sm text-muted">
            <p>현대(개인) · 26.11.20 10:15:30</p>
            <p>분할 결제 3건 전체 환불 완료 (총 2,300,000원)</p>
          </div>
          <template #footer>
            <UiButton variant="outline" size="lg" @click="openValue = false">확인</UiButton>
          </template>
        </PosMessageModal>
      </div>
    `})},u={name:"확인창 — 분할 결제 이전 화면 이동 (confirm · 닫기/이동)",args:{title:"이전 화면으로 이동",status:"confirm",closable:!0},render:e=>({components:{PosMessageModal:s,PosButton:a},setup(){const t=o(!1);return{args:e,openValue:t}},template:`
      <div class="p-6">
        <PosButton variant="outline" size="md" @click="openValue = true">모달 열기</PosButton>
        <PosMessageModal v-model:open="openValue" v-bind="args">
          <UiDialogDescription>이전 화면으로 이동하시겠습니까?</UiDialogDescription>
          <div class="text-sm text-muted">
            <p>적용된 분할 결제 방식이 초기화됩니다.</p>
          </div>
          <template #footer>
            <UiButton variant="outline" size="lg" class="mr-auto" @click="openValue = false">닫기</UiButton>
            <UiButton size="lg" @click="openValue = false">이동</UiButton>
          </template>
        </PosMessageModal>
      </div>
    `})},c={name:"확인창 — 주문 목록 전체 삭제 (confirm · 닫기/전체 삭제)",args:{title:"전체 삭제",status:"confirm",closable:!0},render:e=>({components:{PosMessageModal:s,PosButton:a},setup(){const t=o(!1);return{args:e,openValue:t}},template:`
      <div class="p-6">
        <PosButton variant="outline" size="md" @click="openValue = true">모달 열기</PosButton>
        <PosMessageModal v-model:open="openValue" v-bind="args">
          <UiDialogDescription>주문 목록을 전체 삭제하시겠습니까?</UiDialogDescription>
          <template #footer>
            <UiButton variant="outline" size="lg" class="mr-auto" @click="openValue = false">닫기</UiButton>
            <UiButton variant="destructive" size="lg" @click="openValue = false">전체 삭제</UiButton>
          </template>
        </PosMessageModal>
      </div>
    `})},p={name:"확인창 — 교환 나가기 (confirm · 닫기/나가기)",args:{title:"교환 나가기",status:"confirm",closable:!0},render:e=>({components:{PosMessageModal:s,PosButton:a},setup(){const t=o(!1);return{args:e,openValue:t}},template:`
      <div class="p-6">
        <PosButton variant="outline" size="md" @click="openValue = true">모달 열기</PosButton>
        <PosMessageModal v-model:open="openValue" v-bind="args">
          <UiDialogDescription>교환을 취소하고 나가시겠습니까?</UiDialogDescription>
          <div class="text-sm text-muted">
            <p>편집한 내용은 저장되지 않고 결제/환불 내역으로 이동합니다.</p>
          </div>
          <template #footer>
            <UiButton variant="outline" size="lg" class="mr-auto" @click="openValue = false">닫기</UiButton>
            <UiButton size="lg" @click="openValue = false">나가기</UiButton>
          </template>
        </PosMessageModal>
      </div>
    `})};var d,m,g;i.parameters={...i.parameters,docs:{...(d=i.parameters)==null?void 0:d.docs,source:{originalSource:`{
  name: '결제 실패 (error · 확인)',
  args: {
    title: '카드 결제',
    status: 'error',
    closable: true
  },
  render: args => ({
    components: {
      PosMessageModal,
      PosButton
    },
    setup() {
      const openValue = ref(false);
      return {
        args,
        openValue
      };
    },
    template: \`
      <div class="p-6">
        <PosButton variant="outline" size="md" @click="openValue = true">모달 열기</PosButton>
        <PosMessageModal v-model:open="openValue" v-bind="args">
          <UiDialogDescription>카드 결제에 실패했습니다.</UiDialogDescription>
          <div class="text-sm text-muted">
            <p>[NICE 응답 메시지] 예) 한도가 초과된 카드입니다.</p>
            <p>다시 결제하거나 다른 결제 수단을 선택해 주세요.</p>
          </div>
          <template #footer>
            <UiButton variant="outline" size="lg" @click="openValue = false">확인</UiButton>
          </template>
        </PosMessageModal>
      </div>
    \`
  })
}`,...(g=(m=i.parameters)==null?void 0:m.docs)==null?void 0:g.source}}};var v,P,M;l.parameters={...l.parameters,docs:{...(v=l.parameters)==null?void 0:v.docs,source:{originalSource:`{
  name: '분할 결제 완료 (success · 이어서 결제)',
  args: {
    title: '분할 결제 완료',
    status: 'success',
    closable: true
  },
  render: args => ({
    components: {
      PosMessageModal,
      PosButton
    },
    setup() {
      const openValue = ref(false);
      return {
        args,
        openValue
      };
    },
    template: \`
      <div class="p-6">
        <PosButton variant="outline" size="md" @click="openValue = true">모달 열기</PosButton>
        <PosMessageModal v-model:open="openValue" v-bind="args">
          <UiDialogDescription>35,000원 결제 완료</UiDialogDescription>
          <div class="text-sm text-muted">
            <p>남은 금액 1,300,000원</p>
          </div>
          <template #footer>
            <UiButton size="lg" @click="openValue = false">이어서 결제</UiButton>
          </template>
        </PosMessageModal>
      </div>
    \`
  })
}`,...(M=(P=l.parameters)==null?void 0:P.docs)==null?void 0:M.source}}};var f,B,U;n.parameters={...n.parameters,docs:{...(f=n.parameters)==null?void 0:f.docs,source:{originalSource:`{
  name: '분할 환불 (success · 이어서 환불)',
  args: {
    title: '분할 환불',
    status: 'success',
    closable: false
  },
  render: args => ({
    components: {
      PosMessageModal,
      PosButton
    },
    setup() {
      const openValue = ref(false);
      return {
        args,
        openValue
      };
    },
    template: \`
      <div class="p-6">
        <PosButton variant="outline" size="md" @click="openValue = true">모달 열기</PosButton>
        <PosMessageModal v-model:open="openValue" v-bind="args">
          <UiDialogDescription>10,000,000원 환불이 완료되었습니다.</UiDialogDescription>
          <div class="text-sm text-muted">
            <p>현대(개인) · 26.11.20 10:15:30</p>
            <p>남은 금액 1,300,000원</p>
          </div>
          <template #footer>
            <UiButton size="lg" @click="openValue = false">이어서 환불</UiButton>
          </template>
        </PosMessageModal>
      </div>
    \`
  })
}`,...(U=(B=n.parameters)==null?void 0:B.docs)==null?void 0:U.source}}};var V,D,k;r.parameters={...r.parameters,docs:{...(V=r.parameters)==null?void 0:V.docs,source:{originalSource:`{
  name: '분할 환불 전체 완료 (확인)',
  args: {
    title: '분할 환불',
    status: 'success',
    closable: true
  },
  render: args => ({
    components: {
      PosMessageModal,
      PosButton
    },
    setup() {
      const openValue = ref(false);
      return {
        args,
        openValue
      };
    },
    template: \`
      <div class="p-6">
        <PosButton variant="outline" size="md" @click="openValue = true">모달 열기</PosButton>
        <PosMessageModal v-model:open="openValue" v-bind="args">
          <UiDialogDescription>10,000,000원 환불이 완료되었습니다.</UiDialogDescription>
          <div class="text-sm text-muted">
            <p>현대(개인) · 26.11.20 10:15:30</p>
            <p>분할 결제 3건 전체 환불 완료 (총 2,300,000원)</p>
          </div>
          <template #footer>
            <UiButton variant="outline" size="lg" @click="openValue = false">확인</UiButton>
          </template>
        </PosMessageModal>
      </div>
    \`
  })
}`,...(k=(D=r.parameters)==null?void 0:D.docs)==null?void 0:k.source}}};var b,x,z;u.parameters={...u.parameters,docs:{...(b=u.parameters)==null?void 0:b.docs,source:{originalSource:`{
  name: '확인창 — 분할 결제 이전 화면 이동 (confirm · 닫기/이동)',
  args: {
    title: '이전 화면으로 이동',
    status: 'confirm',
    closable: true
  },
  render: args => ({
    components: {
      PosMessageModal,
      PosButton
    },
    setup() {
      const openValue = ref(false);
      return {
        args,
        openValue
      };
    },
    template: \`
      <div class="p-6">
        <PosButton variant="outline" size="md" @click="openValue = true">모달 열기</PosButton>
        <PosMessageModal v-model:open="openValue" v-bind="args">
          <UiDialogDescription>이전 화면으로 이동하시겠습니까?</UiDialogDescription>
          <div class="text-sm text-muted">
            <p>적용된 분할 결제 방식이 초기화됩니다.</p>
          </div>
          <template #footer>
            <UiButton variant="outline" size="lg" class="mr-auto" @click="openValue = false">닫기</UiButton>
            <UiButton size="lg" @click="openValue = false">이동</UiButton>
          </template>
        </PosMessageModal>
      </div>
    \`
  })
}`,...(z=(x=u.parameters)==null?void 0:x.docs)==null?void 0:z.source}}};var C,S,y;c.parameters={...c.parameters,docs:{...(C=c.parameters)==null?void 0:C.docs,source:{originalSource:`{
  name: '확인창 — 주문 목록 전체 삭제 (confirm · 닫기/전체 삭제)',
  args: {
    title: '전체 삭제',
    status: 'confirm',
    closable: true
  },
  render: args => ({
    components: {
      PosMessageModal,
      PosButton
    },
    setup() {
      const openValue = ref(false);
      return {
        args,
        openValue
      };
    },
    template: \`
      <div class="p-6">
        <PosButton variant="outline" size="md" @click="openValue = true">모달 열기</PosButton>
        <PosMessageModal v-model:open="openValue" v-bind="args">
          <UiDialogDescription>주문 목록을 전체 삭제하시겠습니까?</UiDialogDescription>
          <template #footer>
            <UiButton variant="outline" size="lg" class="mr-auto" @click="openValue = false">닫기</UiButton>
            <UiButton variant="destructive" size="lg" @click="openValue = false">전체 삭제</UiButton>
          </template>
        </PosMessageModal>
      </div>
    \`
  })
}`,...(y=(S=c.parameters)==null?void 0:S.docs)==null?void 0:y.source}}};var R,E,F;p.parameters={...p.parameters,docs:{...(R=p.parameters)==null?void 0:R.docs,source:{originalSource:`{
  name: '확인창 — 교환 나가기 (confirm · 닫기/나가기)',
  args: {
    title: '교환 나가기',
    status: 'confirm',
    closable: true
  },
  render: args => ({
    components: {
      PosMessageModal,
      PosButton
    },
    setup() {
      const openValue = ref(false);
      return {
        args,
        openValue
      };
    },
    template: \`
      <div class="p-6">
        <PosButton variant="outline" size="md" @click="openValue = true">모달 열기</PosButton>
        <PosMessageModal v-model:open="openValue" v-bind="args">
          <UiDialogDescription>교환을 취소하고 나가시겠습니까?</UiDialogDescription>
          <div class="text-sm text-muted">
            <p>편집한 내용은 저장되지 않고 결제/환불 내역으로 이동합니다.</p>
          </div>
          <template #footer>
            <UiButton variant="outline" size="lg" class="mr-auto" @click="openValue = false">닫기</UiButton>
            <UiButton size="lg" @click="openValue = false">나가기</UiButton>
          </template>
        </PosMessageModal>
      </div>
    \`
  })
}`,...(F=(E=p.parameters)==null?void 0:E.docs)==null?void 0:F.source}}};const I=["Failure","PaymentDone","RefundContinue","RefundAllDone","ConfirmMove","ConfirmDelete","ConfirmLeave"];export{c as ConfirmDelete,p as ConfirmLeave,u as ConfirmMove,i as Failure,l as PaymentDone,r as RefundAllDone,n as RefundContinue,I as __namedExportsOrder,A as default};
