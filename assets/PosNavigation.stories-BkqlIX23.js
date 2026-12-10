import{g as l,_ as v}from"./PosToggle-CJms94GW.js";import"./iframe-EzxZ9YvN.js";import"./preload-helper-FI0fEOG2.js";import"./PageTabs-Dm7f6c0m.js";const x={title:"POS/레이아웃/Navigation",component:l,tags:["autodocs"],parameters:{docs:{description:{component:["POS 화면 맨 위 줄 (Figma `Navigation`). 주문·결제/환불 내역·각종 상세 화면에서 쓴다. 높이 40, 가운데 정렬 (2026-11-30 사용자 구조 변경 — 탭 아래 회색 선 없음)","","- **탭형(기본)**: 왼쪽 탭(`LineTabs`) + 오른쪽 슬롯",'  - 탭은 "주문/결제"(`order`)·"결제/환불 내역"(`history`) 두 개로 고정 (컴포넌트 안에 있음)',"  - `tabValue`(v-model 가능): 선택된 탭 (`order` 기본 — 주문 화면 / `history` — 결제/환불 내역·각 상세 화면). 탭을 누르면 선택이 바뀌고 `@change`로 누른 탭 value를 알림","- **이전 화면형(`back`)**: 왼쪽 뒤로 버튼(`UiButton` ghost lg, 16px) + 오른쪽 슬롯",'  - `title`: 버튼 글자(기본 "이전 화면으로", 화면에서는 "주문 목록 상세" 같은 화면 이름) / `@back`: 뒤로 버튼 누름',"- **오른쪽 슬롯(기본 슬롯)은 두 형 모두 공통** — 화면마다 넣는 것이 다름",'  - 주문 화면: 유틸 버튼 `<PosButton variant="ghost" size="sm">` 사이에 `<UiSeparator orientation="vertical" size="sm" />`','  - 상세 화면: 시간 `<span class="caption__bold text-muted">주문시간 : 26.05.03 19:30</span>`',"- 탭 이동(주소 바꾸기)·뒤로 가기는 개발에서 `@change`·`@back`에 연결"].join(`
`)}}},argTypes:{back:{control:"boolean"},tabValue:{control:"inline-radio",options:["order","history"]},title:{control:"text"}}},o=b=>g=>({components:{PosNavigation:l,PosButton:v},setup(){return{args:g}},template:`
    <div class="w-[976px] px-6 box-content">
      <PosNavigation v-bind="args">
        ${b}
      </PosNavigation>
    </div>
  `}),h=`
  <PosButton variant="ghost" size="sm"><LucideSearch class="size-3" />상품 검색</PosButton>
  <UiSeparator orientation="vertical" size="sm" />
  <PosButton variant="ghost" size="sm"><LucideTrash class="size-3" />목록 비우기</PosButton>
  <UiSeparator orientation="vertical" size="sm" />
  <PosButton variant="ghost" size="sm"><LucideRotateCcw class="size-3" />할인 초기화</PosButton>
`,t={name:"탭 + 버튼 (주문)",args:{tabValue:"order"},render:o(h)},a={name:"탭만 (결제/환불 내역)",args:{tabValue:"history"},render:o("")},e={name:"이전 화면 (주문 목록 상세)",args:{back:!0,title:"주문 목록 상세"},render:o('<span class="caption__bold text-muted">주문시간 : 26.05.03 19:30</span>')};var s,r,n;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
  name: '탭 + 버튼 (주문)',
  args: {
    tabValue: 'order'
  },
  render: renderTab(utilButtons)
}`,...(n=(r=t.parameters)==null?void 0:r.docs)==null?void 0:n.source}}};var i,c,d;a.parameters={...a.parameters,docs:{...(i=a.parameters)==null?void 0:i.docs,source:{originalSource:`{
  name: '탭만 (결제/환불 내역)',
  args: {
    tabValue: 'history'
  },
  render: renderTab('')
}`,...(d=(c=a.parameters)==null?void 0:c.docs)==null?void 0:d.source}}};var m,u,p;e.parameters={...e.parameters,docs:{...(m=e.parameters)==null?void 0:m.docs,source:{originalSource:`{
  name: '이전 화면 (주문 목록 상세)',
  args: {
    back: true,
    title: '주문 목록 상세'
  },
  render: renderTab('<span class="caption__bold text-muted">주문시간 : 26.05.03 19:30</span>')
}`,...(p=(u=e.parameters)==null?void 0:u.docs)==null?void 0:p.source}}};const z=["TabWithButtons","TabOnly","Back"];export{e as Back,a as TabOnly,t as TabWithButtons,z as __namedExportsOrder,x as default};
