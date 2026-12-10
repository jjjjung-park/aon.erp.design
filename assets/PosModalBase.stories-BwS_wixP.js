import{W as w,cp as a}from"./iframe-EzxZ9YvN.js";import{_ as o,f as s}from"./PosToggle-CJms94GW.js";import"./preload-helper-FI0fEOG2.js";import"./PageTabs-Dm7f6c0m.js";const C={title:"POS/레이아웃/ModalBase",component:s,tags:["autodocs"],parameters:{layout:"centered",docs:{description:{component:["POS 전용 모달의 기반 틀. 공용 `ModalBase`와 달리 X를 숨길 수 있고, 푸터 버튼을 화면에서 정한다 (Figma 모달 21종 기준). 메시지·금액 모달(`PosMessageModal`·`PosAmountModal`)이 이걸 감싼다.","","- 안: `UiDialog` (reka-ui). `v-model:open`으로 열고 닫는다","- 모양: 헤더 56(좌 16·우 8, 제목 16px 굵게, 오른쪽 X는 **누르는 영역 40×40·아이콘 16** 고스트 버튼 — Figma는 32×32·우 12지만 터치를 위해 영역만 키움, 아이콘 위치는 Figma와 같음. 사용자 결정 2026-12-10), 푸터 64(안쪽 여백 12·오른쪽 정렬), 모서리 8",'- `size`: `sm` 480(기본) / `md` 720. 가로는 고정 (POS는 1024×768 이상 화면). **최소 높이도 크기가 정한다 — sm 240 / md 620**. 더 큰 모달은 화면에서 `class="min-h-170"`처럼 덮어쓴다 (상품 검색 680)',"- `closable`: X 표시 (기본 켜짐). 끄면 X만 사라진다 — 바깥 클릭·ESC로 닫히는지는 개발이 정한다","- 슬롯: `#title`(제목 안에 태그를 넣을 수 있음, `title` prop으로 글자만 줘도 됨) / `#body` / `#footer`(없으면 푸터 자체가 없음)","- **본문 좌우 여백은 틀이 준다 — sm 24 / md 16** (Figma: 일반 모달 구역 24, 금액 모달 16). 위아래 여백과 구역 사이는 화면이 정한다. 전체 너비 구분선은 sm에서 `UiSeparator`가 그대로 맞는다 (기본 마진 −24가 sm 여백과 같다). 상품 검색처럼 md인데 24가 필요하면 본문에 `px-2`를 더한다",'- 푸터 버튼은 화면에서 `<UiButton size="lg">`(104×40)로 넣는다. **푸터에 「닫기」는 두지 않는다 — 나가는 길은 상단 X 하나**(사용자 결정 2026-12-09). **단, 확인창(동작에 끼어들어 "~하시겠습니까?"를 묻는 작은 모달)은 `[닫기] [동작명]`**(2026-12-10) — 닫기 outline·동작 primary, 라벨은 「취소」가 아니라 「닫기」. 푸터는 동작 버튼만 오른쪽에 두고, 보조 요소(초기화·안내 글)는 `mr-auto`로 왼쪽에 둔다. 한 개만 넣어도 된다',"- 푸터 버튼 variant(사용자 결정 2026-12-09): **`primary` = 그 모달의 주 동작(진행·저장·확정, 모달당 하나)** — 결제·저장·적용·검색·이어서 결제 / **`outline` = 보조** — 단순 확인(누르면 그냥 닫힘)·초기화 / **`destructive` = 되돌릴 수 없는 삭제** — 전체 삭제",'- 높이는 내용에 따라 늘어나고(최소는 위 `size`), 화면보다 길어지면 멈춘다 (위아래 32 여백 남김). 스크롤은 모달마다 영역이 달라서(고정 영역은 두고 목록만) 필요한 목록에 화면에서 `<UiScrollArea class="flex-1 min-h-0">`를 쓴다 — 모달에 높이를 주면(`class="h-162"`) 그 안에서, 안 주면 모달이 화면 높이까지 커진 뒤부터 목록이 스크롤된다. 안 쓰고 내용이 넘치면 본문 전체가 스크롤되는 안전장치만 있다 — 잘리지 않는다',"- `class`: 모달 바깥(`DialogContent`)에 붙는다"].join(`
`)}}},argTypes:{title:{control:"text"},size:{control:"inline-radio",options:["sm","md"]},closable:{control:"boolean"}}},l={name:"기본 (480 · 푸터 버튼 2개 — 초기화 왼쪽)",args:{title:"상세 조회",size:"sm",closable:!0},render:e=>({components:{PosModalBase:s,PosButton:o},setup(){const t=a(!1);return{args:e,openValue:t}},template:`
      <div class="p-6">
        <PosButton variant="outline" size="md" @click="openValue = true">모달 열기</PosButton>
        <PosModalBase v-model:open="openValue" v-bind="args">
          <template #body>
            <div class="py-2 flex flex-col gap-4">
              <div class="flex flex-col gap-2">
                <UiLabel class="text-xs font-normal">주문 번호</UiLabel>
                <UiSkeleton class="h-8 w-full" />
              </div>
              <div class="flex flex-col gap-2">
                <UiLabel class="text-xs font-normal">상품</UiLabel>
                <UiSkeleton class="h-8 w-full" />
              </div>
            </div>
          </template>
          <template #footer>
            <UiButton variant="outline" size="lg" class="mr-auto">초기화</UiButton>
            <UiButton size="lg">검색</UiButton>
          </template>
        </PosModalBase>
      </div>
    `})},n={name:"푸터 버튼 1개 (확인만)",args:{title:"카드 결제",size:"sm",closable:!0},render:e=>({components:{PosModalBase:s,PosButton:o},setup(){const t=a(!1);return{args:e,openValue:t}},template:`
      <div class="p-6">
        <PosButton variant="outline" size="md" @click="openValue = true">모달 열기</PosButton>
        <PosModalBase v-model:open="openValue" v-bind="args">
          <template #body>
            <div class="py-2 flex flex-col gap-4">
              <p class="text-md">결제에 실패했습니다. 카드 정보를 확인한 뒤 다시 시도해 주세요.</p>
              <p class="text-sm text-muted">오류 코드 E-4012</p>
            </div>
          </template>
          <template #footer>
            <UiButton variant="outline" size="lg" @click="openValue = false">확인</UiButton>
          </template>
        </PosModalBase>
      </div>
    `})},i={name:"X 없음 (closable=false)",args:{title:"분할 결제 완료",size:"sm",closable:!1},render:e=>({components:{PosModalBase:s,PosButton:o},setup(){const t=a(!1);return{args:e,openValue:t}},template:`
      <div class="p-6">
        <PosButton variant="outline" size="md" @click="openValue = true">모달 열기</PosButton>
        <PosModalBase v-model:open="openValue" v-bind="args">
          <template #body>
            <div class="py-2">
              <p class="text-md">3명 중 1번째 결제가 끝났습니다. 이어서 결제해 주세요.</p>
            </div>
          </template>
          <template #footer>
            <UiButton size="lg" @click="openValue = false">이어서 결제</UiButton>
          </template>
        </PosModalBase>
      </div>
    `})},r={name:"넓은 모달 (720 · 푸터 왼쪽 안내 글)",args:{title:"상품 검색",size:"md",closable:!0},render:e=>({components:{PosModalBase:s,PosButton:o,InputBase:w},setup(){const t=a(!1);return{args:e,openValue:t}},template:`
      <div class="p-6">
        <PosButton variant="outline" size="md" @click="openValue = true">모달 열기</PosButton>
        <PosModalBase v-model:open="openValue" v-bind="args">
          <template #body>
            <div class="px-2 flex flex-col gap-4 h-[560px]">
              <InputBase placeholder="상품명, 바코드로 검색" />
              <div class="flex flex-col gap-2">
                <UiSkeleton v-for="index in 6" :key="index" class="h-14 w-full" />
              </div>
            </div>
          </template>
          <template #footer>
            <span class="mr-auto pl-5 text-sm text-muted">증정품 <em class="not-italic font-bold text-default">1</em>개 / 목록추가 <em class="not-italic font-bold text-default">2</em>개</span>
            <UiButton size="lg" @click="openValue = false">적용</UiButton>
          </template>
        </PosModalBase>
      </div>
    `})},p={name:"2열 본문 (720 · 푸터 없음)",args:{title:"현금 결제",size:"md",closable:!0},render:e=>({components:{PosModalBase:s,PosButton:o},setup(){const t=a(!1);return{args:e,openValue:t}},template:`
      <div class="p-6">
        <PosButton variant="outline" size="md" @click="openValue = true">모달 열기</PosButton>
        <PosModalBase v-model:open="openValue" v-bind="args">
          <template #body>
            <div class="flex gap-6 pb-4 h-[572px]">
              <aside class="w-60 shrink-0 rounded-md bg-surface-muted p-4 flex flex-col gap-3">
                <UiSkeleton class="h-4 w-1/2" />
                <UiSkeleton class="h-4 w-full" />
                <UiSkeleton class="h-4 w-3/4" />
              </aside>
              <section class="flex-1 min-w-0 flex flex-col gap-3">
                <UiSkeleton class="h-10 w-full" />
                <UiSkeleton class="h-48 w-full" />
              </section>
            </div>
          </template>
        </PosModalBase>
      </div>
    `})},c={name:"내용이 길 때 (목록만 스크롤 — UiScrollArea)",args:{title:"보류 복원",size:"sm",closable:!0,class:"h-162"},render:e=>({components:{PosModalBase:s,PosButton:o},setup(){const t=a(!1);return{args:e,openValue:t}},template:`
      <div class="p-6">
        <PosButton variant="outline" size="md" @click="openValue = true">모달 열기</PosButton>
        <PosModalBase v-model:open="openValue" v-bind="args">
          <template #body>
            <p class="shrink-0 py-3 text-xs text-muted">총 24건 (이 줄은 고정, 아래 목록만 스크롤)</p>
            <UiScrollArea class="flex-1 min-h-0">
              <div class="pb-6 flex flex-col gap-3">
                <UiSkeleton v-for="index in 24" :key="index" class="h-10 w-full shrink-0" />
              </div>
            </UiScrollArea>
          </template>
          <template #footer>
            <UiButton variant="destructive" size="lg">전체 삭제</UiButton>
          </template>
        </PosModalBase>
      </div>
    `})};var d,u,m;l.parameters={...l.parameters,docs:{...(d=l.parameters)==null?void 0:d.docs,source:{originalSource:`{
  name: '기본 (480 · 푸터 버튼 2개 — 초기화 왼쪽)',
  args: {
    title: '상세 조회',
    size: 'sm',
    closable: true
  },
  render: args => ({
    components: {
      PosModalBase,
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
        <PosModalBase v-model:open="openValue" v-bind="args">
          <template #body>
            <div class="py-2 flex flex-col gap-4">
              <div class="flex flex-col gap-2">
                <UiLabel class="text-xs font-normal">주문 번호</UiLabel>
                <UiSkeleton class="h-8 w-full" />
              </div>
              <div class="flex flex-col gap-2">
                <UiLabel class="text-xs font-normal">상품</UiLabel>
                <UiSkeleton class="h-8 w-full" />
              </div>
            </div>
          </template>
          <template #footer>
            <UiButton variant="outline" size="lg" class="mr-auto">초기화</UiButton>
            <UiButton size="lg">검색</UiButton>
          </template>
        </PosModalBase>
      </div>
    \`
  })
}`,...(m=(u=l.parameters)==null?void 0:u.docs)==null?void 0:m.source}}};var f,v,B;n.parameters={...n.parameters,docs:{...(f=n.parameters)==null?void 0:f.docs,source:{originalSource:`{
  name: '푸터 버튼 1개 (확인만)',
  args: {
    title: '카드 결제',
    size: 'sm',
    closable: true
  },
  render: args => ({
    components: {
      PosModalBase,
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
        <PosModalBase v-model:open="openValue" v-bind="args">
          <template #body>
            <div class="py-2 flex flex-col gap-4">
              <p class="text-md">결제에 실패했습니다. 카드 정보를 확인한 뒤 다시 시도해 주세요.</p>
              <p class="text-sm text-muted">오류 코드 E-4012</p>
            </div>
          </template>
          <template #footer>
            <UiButton variant="outline" size="lg" @click="openValue = false">확인</UiButton>
          </template>
        </PosModalBase>
      </div>
    \`
  })
}`,...(B=(v=n.parameters)==null?void 0:v.docs)==null?void 0:B.source}}};var x,g,P;i.parameters={...i.parameters,docs:{...(x=i.parameters)==null?void 0:x.docs,source:{originalSource:`{
  name: 'X 없음 (closable=false)',
  args: {
    title: '분할 결제 완료',
    size: 'sm',
    closable: false
  },
  render: args => ({
    components: {
      PosModalBase,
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
        <PosModalBase v-model:open="openValue" v-bind="args">
          <template #body>
            <div class="py-2">
              <p class="text-md">3명 중 1번째 결제가 끝났습니다. 이어서 결제해 주세요.</p>
            </div>
          </template>
          <template #footer>
            <UiButton size="lg" @click="openValue = false">이어서 결제</UiButton>
          </template>
        </PosModalBase>
      </div>
    \`
  })
}`,...(P=(g=i.parameters)==null?void 0:g.docs)==null?void 0:P.source}}};var b,U,V;r.parameters={...r.parameters,docs:{...(b=r.parameters)==null?void 0:b.docs,source:{originalSource:`{
  name: '넓은 모달 (720 · 푸터 왼쪽 안내 글)',
  args: {
    title: '상품 검색',
    size: 'md',
    closable: true
  },
  render: args => ({
    components: {
      PosModalBase,
      PosButton,
      InputBase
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
        <PosModalBase v-model:open="openValue" v-bind="args">
          <template #body>
            <div class="px-2 flex flex-col gap-4 h-[560px]">
              <InputBase placeholder="상품명, 바코드로 검색" />
              <div class="flex flex-col gap-2">
                <UiSkeleton v-for="index in 6" :key="index" class="h-14 w-full" />
              </div>
            </div>
          </template>
          <template #footer>
            <span class="mr-auto pl-5 text-sm text-muted">증정품 <em class="not-italic font-bold text-default">1</em>개 / 목록추가 <em class="not-italic font-bold text-default">2</em>개</span>
            <UiButton size="lg" @click="openValue = false">적용</UiButton>
          </template>
        </PosModalBase>
      </div>
    \`
  })
}`,...(V=(U=r.parameters)==null?void 0:U.docs)==null?void 0:V.source}}};var k,M,z;p.parameters={...p.parameters,docs:{...(k=p.parameters)==null?void 0:k.docs,source:{originalSource:`{
  name: '2열 본문 (720 · 푸터 없음)',
  args: {
    title: '현금 결제',
    size: 'md',
    closable: true
  },
  render: args => ({
    components: {
      PosModalBase,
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
        <PosModalBase v-model:open="openValue" v-bind="args">
          <template #body>
            <div class="flex gap-6 pb-4 h-[572px]">
              <aside class="w-60 shrink-0 rounded-md bg-surface-muted p-4 flex flex-col gap-3">
                <UiSkeleton class="h-4 w-1/2" />
                <UiSkeleton class="h-4 w-full" />
                <UiSkeleton class="h-4 w-3/4" />
              </aside>
              <section class="flex-1 min-w-0 flex flex-col gap-3">
                <UiSkeleton class="h-10 w-full" />
                <UiSkeleton class="h-48 w-full" />
              </section>
            </div>
          </template>
        </PosModalBase>
      </div>
    \`
  })
}`,...(z=(M=p.parameters)==null?void 0:M.docs)==null?void 0:z.source}}};var S,h,y;c.parameters={...c.parameters,docs:{...(S=c.parameters)==null?void 0:S.docs,source:{originalSource:`{
  name: '내용이 길 때 (목록만 스크롤 — UiScrollArea)',
  args: {
    title: '보류 복원',
    size: 'sm',
    closable: true,
    class: 'h-162'
  },
  render: args => ({
    components: {
      PosModalBase,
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
        <PosModalBase v-model:open="openValue" v-bind="args">
          <template #body>
            <p class="shrink-0 py-3 text-xs text-muted">총 24건 (이 줄은 고정, 아래 목록만 스크롤)</p>
            <UiScrollArea class="flex-1 min-h-0">
              <div class="pb-6 flex flex-col gap-3">
                <UiSkeleton v-for="index in 24" :key="index" class="h-10 w-full shrink-0" />
              </div>
            </UiScrollArea>
          </template>
          <template #footer>
            <UiButton variant="destructive" size="lg">전체 삭제</UiButton>
          </template>
        </PosModalBase>
      </div>
    \`
  })
}`,...(y=(h=c.parameters)==null?void 0:h.docs)==null?void 0:y.source}}};const D=["Default","SingleButton","NoClose","Wide","TwoPanel","LongBody"];export{l as Default,c as LongBody,i as NoClose,n as SingleButton,p as TwoPanel,r as Wide,D as __namedExportsOrder,C as default};
