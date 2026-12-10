import{cp as h}from"./iframe-EzxZ9YvN.js";import{d as m}from"./PosToggle-CJms94GW.js";import"./preload-helper-FI0fEOG2.js";import"./PageTabs-Dm7f6c0m.js";const _={title:"POS/UI 패턴/Quantity",component:m,tags:["autodocs"],parameters:{docs:{description:{component:["POS 수량 입력. 기본은 상자형(Figma 주문 상품 행의 `Input-Base` lg + −/+, 주문·교환 주문·주문 상세), `underline`이면 밑줄형(Figma 분할결제 인원별).","","- 안: `UiNumberField` (reka-ui). −/+ 누르면 1씩 바뀌고, 최소·최대에 닿으면 버튼이 자동으로 비활성","- 모양: 128×32, 회색 테두리·radius 4·흰 배경·좌우 8, 숫자 14px 굵게 가운데. 입력칸 포커스 시 테두리 파랑","- 아이콘: 누를 수 있으면 회색(`text-muted`, Figma `icon/muted`), 못 누르면 연회색(`text-disabled-text`, Figma `icon/subtle`)","- `v-model`: 숫자 / `min`: 최소값(기본 1) / `max`: 최대값(재고 등, 없으면 제한 없음) / `disabled`: 전체 비활성","- `underline`: 밑줄형 (높이 44, 밑줄 2px, 숫자 24px). 안 주면 상자형 / `label`: 위 라벨(14px 회색)","- 너비는 `w-32`. 다르게 쓰려면 class를 넘기면 된다 (바깥에 자동으로 붙음)"].join(`
`)}}},argTypes:{underline:{control:"boolean"},label:{control:"text"},min:{control:"number"},max:{control:"number"}}},t=o=>d=>({components:{PosQuantity:m},setup(){const F=h(o);return{args:d,quantityValue:F}},template:`
    <div class="flex items-center gap-4 p-6">
      <PosQuantity v-model="quantityValue" v-bind="args" />
      <span class="text-xs text-muted">값: {{ quantityValue }}</span>
    </div>
  `}),e={name:"기본 (최소값 1 → − 비활성)",render:t(1)},a={name:"여러 개",render:t(3)},r={name:"최대값 (max 5 → + 비활성)",args:{max:5},render:t(5)},n={name:"비활성",args:{disabled:!0},render:t(0)},s={name:"밑줄형 (분할결제 인원별)",args:{underline:!0,label:"인원 수 입력",max:10},render:o=>({components:{PosQuantity:m},setup(){const d=h(5);return{args:o,personValue:d}},template:`
      <div class="flex items-end gap-1 p-6">
        <PosQuantity v-model="personValue" v-bind="args" />
        <span class="mb-3 text-md font-bold">번 나눠서 결제</span>
      </div>
    `})};var i,l,u;e.parameters={...e.parameters,docs:{...(i=e.parameters)==null?void 0:i.docs,source:{originalSource:`{
  name: '기본 (최소값 1 → − 비활성)',
  render: renderWithValue(1)
}`,...(u=(l=e.parameters)==null?void 0:l.docs)==null?void 0:u.source}}};var c,p,x;a.parameters={...a.parameters,docs:{...(c=a.parameters)==null?void 0:c.docs,source:{originalSource:`{
  name: '여러 개',
  render: renderWithValue(3)
}`,...(x=(p=a.parameters)==null?void 0:p.docs)==null?void 0:x.source}}};var g,b,f;r.parameters={...r.parameters,docs:{...(g=r.parameters)==null?void 0:g.docs,source:{originalSource:`{
  name: '최대값 (max 5 → + 비활성)',
  args: {
    max: 5
  },
  render: renderWithValue(5)
}`,...(f=(b=r.parameters)==null?void 0:b.docs)==null?void 0:f.source}}};var v,V,y;n.parameters={...n.parameters,docs:{...(v=n.parameters)==null?void 0:v.docs,source:{originalSource:`{
  name: '비활성',
  args: {
    disabled: true
  } as Record<string, unknown>,
  render: renderWithValue(0)
}`,...(y=(V=n.parameters)==null?void 0:V.docs)==null?void 0:y.source}}};var P,Q,S;s.parameters={...s.parameters,docs:{...(P=s.parameters)==null?void 0:P.docs,source:{originalSource:`{
  name: '밑줄형 (분할결제 인원별)',
  args: {
    underline: true,
    label: '인원 수 입력',
    max: 10
  },
  render: args => ({
    components: {
      PosQuantity
    },
    setup() {
      const personValue = ref(5);
      return {
        args,
        personValue
      };
    },
    template: \`
      <div class="flex items-end gap-1 p-6">
        <PosQuantity v-model="personValue" v-bind="args" />
        <span class="mb-3 text-md font-bold">번 나눠서 결제</span>
      </div>
    \`
  })
}`,...(S=(Q=s.parameters)==null?void 0:Q.docs)==null?void 0:S.source}}};const q=["Default","Multiple","Max","Disabled","Underline"];export{e as Default,n as Disabled,r as Max,a as Multiple,s as Underline,q as __namedExportsOrder,_ as default};
