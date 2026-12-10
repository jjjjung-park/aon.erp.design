import{cp as S}from"./iframe-EzxZ9YvN.js";import{e as x,_ as b}from"./PosToggle-CJms94GW.js";import"./preload-helper-FI0fEOG2.js";import"./PageTabs-Dm7f6c0m.js";const K={title:"POS/UI 패턴/KeypadSet",component:x,tags:["autodocs"],parameters:{docs:{description:{component:["POS 금액 입력 칸 + 숫자 키패드 (Figma `Amount Input` + `Calculator`). 모든 화면에서 항상 같이 나와서 한 파일로 만들었다. 현금결제·현금 영수증·분할결제(금액별)·전체할인·상품할인(금액/비율) 모달에서 쓴다.","","- 위: 라벨(14px 회색) / 밑줄형 입력칸(높이 42, 밑줄 2px, 값 24px 굵게) / 안내 문구(12px 회색)",'- 아래: 키패드 3열, 키 높이 64, 간격 8. 키는 `<PosButton class="pos-keypad-key">` (묶음 class는 index.css 맨 끝 /*pos*/ 블록). 입력 영역과 간격 16',"- 높이: 바깥 div가 `h-full`이라 **부모 높이가 정해져 있으면** 그만큼 늘어나고, 10원 절삭 + 키패드 묶음이 바닥에 붙는다. 부모 높이가 내용만큼(auto)이면 효과 없음","- Figma 칸 높이: 현금결제 540 (왼쪽 패널에 맞춰 늘어남), 나머지 464 (탭·라디오 아래 남은 높이). 스토리는 이 높이를 부모로 줌",'- 같은 부모 안에 다른 요소가 같이 있으면(현금 영수증: 안내 문구·구분 라디오) `h-full` 대신 화면에서 `class="flex-1"`을 넘긴다 (class는 바깥 div에 자동으로 붙음)',"- `v-model`: 입력값 문자열. 숫자·`00`·`010`·`.`은 뒤에 붙이고, `←`는 한 글자 지운다","- 키패드·×를 눌러도 입력칸 포커스(커서)가 빠지지 않는다 (`@mousedown.prevent`)","- 밑줄: 값이 있거나 포커스가 있으면 파랑, 아니면 회색 / 지우기(×): 값이 있으면 보임",'- props: `label`(기본 "금액 입력"), `description`, `type`, `maxLength`(넘치는 입력 무시)',"- `type`: 단위와 왼쪽 아래 키를 함께 정한다 — `amount`(기본): 원·`00` / `percent`: %·`.` / `phone`: 단위 없음·`010`",'- `@press`: 누른 키 (`"0"`~`"9"`, `"00"`, `"010"`, `"."`, `"backspace"`)',"- `#option` 슬롯: 입력칸과 키패드 사이 오른쪽 정렬 줄 (현금결제 `10원 절삭`)","- `#footer` 슬롯: 키패드 맨 아래 동작 버튼. 3열 그리드 안이라 `col-span-2`로 너비를 정한다",'- 입력은 키패드로만 해서 `inputmode="none"` (태블릿 화면 키보드 안 뜸)',"- **콤마(50,000)·폰번호 하이픈(010-0000-0000) 표시, `.` 중복 입력 막기는 개발에서 처리** — 받은 문자열을 그대로 보여준다"].join(`
`)}}},argTypes:{label:{control:"text"},description:{control:"text"},type:{control:"inline-radio",options:["amount","percent","phone"]},maxLength:{control:"number"}}},s=(h,v,y)=>f=>({components:{PosKeypadSet:x,PosButton:b},setup(){const z=S(h);return{args:f,inputValue:z}},template:`
    <div class="w-[420px] ${v} p-6 box-content">
      <PosKeypadSet v-model="inputValue" v-bind="args">
        ${y}
      </PosKeypadSet>
    </div>
  `}),e={name:"현금결제",args:{label:"받은 금액 입력",type:"amount",maxLength:9},render:s("50000","h-[540px]",`
    <template #option>
      <UiButton variant="ghost" class="text-muted"><LucideMinus class="size-4" />10원 절삭</UiButton>
    </template>
    <template #footer>
      <PosButton variant="outline" size="lg">현금 영수증 발행</PosButton>
      <PosButton variant="primary" size="lg" class="col-span-2">결제 완료</PosButton>
    </template>
  `)},t={name:"현금 영수증 발행 (단위 없음)",args:{label:"번호 입력",type:"phone",maxLength:11},render:s("","h-[464px]",`
    <template #footer>
      <PosButton variant="outline" size="lg">이전 화면으로</PosButton>
      <PosButton variant="primary" size="lg" class="col-span-2">발행 완료</PosButton>
    </template>
  `)},o={name:"분할결제 금액별 (안내 문구)",args:{label:"금액 입력",type:"amount",description:"1회차",maxLength:9},render:s("5000","h-[464px]",`
    <template #footer>
      <PosButton variant="outline" size="lg">초기화</PosButton>
      <PosButton variant="primary" size="lg" class="col-span-2">적용</PosButton>
    </template>
  `)},a={name:"상품할인 비율 (%)",args:{label:"비율 입력",type:"percent",maxLength:5},render:s("20","h-[464px]",`
    <template #footer>
      <PosButton variant="outline" size="lg">초기화</PosButton>
      <PosButton variant="primary" size="lg" class="col-span-2">적용</PosButton>
    </template>
  `)};var n,r,p;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
  name: '현금결제',
  args: {
    label: '받은 금액 입력',
    type: 'amount',
    maxLength: 9
  },
  render: renderScreen('50000', 'h-[540px]', \`
    <template #option>
      <UiButton variant="ghost" class="text-muted"><LucideMinus class="size-4" />10원 절삭</UiButton>
    </template>
    <template #footer>
      <PosButton variant="outline" size="lg">현금 영수증 발행</PosButton>
      <PosButton variant="primary" size="lg" class="col-span-2">결제 완료</PosButton>
    </template>
  \`)
}`,...(p=(r=e.parameters)==null?void 0:r.docs)==null?void 0:p.source}}};var l,i,c;t.parameters={...t.parameters,docs:{...(l=t.parameters)==null?void 0:l.docs,source:{originalSource:`{
  name: '현금 영수증 발행 (단위 없음)',
  args: {
    label: '번호 입력',
    type: 'phone',
    maxLength: 11
  },
  render: renderScreen('', 'h-[464px]', \`
    <template #footer>
      <PosButton variant="outline" size="lg">이전 화면으로</PosButton>
      <PosButton variant="primary" size="lg" class="col-span-2">발행 완료</PosButton>
    </template>
  \`)
}`,...(c=(i=t.parameters)==null?void 0:i.docs)==null?void 0:c.source}}};var m,u,d;o.parameters={...o.parameters,docs:{...(m=o.parameters)==null?void 0:m.docs,source:{originalSource:`{
  name: '분할결제 금액별 (안내 문구)',
  args: {
    label: '금액 입력',
    type: 'amount',
    description: '1회차',
    maxLength: 9
  },
  render: renderScreen('5000', 'h-[464px]', \`
    <template #footer>
      <PosButton variant="outline" size="lg">초기화</PosButton>
      <PosButton variant="primary" size="lg" class="col-span-2">적용</PosButton>
    </template>
  \`)
}`,...(d=(u=o.parameters)==null?void 0:u.docs)==null?void 0:d.source}}};var g,P,B;a.parameters={...a.parameters,docs:{...(g=a.parameters)==null?void 0:g.docs,source:{originalSource:`{
  name: '상품할인 비율 (%)',
  args: {
    label: '비율 입력',
    type: 'percent',
    maxLength: 5
  },
  render: renderScreen('20', 'h-[464px]', \`
    <template #footer>
      <PosButton variant="outline" size="lg">초기화</PosButton>
      <PosButton variant="primary" size="lg" class="col-span-2">적용</PosButton>
    </template>
  \`)
}`,...(B=(P=a.parameters)==null?void 0:P.docs)==null?void 0:B.source}}};const k=["Cash","CashReceipt","Split","Percent"];export{e as Cash,t as CashReceipt,a as Percent,o as Split,k as __namedExportsOrder,K as default};
