import{_ as s}from"./PosToggle-CJms94GW.js";import"./iframe-EzxZ9YvN.js";import"./preload-helper-FI0fEOG2.js";import"./PageTabs-Dm7f6c0m.js";const _={title:"POS/기초/Button",component:s,tags:["autodocs"],parameters:{docs:{description:{component:["POS 전용 버튼. `UiButton`을 감싸지 않고 직접 만든 버튼으로(2026-12-10), 모양은 전부 `posButtonVariants`(`markup/components/pos/variants.ts`)가 정한다. `as`·`asChild`는 `UiButton`과 같게 지원 (예: `UiDialogClose as-child` 안의 모달 X).","variant 이름은 ERP 버튼과 같다 (primary·secondary·outline·destructive·ghost).","",'- **variant·size 기본값이 없다** → 일반 버튼은 항상 둘 다 적는다: `<PosButton variant="primary" size="lg">결제 완료</PosButton>`','- 둘 다 안 적으면 공통 class(정렬·비활성·포커스)만 붙는다 → 묶음 class와 같이 쓸 때 사용: `<PosButton class="pos-keypad-key">`','- 아이콘 버튼: `<PosButton variant="outline" size="icon"><LucidePlus /></PosButton>`','- 아이콘 선 굵기는 전역 규칙을 따른다. 16px·12px 아이콘은 아이콘에 크기 class를 직접 줘야 적용된다: `<LucidePlus class="size-4" />`(1.6), `<LucideSearch class="size-3" />`(1.4). 24px 아이콘은 그대로(2).'].join(`
`)}}},argTypes:{variant:{control:"select",options:["primary","secondary","outline","destructive","ghost"]},size:{control:"select",options:["sm","md","lg","icon-sm","icon"]},disabled:{control:"boolean"}},args:{variant:"primary",size:"lg",disabled:!1}},t={render:S=>({components:{PosButton:s},setup(){return{args:S}},template:`
      <div class="p-6">
        <PosButton v-if="args.size === 'icon' || args.size === 'icon-sm'" v-bind="args"><LucidePlus :class="args.size === 'icon-sm' ? 'size-4' : undefined" /></PosButton>
        <PosButton v-else-if="args.variant === 'ghost'" v-bind="args"><LucideSearch class="size-3" />상품 검색</PosButton>
        <PosButton v-else v-bind="args" class="w-43">결제 완료</PosButton>
      </div>
    `})},n={name:"모든 Variant",render:()=>({components:{PosButton:s},template:`
      <div class="flex gap-4 p-6">
        <PosButton variant="outline" size="lg" class="w-43">현금 영수증 발행</PosButton>
        <PosButton variant="primary" size="lg" class="w-43">결제 완료</PosButton>
        <PosButton variant="secondary" size="lg" class="w-43">교환</PosButton>
        <PosButton variant="destructive" size="lg" class="w-43">전체 환불</PosButton>
      </div>
    `})},o={name:"모든 Size",render:()=>({components:{PosButton:s},template:`
      <div class="flex items-end gap-4 p-6">
        <PosButton variant="outline" size="lg">lg (56)</PosButton>
        <PosButton variant="outline" size="md">md (40)</PosButton>
        <PosButton variant="outline" size="sm">sm (24)</PosButton>
      </div>
    `})},e={name:"아이콘 버튼",render:()=>({components:{PosButton:s},template:`
      <div class="flex flex-col gap-4 p-6">
        <div class="flex items-center gap-4">
          <span class="w-16 text-sm text-muted">icon</span>
          <PosButton variant="outline" size="icon"><LucidePlus /></PosButton>
          <PosButton variant="outline" size="icon"><LucideTrash /></PosButton>
        </div>
        <div class="flex items-center gap-4">
          <span class="w-16 text-sm text-muted">icon-sm</span>
          <PosButton variant="outline" size="icon-sm"><LucidePlus class="size-4" /></PosButton>
          <PosButton variant="outline" size="icon-sm"><LucideTrash class="size-4" /></PosButton>
        </div>
      </div>
    `})},a={name:"고스트 버튼",render:()=>({components:{PosButton:s},template:`
      <div class="flex gap-2 p-6">
        <PosButton variant="ghost" size="sm"><LucideSearch class="size-3" />상품 검색</PosButton>
        <PosButton variant="ghost" size="sm"><LucideTrash class="size-3" />목록 비우기</PosButton>
        <PosButton variant="ghost" size="sm"><LucideRotateCcw class="size-3" />할인 초기화</PosButton>
      </div>
    `})},i={name:"비활성",render:()=>({components:{PosButton:s},template:`
      <div class="flex items-center gap-4 p-6">
        <PosButton variant="outline" size="lg" disabled class="w-43">현금 영수증 발행</PosButton>
        <PosButton variant="primary" size="lg" disabled class="w-43">결제 완료</PosButton>
        <PosButton variant="outline" size="icon" disabled><LucidePlus /></PosButton>
        <PosButton variant="ghost" size="sm" disabled><LucideSearch class="size-3" />상품 검색</PosButton>
      </div>
    `})};var r,u,c;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
  render: args => ({
    components: {
      PosButton
    },
    setup() {
      return {
        args
      };
    },
    template: \`
      <div class="p-6">
        <PosButton v-if="args.size === 'icon' || args.size === 'icon-sm'" v-bind="args"><LucidePlus :class="args.size === 'icon-sm' ? 'size-4' : undefined" /></PosButton>
        <PosButton v-else-if="args.variant === 'ghost'" v-bind="args"><LucideSearch class="size-3" />상품 검색</PosButton>
        <PosButton v-else v-bind="args" class="w-43">결제 완료</PosButton>
      </div>
    \`
  })
}`,...(c=(u=t.parameters)==null?void 0:u.docs)==null?void 0:c.source}}};var l,d,m;n.parameters={...n.parameters,docs:{...(l=n.parameters)==null?void 0:l.docs,source:{originalSource:`{
  name: '모든 Variant',
  render: () => ({
    components: {
      PosButton
    },
    template: \`
      <div class="flex gap-4 p-6">
        <PosButton variant="outline" size="lg" class="w-43">현금 영수증 발행</PosButton>
        <PosButton variant="primary" size="lg" class="w-43">결제 완료</PosButton>
        <PosButton variant="secondary" size="lg" class="w-43">교환</PosButton>
        <PosButton variant="destructive" size="lg" class="w-43">전체 환불</PosButton>
      </div>
    \`
  })
}`,...(m=(d=n.parameters)==null?void 0:d.docs)==null?void 0:m.source}}};var p,P,B;o.parameters={...o.parameters,docs:{...(p=o.parameters)==null?void 0:p.docs,source:{originalSource:`{
  name: '모든 Size',
  render: () => ({
    components: {
      PosButton
    },
    template: \`
      <div class="flex items-end gap-4 p-6">
        <PosButton variant="outline" size="lg">lg (56)</PosButton>
        <PosButton variant="outline" size="md">md (40)</PosButton>
        <PosButton variant="outline" size="sm">sm (24)</PosButton>
      </div>
    \`
  })
}`,...(B=(P=o.parameters)==null?void 0:P.docs)==null?void 0:B.source}}};var v,g,z;e.parameters={...e.parameters,docs:{...(v=e.parameters)==null?void 0:v.docs,source:{originalSource:`{
  name: '아이콘 버튼',
  render: () => ({
    components: {
      PosButton
    },
    template: \`
      <div class="flex flex-col gap-4 p-6">
        <div class="flex items-center gap-4">
          <span class="w-16 text-sm text-muted">icon</span>
          <PosButton variant="outline" size="icon"><LucidePlus /></PosButton>
          <PosButton variant="outline" size="icon"><LucideTrash /></PosButton>
        </div>
        <div class="flex items-center gap-4">
          <span class="w-16 text-sm text-muted">icon-sm</span>
          <PosButton variant="outline" size="icon-sm"><LucidePlus class="size-4" /></PosButton>
          <PosButton variant="outline" size="icon-sm"><LucideTrash class="size-4" /></PosButton>
        </div>
      </div>
    \`
  })
}`,...(z=(g=e.parameters)==null?void 0:g.docs)==null?void 0:z.source}}};var h,x,f;a.parameters={...a.parameters,docs:{...(h=a.parameters)==null?void 0:h.docs,source:{originalSource:`{
  name: '고스트 버튼',
  render: () => ({
    components: {
      PosButton
    },
    template: \`
      <div class="flex gap-2 p-6">
        <PosButton variant="ghost" size="sm"><LucideSearch class="size-3" />상품 검색</PosButton>
        <PosButton variant="ghost" size="sm"><LucideTrash class="size-3" />목록 비우기</PosButton>
        <PosButton variant="ghost" size="sm"><LucideRotateCcw class="size-3" />할인 초기화</PosButton>
      </div>
    \`
  })
}`,...(f=(x=a.parameters)==null?void 0:x.docs)==null?void 0:f.source}}};var L,w,b;i.parameters={...i.parameters,docs:{...(L=i.parameters)==null?void 0:L.docs,source:{originalSource:`{
  name: '비활성',
  render: () => ({
    components: {
      PosButton
    },
    template: \`
      <div class="flex items-center gap-4 p-6">
        <PosButton variant="outline" size="lg" disabled class="w-43">현금 영수증 발행</PosButton>
        <PosButton variant="primary" size="lg" disabled class="w-43">결제 완료</PosButton>
        <PosButton variant="outline" size="icon" disabled><LucidePlus /></PosButton>
        <PosButton variant="ghost" size="sm" disabled><LucideSearch class="size-3" />상품 검색</PosButton>
      </div>
    \`
  })
}`,...(b=(w=i.parameters)==null?void 0:w.docs)==null?void 0:b.source}}};const C=["Default","Variants","Sizes","IconButtons","GhostButtons","Disabled"];export{t as Default,i as Disabled,a as GhostButtons,e as IconButtons,o as Sizes,n as Variants,C as __namedExportsOrder,_ as default};
