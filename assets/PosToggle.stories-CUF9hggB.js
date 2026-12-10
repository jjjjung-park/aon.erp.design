import{cp as e}from"./iframe-EzxZ9YvN.js";import{b as a}from"./PosToggle-CJms94GW.js";import"./preload-helper-FI0fEOG2.js";import"./PageTabs-Dm7f6c0m.js";const z={title:"POS/기초/Toggle",component:a,tags:["autodocs"],parameters:{docs:{description:{component:["POS 켜기/끄기. 누르면 켜짐/꺼짐이 남는 버튼으로, `UiToggle`을 감쌌다. 한 번 누르고 끝나는 동작은 `PosButton`을 쓴다.","",'- 기본(`type` 없음): `<PosToggle v-model="isGift"><LucideGift /></PosToggle>` — 모양은 `posToggleVariants`. 켜지면 연파랑 배경·파랑 테두리·파랑 아이콘, 켜진 채로 마우스를 올리면 배경 흰색 (erp-fe 기준으로 맞춤 2026-12-10)','- 즐겨찾기: `<PosToggle v-model="isFavorite" type="favorite" />` — 별 아이콘은 안에서 그림. 배경 없음, 켜지면 파랑 + 별 채움','- `size`: `icon`(40, 기본) · `icon-sm`(32). 기본 토글 전용. 16px 아이콘(`icon-sm`)은 아이콘에 `class="size-4"`를 직접 준다(선 굵기 전역 규칙).'].join(`
`)}}},argTypes:{type:{control:"inline-radio",options:["기본","favorite"],mapping:{기본:void 0}},size:{control:"select",options:["icon","icon-sm"]},disabled:{control:"boolean"}},args:{type:"기본",size:"icon",disabled:!1}},t={name:"기본",render:s=>({components:{PosToggle:a},setup(){const o=e(!1);return{args:s,isOn:o}},template:`
      <div class="flex items-center gap-4 p-6">
        <PosToggle v-model="isOn" v-bind="args">
          <LucideStar :class="args.size === 'icon-sm' ? 'size-4' : undefined" />
        </PosToggle>
        <span class="text-sm text-muted">{{ isOn ? '켜짐' : '꺼짐' }}</span>
      </div>
    `})},i={name:"기본 토글",render:()=>({components:{PosToggle:a},setup(){const s=e(!1),o=e(!0),u=e(!1),P=e(!0);return{isGift:s,isGiftOn:o,isGiftSm:u,isGiftSmOn:P}},template:`
      <div class="flex flex-col gap-4 p-6">
        <div class="flex items-center gap-4">
          <span class="w-16 text-sm text-muted">icon</span>
          <PosToggle v-model="isGift"><LucideGift /></PosToggle>
          <PosToggle v-model="isGiftOn"><LucideGift /></PosToggle>
          <PosToggle disabled><LucideGift /></PosToggle>
        </div>
        <div class="flex items-center gap-4">
          <span class="w-16 text-sm text-muted">icon-sm</span>
          <PosToggle v-model="isGiftSm" size="icon-sm"><LucideGift class="size-4" /></PosToggle>
          <PosToggle v-model="isGiftSmOn" size="icon-sm"><LucideGift class="size-4" /></PosToggle>
          <PosToggle size="icon-sm" disabled><LucideGift class="size-4" /></PosToggle>
        </div>
        <p class="text-xs text-muted">왼쪽부터 꺼짐 / 켜짐 / 비활성. 누르면 바뀐다.</p>
      </div>
    `})},n={name:"즐겨찾기",render:()=>({components:{PosToggle:a},setup(){const s=e(!1),o=e(!0);return{isFavorite:s,isFavoriteOn:o}},template:`
      <div class="flex flex-col gap-4 p-6">
        <div class="flex items-center gap-4">
          <PosToggle v-model="isFavorite" type="favorite" />
          <PosToggle v-model="isFavoriteOn" type="favorite" />
          <PosToggle type="favorite" disabled />
        </div>
        <p class="text-xs text-muted">왼쪽부터 꺼짐 / 켜짐 / 비활성. 누르면 바뀐다. (첫 번째: {{ isFavorite ? '켜짐' : '꺼짐' }})</p>
      </div>
    `})};var l,r,c;t.parameters={...t.parameters,docs:{...(l=t.parameters)==null?void 0:l.docs,source:{originalSource:`{
  name: '기본',
  render: args => ({
    components: {
      PosToggle
    },
    setup() {
      const isOn = ref(false);
      return {
        args,
        isOn
      };
    },
    template: \`
      <div class="flex items-center gap-4 p-6">
        <PosToggle v-model="isOn" v-bind="args">
          <LucideStar :class="args.size === 'icon-sm' ? 'size-4' : undefined" />
        </PosToggle>
        <span class="text-sm text-muted">{{ isOn ? '켜짐' : '꺼짐' }}</span>
      </div>
    \`
  })
}`,...(c=(r=t.parameters)==null?void 0:r.docs)==null?void 0:c.source}}};var g,d,m;i.parameters={...i.parameters,docs:{...(g=i.parameters)==null?void 0:g.docs,source:{originalSource:`{
  name: '기본 토글',
  render: () => ({
    components: {
      PosToggle
    },
    setup() {
      const isGift = ref(false);
      const isGiftOn = ref(true);
      const isGiftSm = ref(false);
      const isGiftSmOn = ref(true);
      return {
        isGift,
        isGiftOn,
        isGiftSm,
        isGiftSmOn
      };
    },
    template: \`
      <div class="flex flex-col gap-4 p-6">
        <div class="flex items-center gap-4">
          <span class="w-16 text-sm text-muted">icon</span>
          <PosToggle v-model="isGift"><LucideGift /></PosToggle>
          <PosToggle v-model="isGiftOn"><LucideGift /></PosToggle>
          <PosToggle disabled><LucideGift /></PosToggle>
        </div>
        <div class="flex items-center gap-4">
          <span class="w-16 text-sm text-muted">icon-sm</span>
          <PosToggle v-model="isGiftSm" size="icon-sm"><LucideGift class="size-4" /></PosToggle>
          <PosToggle v-model="isGiftSmOn" size="icon-sm"><LucideGift class="size-4" /></PosToggle>
          <PosToggle size="icon-sm" disabled><LucideGift class="size-4" /></PosToggle>
        </div>
        <p class="text-xs text-muted">왼쪽부터 꺼짐 / 켜짐 / 비활성. 누르면 바뀐다.</p>
      </div>
    \`
  })
}`,...(m=(d=i.parameters)==null?void 0:d.docs)==null?void 0:m.source}}};var p,f,v;n.parameters={...n.parameters,docs:{...(p=n.parameters)==null?void 0:p.docs,source:{originalSource:`{
  name: '즐겨찾기',
  render: () => ({
    components: {
      PosToggle
    },
    setup() {
      const isFavorite = ref(false);
      const isFavoriteOn = ref(true);
      return {
        isFavorite,
        isFavoriteOn
      };
    },
    template: \`
      <div class="flex flex-col gap-4 p-6">
        <div class="flex items-center gap-4">
          <PosToggle v-model="isFavorite" type="favorite" />
          <PosToggle v-model="isFavoriteOn" type="favorite" />
          <PosToggle type="favorite" disabled />
        </div>
        <p class="text-xs text-muted">왼쪽부터 꺼짐 / 켜짐 / 비활성. 누르면 바뀐다. (첫 번째: {{ isFavorite ? '켜짐' : '꺼짐' }})</p>
      </div>
    \`
  })
}`,...(v=(f=n.parameters)==null?void 0:f.docs)==null?void 0:v.source}}};const S=["Playground","Default","Favorite"];export{i as Default,n as Favorite,t as Playground,S as __namedExportsOrder,z as default};
