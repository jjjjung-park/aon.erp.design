import{cp as b}from"./iframe-EzxZ9YvN.js";import{_ as f}from"./PosToggle-CJms94GW.js";import"./preload-helper-FI0fEOG2.js";import"./PageTabs-Dm7f6c0m.js";const w={title:"POS/UI 패턴/PaymentMethod",tags:["autodocs"],parameters:{docs:{description:{component:["POS 결제 수단 버튼 묶음 (Figma `Pos-Button-Payment`, `결제수단 버튼 2x2·3x3`). 결제하기 화면 한 곳에서만 쓰여서 **컴포넌트가 아니라 화면에 직접 그리는 마크업 패턴**이다.","누르면 바로 결제 팝업이 뜨는 버튼이라 선택 상태는 보여 주지 않는다.","","```html",'<div class="pos-payment-list">','  <PosButton class="pos-payment-list__item" @click="…"><LucideCreditCard /><span>카드</span></PosButton>','  <PosButton class="pos-payment-list__item" @click="…"><LucideCoins /><span>현금</span></PosButton>',"  …","</div>","```","","- `.pos-payment-list`: 1~4개 → 2열·칸 높이 120, 5개 이상 → 3열·칸 높이 96 (CSS `:has`로 개수 판단). 최대 9개","- `.pos-payment-list__item`: 칸 모양 (흰 배경·회색 테두리·radius 8·좌우 24, 파랑 아이콘 24 + 글자 16px 세로 쌓기, hover 연파랑)","- 두 class 모두 `index.css` 맨 끝 `/*pos*/` 블록","- 아이콘: 카드 `LucideCreditCard`, 현금 `LucideCoins`, QR결제 `LucideQrCode`, 기타 `LucideEllipsis`","- **비활성 모양은 Figma에 없어 임시값** (회색 배경·옅은 글자)"].join(`
`)}}}},r=(_,h=-1)=>()=>({components:{PosButton:f},setup(){const L=b(""),P=[{label:"카드",value:"card",icon:"LucideCreditCard"},{label:"현금",value:"cash",icon:"LucideCoins"},{label:"QR결제",value:"qr",icon:"LucideQrCode"},...Array.from({length:6},(g,y)=>({label:"기타 결제",value:`etc${y+1}`,icon:"LucideEllipsis"}))].slice(0,_);return{selectValue:L,methodList:P,disabledIndex:h}},template:`
    <div class="flex w-[524px] flex-col gap-4 p-6 box-content">
      <div class="pos-payment-list">
        <PosButton
          v-for="(item, index) in methodList"
          :key="item.value"
          class="pos-payment-list__item"
          :disabled="index === disabledIndex"
          @click="selectValue = item.value"
        >
          <component :is="item.icon" />
          <span class="max-w-full truncate">{{ item.label }}</span>
        </PosButton>
      </div>
      <p class="text-xs text-muted">마지막으로 누른 결제 수단: {{ selectValue || '없음' }} (실제 화면에서는 여기서 결제 팝업이 열림)</p>
    </div>
  `}),e={name:"4개 (2열)",render:r(4)},s={name:"2개 (2열)",render:r(2)},t={name:"9개 (3열)",render:r(9)},a={name:"비활성 포함",render:r(4,2)};var o,n,i;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
  name: '4개 (2열)',
  render: renderWithCount(4)
}`,...(i=(n=e.parameters)==null?void 0:n.docs)==null?void 0:i.source}}};var c,d,l;s.parameters={...s.parameters,docs:{...(c=s.parameters)==null?void 0:c.docs,source:{originalSource:`{
  name: '2개 (2열)',
  render: renderWithCount(2)
}`,...(l=(d=s.parameters)==null?void 0:d.docs)==null?void 0:l.source}}};var m,p,u;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
  name: '9개 (3열)',
  render: renderWithCount(9)
}`,...(u=(p=t.parameters)==null?void 0:p.docs)==null?void 0:u.source}}};var x,C,v;a.parameters={...a.parameters,docs:{...(x=a.parameters)==null?void 0:x.docs,source:{originalSource:`{
  name: '비활성 포함',
  render: renderWithCount(4, 2)
}`,...(v=(C=a.parameters)==null?void 0:C.docs)==null?void 0:v.source}}};const F=["Four","Two","Nine","Disabled"];export{a as Disabled,e as Four,t as Nine,s as Two,F as __namedExportsOrder,w as default};
