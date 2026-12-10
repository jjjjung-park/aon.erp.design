import{cp as t,bD as B}from"./iframe-EzxZ9YvN.js";import{a as V}from"./PageTabs-Dm7f6c0m.js";import{e as b,_ as p,h as d,a as S,d as h}from"./PosToggle-CJms94GW.js";import"./preload-helper-FI0fEOG2.js";const K={title:"POS/템플릿/AmountModal",component:d,tags:["autodocs"],parameters:{layout:"centered",docs:{description:{component:['POS 금액 모달 — **왼쪽 금액 요약 칸 + 오른쪽 입력 영역**의 2열 틀. `PosModalBase`(`size="md"`)를 감싼 것으로, Figma 현금 결제·현금 영수증 발행·분할 결제(금액별·인원별·항목별)·상품 할인(비율·금액)·전체 할인 8개와 환불 모달이 같은 틀이다. 틀만 컴포넌트이고 안은 전부 슬롯이다.',"","- 크기: 가로 720 × 세로 **최소 620** (헤더 56 + 본문 564, 푸터 없음). 620은 사용자 결정(2026-12-09 — Figma가 현금 628·분할/할인 600으로 제각각이라 통일, 600이면 현금 영수증 발행이 잘림). **고정이 아니라 최소**라서 오른쪽 목록이 길어지면 화면 높이(위아래 32 여백)까지 커진다","- 본문: 좌우 16(`PosModalBase`의 md 여백)·아래 16·위 0(헤더 바로 아래), 두 칸 사이 24","- `#left-area` 슬롯: 왼쪽 회색 칸. 너비 240 **고정**(Figma 244와 4 차이는 의도), radius 8·안쪽 20, 세로 flex + `justify-between`이라 자식 두 덩어리를 주면 위·아래로 나뉜다. 금액 줄은 `pos-info-list`. **칸에 `h-full`을 주지 않는다** — 주면 옆 칸과 높이가 같아지는 기본 동작이 꺼져서 내용만큼만 보인다. 내용이 없어도 회색은 본문 끝(아래 여백 16)까지 내려온다","- `#right-area` 슬롯: 오른쪽 입력 영역. 남는 너비(424)를 차지하는 세로 flex + `justify-between`. **칸 사이 간격은 틀이 주지 않는다** — 스토리처럼 화면에서 `gap-6` 래퍼를 두거나 직접 정한다. 기본 슬롯은 없다 (옛 `#summary`·기본 슬롯은 이름이 바뀌었다)","- 초기화·적용 동작(사용자 결정 2026-12-09, 할인 3종·분할 금액별 공통): **초기화는 입력값만 비운다** (모달은 그대로, 반영 안 됨) / **적용만 반영하고 닫는다** / X·ESC는 반영 없이 닫는다. 스토리의 상품 할인에 이 연결을 해 두었다","- 푸터는 없다. 동작 버튼은 `PosKeypadSet`의 `#footer`(키패드 맨 아래) 또는 오른쪽 칸 맨 아래에 둔다",'- 스크롤: 모달 전체가 아니라 목록만. 오른쪽 칸은 모달 높이를 따라가므로 스크롤이 필요한 목록은 `<UiScrollArea class="flex-1 min-h-0">`로 감싼다 — 목록이 길어지면 모달이 화면 높이까지 커지고, 거기서 멈춘 뒤부터 목록이 스크롤된다. 위의 탭·입력과 아래 버튼은 그대로 고정된다',"- props: `title`, `closable`(기본 true), `v-model:open` — `PosModalBase`와 같다. 크기·푸터·본문 여백은 고정이라 prop으로 열어 두지 않았다","- 오른쪽 칸 높이는 620일 때 548. Figma가 600 기준(528)이라 키패드가 20 더 길다 — 디자이너가 620으로 맞춘 뒤 키패드 위치를 다시 확인해야 한다","- 스토리는 「모달 열기」 버튼으로 연다 (문서 화면에서 모달이 겹쳐 뜨지 않게)"].join(`
`)}}},argTypes:{title:{control:"text"},closable:{control:"boolean"}}},A=[{label:"비율(%) 할인",value:"percent"},{label:"금액 할인(원)",value:"amount"}],a={name:"상품 할인 (라디오 + 키패드)",args:{title:"상품 할인",closable:!0},render:s=>({components:{PosAmountModal:d,PosButton:p,PosKeypadSet:b,PosRadioGroup:S},setup(){const l=t(!1),e=t("percent"),n=t("20");return{args:s,openValue:l,discountType:e,inputValue:n,discountList:A}},template:`
      <div class="p-6">
        <PosButton variant="outline" size="md" @click="openValue = true">모달 열기</PosButton>
        <PosAmountModal v-model:open="openValue" v-bind="args">
          <template #left-area>
            <div class="flex flex-col gap-3">
              <div class="flex flex-col gap-1">
                <p class="text-sm font-bold">PERTEX® T Down jacket</p>
                <p class="text-xs text-muted">TNCO0TUNSO01BLKS | Small, Red</p>
              </div>
              <div class="pos-info-list gap-1.5">
                <dl class="pos-info-list__item"><dt>최초가</dt><dd>100,000원</dd></dl>
                <dl class="pos-info-list__item pos-info-list__item--detail"><dt>기본 할인</dt><dd>-10%(10,000원)</dd></dl>
                <dl class="pos-info-list__item pos-info-list__item--detail"><dt>상품 할인</dt><dd class="text-danger">-20%(18,000원)</dd></dl>
              </div>
            </div>
            <div class="flex flex-col gap-3">
              <UiSeparator class="!mx-0 data-[orientation=horizontal]:h-px bg-border" />
              <dl class="pos-info-list__item pos-info-list__item--vertical"><dt>현재 판매가</dt><dd class="text-lg">72,000원</dd></dl>
            </div>
          </template>

          <template #right-area>
            <div class="flex flex-col gap-6 flex-1 min-h-0">
              <PosRadioGroup v-model="discountType" :item-list="discountList" />
              <PosKeypadSet
                v-model="inputValue"
                :type="discountType"
                :label="discountType === 'percent' ? '비율 입력' : '금액 입력'"
                :max-length="discountType === 'percent' ? 5 : 9"
                class="flex-1"
              >
                <template #footer>
                  <PosButton variant="outline" size="lg" @click="inputValue = ''">초기화</PosButton>
                  <PosButton variant="primary" size="lg" class="col-span-2" @click="openValue = false">적용</PosButton>
                </template>
              </PosKeypadSet>
            </div>
          </template>
        </PosAmountModal>
      </div>
    `})},o={name:"현금 결제 (키패드만)",args:{title:"현금 결제",closable:!0},render:s=>({components:{PosAmountModal:d,PosButton:p,PosKeypadSet:b},setup(){const l=t(!1),e=t("50000");return{args:s,openValue:l,inputValue:e}},template:`
      <div class="p-6">
        <PosButton variant="outline" size="md" @click="openValue = true">모달 열기</PosButton>
        <PosAmountModal v-model:open="openValue" v-bind="args">
          <template #left-area>
            <dl class="pos-info-list__item pos-info-list__item--vertical"><dt>이번 결제 금액</dt><dd class="text-lg text-primary">44,680원</dd></dl>
            <div class="flex flex-col gap-3">
              <div class="pos-info-list gap-1.5">
                <dl class="pos-info-list__item"><dt>총 결제 금액</dt><dd>44,680원</dd></dl>
                <dl class="pos-info-list__item"><dt>받은 금액</dt><dd>50,000원</dd></dl>
                <dl class="pos-info-list__item"><dt>거스름돈</dt><dd>5,320원</dd></dl>
              </div>
              <UiSeparator class="!mx-0 data-[orientation=horizontal]:h-px bg-border" />
              <dl class="pos-info-list__item pos-info-list__item--vertical"><dt>결제 후 잔액</dt><dd class="text-lg">0원</dd></dl>
            </div>
          </template>

          <template #right-area>
            <PosKeypadSet v-model="inputValue" label="받은 금액 입력" type="amount" :max-length="9" class="flex-1">
              <template #option>
                <UiButton variant="ghost" class="text-muted"><LucideMinus class="size-4" />10원 절삭</UiButton>
              </template>
              <template #footer>
                <PosButton variant="outline" size="lg">현금 영수증 발행</PosButton>
                <PosButton variant="primary" size="lg" class="col-span-2">결제 완료</PosButton>
              </template>
            </PosKeypadSet>
          </template>
        </PosAmountModal>
      </div>
    `})},i={name:"분할 결제 인원별 (키패드 없음)",args:{title:"분할 결제",closable:!0},render:s=>({components:{PosAmountModal:d,PosButton:p,PosQuantity:h,LineTabs:V},setup(){const l=t(!1),e=t("person"),n=B(()=>[{label:"금액별",value:"amount"},{label:"인원별",value:"person"},{label:"상품별",value:"item"}].map(r=>({...r,active:r.value===e.value}))),y=t(3);return{args:s,openValue:l,tabValue:e,tabList:n,personCount:y}},template:`
      <div class="p-6">
        <PosButton variant="outline" size="md" @click="openValue = true">모달 열기</PosButton>
        <PosAmountModal v-model:open="openValue" v-bind="args">
          <template #left-area>
            <dl class="pos-info-list__item pos-info-list__item--vertical"><dt>이번 결제 금액</dt><dd class="text-lg text-primary">33,333원</dd></dl>
            <div class="pos-info-list gap-1.5">
              <dl class="pos-info-list__item"><dt>총 결제 금액</dt><dd>100,000원</dd></dl>
              <dl class="pos-info-list__item"><dt>남은 결제 금액</dt><dd>100,000원</dd></dl>
            </div>
          </template>

          <template #right-area>
            <div class="flex flex-col gap-6 flex-1 min-h-0">
              <LineTabs :tab-list="tabList" @change="tabValue = $event" />
              <PosQuantity v-model="personCount" underline label="인원 수 입력" :max="10" class="w-full" />
              <UiScrollArea class="flex-1 min-h-0">
                <div class="pos-info-list gap-3">
                  <dl v-for="n in personCount" :key="n" class="pos-info-list__item"><dt>{{ n }}회차</dt><dd>33,333원</dd></dl>
                </div>
              </UiScrollArea>
              <PosButton variant="primary" size="lg" class="w-full">적용</PosButton>
            </div>
          </template>
        </PosAmountModal>
      </div>
    `})};var c,u,m;a.parameters={...a.parameters,docs:{...(c=a.parameters)==null?void 0:c.docs,source:{originalSource:`{
  name: '상품 할인 (라디오 + 키패드)',
  args: {
    title: '상품 할인',
    closable: true
  },
  render: args => ({
    components: {
      PosAmountModal,
      PosButton,
      PosKeypadSet,
      PosRadioGroup
    },
    setup() {
      const openValue = ref(false);
      const discountType = ref<'percent' | 'amount'>('percent');
      const inputValue = ref('20');
      return {
        args,
        openValue,
        discountType,
        inputValue,
        discountList
      };
    },
    template: \`
      <div class="p-6">
        <PosButton variant="outline" size="md" @click="openValue = true">모달 열기</PosButton>
        <PosAmountModal v-model:open="openValue" v-bind="args">
          <template #left-area>
            <div class="flex flex-col gap-3">
              <div class="flex flex-col gap-1">
                <p class="text-sm font-bold">PERTEX® T Down jacket</p>
                <p class="text-xs text-muted">TNCO0TUNSO01BLKS | Small, Red</p>
              </div>
              <div class="pos-info-list gap-1.5">
                <dl class="pos-info-list__item"><dt>최초가</dt><dd>100,000원</dd></dl>
                <dl class="pos-info-list__item pos-info-list__item--detail"><dt>기본 할인</dt><dd>-10%(10,000원)</dd></dl>
                <dl class="pos-info-list__item pos-info-list__item--detail"><dt>상품 할인</dt><dd class="text-danger">-20%(18,000원)</dd></dl>
              </div>
            </div>
            <div class="flex flex-col gap-3">
              <UiSeparator class="!mx-0 data-[orientation=horizontal]:h-px bg-border" />
              <dl class="pos-info-list__item pos-info-list__item--vertical"><dt>현재 판매가</dt><dd class="text-lg">72,000원</dd></dl>
            </div>
          </template>

          <template #right-area>
            <div class="flex flex-col gap-6 flex-1 min-h-0">
              <PosRadioGroup v-model="discountType" :item-list="discountList" />
              <PosKeypadSet
                v-model="inputValue"
                :type="discountType"
                :label="discountType === 'percent' ? '비율 입력' : '금액 입력'"
                :max-length="discountType === 'percent' ? 5 : 9"
                class="flex-1"
              >
                <template #footer>
                  <PosButton variant="outline" size="lg" @click="inputValue = ''">초기화</PosButton>
                  <PosButton variant="primary" size="lg" class="col-span-2" @click="openValue = false">적용</PosButton>
                </template>
              </PosKeypadSet>
            </div>
          </template>
        </PosAmountModal>
      </div>
    \`
  })
}`,...(m=(u=a.parameters)==null?void 0:u.docs)==null?void 0:m.source}}};var f,v,_;o.parameters={...o.parameters,docs:{...(f=o.parameters)==null?void 0:f.docs,source:{originalSource:`{
  name: '현금 결제 (키패드만)',
  args: {
    title: '현금 결제',
    closable: true
  },
  render: args => ({
    components: {
      PosAmountModal,
      PosButton,
      PosKeypadSet
    },
    setup() {
      const openValue = ref(false);
      const inputValue = ref('50000');
      return {
        args,
        openValue,
        inputValue
      };
    },
    template: \`
      <div class="p-6">
        <PosButton variant="outline" size="md" @click="openValue = true">모달 열기</PosButton>
        <PosAmountModal v-model:open="openValue" v-bind="args">
          <template #left-area>
            <dl class="pos-info-list__item pos-info-list__item--vertical"><dt>이번 결제 금액</dt><dd class="text-lg text-primary">44,680원</dd></dl>
            <div class="flex flex-col gap-3">
              <div class="pos-info-list gap-1.5">
                <dl class="pos-info-list__item"><dt>총 결제 금액</dt><dd>44,680원</dd></dl>
                <dl class="pos-info-list__item"><dt>받은 금액</dt><dd>50,000원</dd></dl>
                <dl class="pos-info-list__item"><dt>거스름돈</dt><dd>5,320원</dd></dl>
              </div>
              <UiSeparator class="!mx-0 data-[orientation=horizontal]:h-px bg-border" />
              <dl class="pos-info-list__item pos-info-list__item--vertical"><dt>결제 후 잔액</dt><dd class="text-lg">0원</dd></dl>
            </div>
          </template>

          <template #right-area>
            <PosKeypadSet v-model="inputValue" label="받은 금액 입력" type="amount" :max-length="9" class="flex-1">
              <template #option>
                <UiButton variant="ghost" class="text-muted"><LucideMinus class="size-4" />10원 절삭</UiButton>
              </template>
              <template #footer>
                <PosButton variant="outline" size="lg">현금 영수증 발행</PosButton>
                <PosButton variant="primary" size="lg" class="col-span-2">결제 완료</PosButton>
              </template>
            </PosKeypadSet>
          </template>
        </PosAmountModal>
      </div>
    \`
  })
}`,...(_=(v=o.parameters)==null?void 0:v.docs)==null?void 0:_.source}}};var g,P,x;i.parameters={...i.parameters,docs:{...(g=i.parameters)==null?void 0:g.docs,source:{originalSource:`{
  name: '분할 결제 인원별 (키패드 없음)',
  args: {
    title: '분할 결제',
    closable: true
  },
  render: args => ({
    components: {
      PosAmountModal,
      PosButton,
      PosQuantity,
      LineTabs
    },
    setup() {
      const openValue = ref(false);
      const tabValue = ref('person');
      const tabList = computed(() => [{
        label: '금액별',
        value: 'amount'
      }, {
        label: '인원별',
        value: 'person'
      }, {
        label: '상품별',
        value: 'item'
      }].map(item => ({
        ...item,
        active: item.value === tabValue.value
      })));
      const personCount = ref(3);
      return {
        args,
        openValue,
        tabValue,
        tabList,
        personCount
      };
    },
    template: \`
      <div class="p-6">
        <PosButton variant="outline" size="md" @click="openValue = true">모달 열기</PosButton>
        <PosAmountModal v-model:open="openValue" v-bind="args">
          <template #left-area>
            <dl class="pos-info-list__item pos-info-list__item--vertical"><dt>이번 결제 금액</dt><dd class="text-lg text-primary">33,333원</dd></dl>
            <div class="pos-info-list gap-1.5">
              <dl class="pos-info-list__item"><dt>총 결제 금액</dt><dd>100,000원</dd></dl>
              <dl class="pos-info-list__item"><dt>남은 결제 금액</dt><dd>100,000원</dd></dl>
            </div>
          </template>

          <template #right-area>
            <div class="flex flex-col gap-6 flex-1 min-h-0">
              <LineTabs :tab-list="tabList" @change="tabValue = $event" />
              <PosQuantity v-model="personCount" underline label="인원 수 입력" :max="10" class="w-full" />
              <UiScrollArea class="flex-1 min-h-0">
                <div class="pos-info-list gap-3">
                  <dl v-for="n in personCount" :key="n" class="pos-info-list__item"><dt>{{ n }}회차</dt><dd>33,333원</dd></dl>
                </div>
              </UiScrollArea>
              <PosButton variant="primary" size="lg" class="w-full">적용</PosButton>
            </div>
          </template>
        </PosAmountModal>
      </div>
    \`
  })
}`,...(x=(P=i.parameters)==null?void 0:P.docs)==null?void 0:x.source}}};const U=["Discount","Cash","SplitByPerson"];export{o as Cash,a as Discount,i as SplitByPerson,U as __namedExportsOrder,K as default};
