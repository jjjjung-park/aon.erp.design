import{cp as l}from"./iframe-EzxZ9YvN.js";import{a as o}from"./PosToggle-CJms94GW.js";import"./preload-helper-FI0fEOG2.js";import"./PageTabs-Dm7f6c0m.js";const R={title:"POS/기초/RadioGroup",component:o,tags:["autodocs"],parameters:{docs:{description:{component:["붙어 있는 텍스트 버튼 묶음 (Figma AON `ToggleButton` / `ToggleButtonGroup`). 여러 칸 중 **하나만** 고른다. 할인 모달(비율/금액)과 결제/환불 내역 상세 조회 모달(결제 상태·결제 유형·환급 이력)에서 쓴다.","","- 안: `UiRadioGroup` + reka `RadioGroupItem` (라디오라서 항상 하나만 선택되고, 선택된 칸을 다시 눌러도 풀리지 않음. `UiToggleGroup`은 다시 누르면 풀려서 안 씀)","- 모양: 칸끼리 간격 없이 붙고 너비는 똑같이 나눔. 회색 테두리 1px, 바깥 모서리만 radius 4, 글자 회색 굵게","- 선택: 파랑 테두리 + 연파랑 배경 + 파랑 글자 (Figma `border/brand`, `surface/brand-subtle`). Figma에 hover·비활성 모양은 없음","- `v-model`: 선택된 칸의 value. 처음 선택값은 화면에서 넘긴다 (안 넘기면 아무것도 선택 안 된 상태)","- `itemList`: `{ label, value }` 목록","- `size`: `md`(기본, 높이 40·14px — 할인 모달) / `sm`(높이 32·12px — 상세 조회)","- 너비는 부모만큼 늘어남. 라벨(상세 조회의 「결제 상태」 등)은 옆 입력칸들과 같은 라벨이라 화면에서 붙인다"].join(`
`)}}},argTypes:{size:{control:"inline-radio",options:["md","sm"]}}},x=[{label:"비율(%) 할인",value:"percent"},{label:"금액 할인(원)",value:"amount"}],e={name:"할인 모달 (md)",args:{itemList:x,size:"md"},render:s=>({components:{PosRadioGroup:o},setup(){const t=l("amount");return{args:s,discountType:t}},template:`
      <div class="w-[420px] p-6 box-content">
        <PosRadioGroup v-model="discountType" v-bind="args" />
      </div>
    `})},a={name:"상세 조회 모달 (sm)",args:{size:"sm"},render:s=>({components:{PosRadioGroup:o},setup(){const t=[{label:"전체",value:"all"},{label:"결제 완료",value:"paid"},{label:"환불",value:"refund"},{label:"교환",value:"exchange"}],m=[{label:"전체",value:"all"},{label:"카드",value:"card"},{label:"현금",value:"cash"},{label:"해외/간편",value:"easy"},{label:"기타",value:"etc"}],p=[{label:"전체",value:"all"},{label:"있음",value:"yes"},{label:"없음",value:"no"}],v=l("all"),b=l("all"),f=l("all");return{args:s,statusList:t,methodList:m,refundList:p,statusValue:v,methodValue:b,refundValue:f}},template:`
      <div class="flex w-[432px] flex-col gap-6 p-6 box-content">
        <div class="flex flex-col gap-2">
          <UiLabel class="text-xs font-normal">결제 상태</UiLabel>
          <PosRadioGroup v-model="statusValue" :item-list="statusList" v-bind="args" />
        </div>
        <div class="flex flex-col gap-2">
          <UiLabel class="text-xs font-normal">결제 유형</UiLabel>
          <PosRadioGroup v-model="methodValue" :item-list="methodList" v-bind="args" />
        </div>
        <div class="flex flex-col gap-2">
          <UiLabel class="text-xs font-normal">환급 이력</UiLabel>
          <PosRadioGroup v-model="refundValue" :item-list="refundList" v-bind="args" />
        </div>
      </div>
    `})};var i,r,n;e.parameters={...e.parameters,docs:{...(i=e.parameters)==null?void 0:i.docs,source:{originalSource:`{
  name: '할인 모달 (md)',
  args: {
    itemList: discountList,
    size: 'md'
  },
  render: args => ({
    components: {
      PosRadioGroup
    },
    setup() {
      const discountType = ref<'percent' | 'amount'>('amount');
      return {
        args,
        discountType
      };
    },
    template: \`
      <div class="w-[420px] p-6 box-content">
        <PosRadioGroup v-model="discountType" v-bind="args" />
      </div>
    \`
  })
}`,...(n=(r=e.parameters)==null?void 0:r.docs)==null?void 0:n.source}}};var u,d,c;a.parameters={...a.parameters,docs:{...(u=a.parameters)==null?void 0:u.docs,source:{originalSource:`{
  name: '상세 조회 모달 (sm)',
  args: {
    size: 'sm'
  },
  render: args => ({
    components: {
      PosRadioGroup
    },
    setup() {
      const statusList = [{
        label: '전체',
        value: 'all'
      }, {
        label: '결제 완료',
        value: 'paid'
      }, {
        label: '환불',
        value: 'refund'
      }, {
        label: '교환',
        value: 'exchange'
      }];
      const methodList = [{
        label: '전체',
        value: 'all'
      }, {
        label: '카드',
        value: 'card'
      }, {
        label: '현금',
        value: 'cash'
      }, {
        label: '해외/간편',
        value: 'easy'
      }, {
        label: '기타',
        value: 'etc'
      }];
      const refundList = [{
        label: '전체',
        value: 'all'
      }, {
        label: '있음',
        value: 'yes'
      }, {
        label: '없음',
        value: 'no'
      }];
      const statusValue = ref('all');
      const methodValue = ref('all');
      const refundValue = ref('all');
      return {
        args,
        statusList,
        methodList,
        refundList,
        statusValue,
        methodValue,
        refundValue
      };
    },
    template: \`
      <div class="flex w-[432px] flex-col gap-6 p-6 box-content">
        <div class="flex flex-col gap-2">
          <UiLabel class="text-xs font-normal">결제 상태</UiLabel>
          <PosRadioGroup v-model="statusValue" :item-list="statusList" v-bind="args" />
        </div>
        <div class="flex flex-col gap-2">
          <UiLabel class="text-xs font-normal">결제 유형</UiLabel>
          <PosRadioGroup v-model="methodValue" :item-list="methodList" v-bind="args" />
        </div>
        <div class="flex flex-col gap-2">
          <UiLabel class="text-xs font-normal">환급 이력</UiLabel>
          <PosRadioGroup v-model="refundValue" :item-list="refundList" v-bind="args" />
        </div>
      </div>
    \`
  })
}`,...(c=(d=a.parameters)==null?void 0:d.docs)==null?void 0:c.source}}};const V=["Discount","Search"];export{e as Discount,a as Search,V as __namedExportsOrder,R as default};
