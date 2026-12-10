import{cp as t}from"./iframe-EzxZ9YvN.js";import{d as O,_ as $,b as C}from"./PosToggle-CJms94GW.js";import"./preload-helper-FI0fEOG2.js";import"./PageTabs-Dm7f6c0m.js";const j={title:"POS/UI 패턴/DataList",tags:["autodocs"],parameters:{docs:{description:{component:["POS 데이터 목록 — 제목·금액·메타가 한 줄에 보이는 행 (Figma `OrderDetails`·`Product Info`·`Product`·`OderItem/Static`·`Payment History`). **컴포넌트가 아니라 class로 쓰는 마크업 패턴**, 한 블록 `pos-data-list`로 두 갈래를 모두 그린다(2026-11-30 사용자 결정). 마크업은 erp-fe `views/components/Pos.vue` 정리본 기준.","","- **기본형**: (위 메타) / 제목 ↔ 금액 / 메타 — 분할결제 항목별·환불 선택(체크박스), 결제 수단, 결제/환불 내역, 보류 주문","- **상품 상세형**: 기본형 + 태그 줄 · 최초가 취소선 · 오른쪽 할인 메타 · 아래 줄(재고 + 버튼·수량) — 주문 장바구니, 교환 주문, 상품 검색, 결제·내역 상세의 상품","","```html",'<ul class="pos-data-list">','  <li class="pos-data-list__item">',"    <!-- 앞: 체크박스·별 (있을 때만) -->",'    <div class="pos-data-list__item-body">','      <div class="pos-data-list__item-tags">','        <Tags size="sm" variant="category" title="증정품" class="bg-primary-light text-primary" />',"      </div>",'      <div class="pos-data-list__item-row">','        <p class="pos-data-list__item-title">PERTEX® T Down jacket</p>','        <p class="pos-data-list__item-amount">','          <span class="caption text-muted line-through">100,000원</span>','          <em class="font-bold">70,000원</em>',"        </p>","      </div>",'      <div class="pos-data-list__item-row">','        <p class="pos-data-list__item-meta"><span>TNCO0TUNSO01BLKS</span><span>Small, Red</span></p>','        <p class="pos-data-list__item-meta">','          <span>기본 할인 <em class="text-danger">20%(-20,000)</em></span>','          <span>상품 할인 <em class="text-danger">-10,000</em></span>',"        </p>","      </div>",'      <div class="pos-data-list__item-slot">…재고 메타 / 버튼·수량…</div>',"    </div>","    <!-- 뒤: 토글·버튼 (있을 때만) -->","  </li>","</ul>","```","","- 이름은 BEM: 블록 `.pos-data-list` → 행 `__item` → 행 안 부품 `__item-body`·`__item-row`·`__item-title`·`__item-amount`·`__item-meta`·`__item-tags`·`__item-slot` → 변형 `__item--clickable`·`__item--selected`. 모두 `index.css` 맨 끝 `/*pos*/` 블록","- `__item`: **위아래 여백 12(`py-3`) + 아래 선(마지막 행은 선 없음)**과 앞·본문·뒤 사이 간격 16(`gap-4`)이 class에 들어 있다 (2026-12-10 사용자 erp-fe 수정 반영 — 전엔 여백 12 사방·선은 화면에서). 좌우 여백은 class에 없어서 화면에서 `px-4`처럼 그냥 주면 되고, class에 있는 값(간격·선)을 바꿀 때만 `@layer` 밖이라 `!gap-3`·`!border-b-0`처럼 `!`를 붙인다","- `__item-row`: 한 줄(높이 20, 양 끝 정렬) — 좌우 두 덩어리를 놓는 줄. 메타가 혼자인 줄은 감싸지 않아도 된다(`__item-meta`에 높이 20)",'- `__item-title` 14px 굵게(넘치면 …) / `__item-amount` 14px 굵게. 최초가는 `<span class="caption text-muted line-through">`, 최종가는 `<em class="font-bold">`. 행 안의 `em`은 class가 기울임을 끄므로 `not-italic`을 안 붙인다','- `__item-meta` 12px 회색. **한 항목 = `span` 하나**, 강조할 값만 `em`(`<span>기본 할인 <em class="text-danger">20%</em></span>`). 항목 사이 선은 두 번째 `span`부터 CSS가 그려서 `UiSeparator`를 안 쓴다 — 항목이 `v-if`로 빠져도 선만 남지 않음','- `__item-tags`: 태그 줄 — `Tags size="sm" variant="category"` + 색 class(증정품 `bg-primary-light text-primary`, 사은품 `bg-[#FFF8D3] text-[#F7860D]`, 시즌 상품 `bg-[#E4F5BD] text-[#6D930D]`)','- `__item-slot`: 아래 줄(위와 간격 8). 뒤쪽 버튼 묶음은 이 class 말고 `<div class="flex gap-2">`',"- 결제 내역: 윗줄 오른쪽에 상태 태그(교환 `bg-[#FFF8D3] text-[#F7860D]`, 환불 `bg-danger-light text-danger`), 아래 줄 오른쪽에 환급·교환 메타. 오른쪽 메타는 `shrink-0`으로 두어 왼쪽 상품명이 먼저 …로 줄게 한다","- 상태: `__item--clickable`(hover 연회색), `__item--selected`(연파랑 배경 — 결제 내역). 체크 행은 class 없이 체크박스 상태를 보고 자동으로 — 체크되면 연파랑 배경·radius 8·제목·금액 파랑, 비활성이면 글자 연회색","- **높이·선·좌우 여백 예외는 화면에서** — 높이는 `min-h-*`(장바구니·상품 검색·결제 내역 `min-h-26`, 상세 상품·결제 수단·보류 주문·체크 행 `min-h-20`), 좌우 여백은 기본 0이고 Figma 화면대로 보류 주문·체크 행만 `!px-4`(칸 좌우 여백은 감싸는 `PosCard`가 줌). 선은 기본으로 들어 있음","- 체크 행은 ERP 규칙대로 `UiLabel`로 감싸서 행 어디를 눌러도 체크된다",'- 앞뒤 부품은 기존 컴포넌트: 체크박스 `UiCheckbox`, 별 `PosToggle type="favorite"`(컴포넌트 크기 24), 증정품·담기 `PosToggle`(켜기/끄기), 버튼 `PosButton`, 수량 `PosQuantity`',"- Figma 확인 필요: 사은품·시즌 상품 태그 색이 토큰에 없음(hex 그대로), 체크박스 Large 크기 코드에 없음, 결제 내역 위 메타 간격 6(결제 수단은 4)"].join(`
`)}}}},E=`
  <div class="pos-data-list__item-tags">
    <Tags size="sm" variant="category" title="증정품" class="bg-primary-light text-primary" />
    <Tags size="sm" variant="category" title="사은품" class="bg-[#FFF8D3] text-[#F7860D]" />
    <Tags size="sm" variant="category" title="시즌 상품" class="bg-[#E4F5BD] text-[#6D930D]" />
  </div>
`,d=`
  <p class="pos-data-list__item-amount">
    <span class="caption text-muted line-through">100,000원</span>
    <em class="font-bold">70,000원</em>
  </p>
`,R=`
  <p class="pos-data-list__item-meta">
    <span>기본 할인 <em class="text-danger">20%(-20,000)</em></span>
    <span>상품 할인 <em class="text-danger">-10,000</em></span>
  </p>
`,U=(s="")=>`
  <div class="pos-data-list__item-body">
    ${E}
    <div class="pos-data-list__item-row">
      <p class="pos-data-list__item-title">PERTEX® T Down jacket PERTEX® T Down jacket PERTEX® T Down jacket</p>
      ${d}
    </div>
    <div class="pos-data-list__item-row">
      <p class="pos-data-list__item-meta">
        <span>TNCO0TUNSO01BLKS</span>
        <span>Small, Red</span>
      </p>
      ${R}
    </div>
    ${s}
  </div>
`,a={name:"상품 상세형 — 상품 검색",render:()=>({components:{PosToggle:C},setup(){return{favoriteList:t([!0,!1])}},template:`
      <ul class="pos-data-list w-[672px] p-6 box-content">
        <li v-for="(item, index) in favoriteList" :key="index" class="pos-data-list__item min-h-26">
          <PosToggle v-model="favoriteList[index]" type="favorite" />
          ${U()}
          <div class="flex gap-2">
            <PosToggle><LucideGift /></PosToggle>
            <PosToggle><LucidePlus /></PosToggle>
          </div>
        </li>
      </ul>
    `})},e={name:"상품 상세형 — 주문 장바구니",render:()=>({components:{PosButton:$,PosQuantity:O},setup(){return{quantityList:t([1,3])}},template:`
      <ul class="pos-data-list w-[556px] p-6 box-content">
        <li v-for="(item, index) in quantityList" :key="index" class="pos-data-list__item min-h-26">
          ${U(`
            <div class="pos-data-list__item-slot">
              <p class="pos-data-list__item-meta">
                <span>매장:<em class="text-danger">0</em></span>
                <span>창고:<em>2</em></span>
                <span>오프라인:<em>999</em></span>
              </p>
              <div class="flex items-center gap-1">
                <PosButton variant="outline" size="icon-sm"><LucidePercent /></PosButton>
                <PosButton variant="outline" size="icon-sm"><LucideTrash2 /></PosButton>
                <PosQuantity v-model="quantityList[index]" />
              </div>
            </div>
          `)}
        </li>
      </ul>
    `})},i={name:"상품 상세형 — 결제·내역 상세",render:()=>({template:`
      <ul class="pos-data-list w-[552px] p-6 box-content">
        <li class="pos-data-list__item min-h-20">
          <div class="pos-data-list__item-body">
            <div class="pos-data-list__item-row">
              <p class="pos-data-list__item-title">Thermal Insulated Gloves</p>
              ${d}
            </div>
            <p class="pos-data-list__item-meta"><span>Small, Red</span><span>3개</span></p>
          </div>
        </li>
        <li class="pos-data-list__item min-h-20">
          <div class="pos-data-list__item-body">
            ${E}
            <div class="pos-data-list__item-row">
              <p class="pos-data-list__item-title">Thermal Insulated Gloves</p>
              ${d}
            </div>
            <div class="pos-data-list__item-row">
              <p class="pos-data-list__item-meta"><span>Small, Red</span><span>3개</span></p>
              ${R}
            </div>
          </div>
        </li>
      </ul>
    `})},n={name:"기본형 — 체크 행 (분할결제 항목별·환불 선택)",render:()=>({setup(){return{checkList:t([!1,!0,!1])}},template:`
      <ul class="pos-data-list w-[420px] p-6 box-content">
        <li v-for="(checked, index) in checkList" :key="index">
          <UiLabel class="pos-data-list__item min-h-20 !px-4">
            <UiCheckbox v-model="checkList[index]" :disabled="index === 2" />
            <div class="pos-data-list__item-body">
              <div class="pos-data-list__item-row">
                <p class="pos-data-list__item-title">Thermal Insulated Gloves</p>
                <p class="pos-data-list__item-amount">70,000원</p>
              </div>
              <div class="pos-data-list__item-row">
                <p class="pos-data-list__item-meta"><span>TNCO0TUNSO01BLKS</span><span>Small, Red</span></p>
              </div>
            </div>
          </UiLabel>
        </li>
      </ul>
    `})},l={name:"기본형 — 결제 수단 (결제 상세)",render:()=>({template:`
      <ul class="pos-data-list w-[486px] p-6 box-content">
        <li class="pos-data-list__item min-h-20">
          <div class="pos-data-list__item-body">
            <p class="pos-data-list__item-meta"><span>25.12.31 13:30:59</span></p>
            <div class="pos-data-list__item-row">
              <p class="pos-data-list__item-title">신용카드(개인)</p>
              <p class="pos-data-list__item-amount">70,000원</p>
            </div>
            <p class="pos-data-list__item-meta">
              <span>123412341234</span>
              <span>현대</span>
              <span>3개월 할부</span>
            </p>
          </div>
        </li>
      </ul>
    `})},o={name:"기본형 — 결제/환불 내역 (누를 수 있음·선택)",render:()=>({setup(){const s=t(1),z=t([{tag:"교환",metaList:["사후 환급","교환 1회"]},{tag:"환불",metaList:["환급 취소"]},{tag:"",metaList:[]}]);return{selectValue:s,historyList:z,tagMap:{교환:"bg-[#FFF8D3] text-[#F7860D]",환불:"bg-danger-light text-danger"}}},template:`
      <ul class="pos-data-list w-[300px] p-6 box-content">
        <li
          v-for="(item, index) in historyList"
          :key="index"
          :class="['pos-data-list__item pos-data-list__item--clickable min-h-26', { 'pos-data-list__item--selected': selectValue === index }]"
          @click="selectValue = index"
        >
          <div class="pos-data-list__item-body">
            <div class="pos-data-list__item-row">
              <p class="pos-data-list__item-meta"><span>카드(현대) 외 2건</span><span>25.12.31 13:30:59</span></p>
              <Tags v-if="item.tag" size="sm" variant="category" :title="item.tag" :class="tagMap[item.tag]" />
            </div>
            <div class="pos-data-list__item-row">
              <p class="pos-data-list__item-title">385003948102</p>
              <p class="pos-data-list__item-amount">70,000원</p>
            </div>
            <div class="pos-data-list__item-row">
              <p class="pos-data-list__item-meta"><span>PERTEX® T Down jacket 외 9</span></p>
              <p v-if="item.metaList.length" class="pos-data-list__item-meta shrink-0">
                <span v-for="meta in item.metaList" :key="meta">{{ meta }}</span>
              </p>
            </div>
          </div>
        </li>
      </ul>
    `})},p={name:"기본형 — 보류 주문",render:()=>({components:{PosButton:$},template:`
      <ul class="pos-data-list w-[432px] p-6 box-content">
        <li class="pos-data-list__item min-h-20 !px-4">
          <div class="pos-data-list__item-body">
            <div class="pos-data-list__item-row">
              <p class="pos-data-list__item-title">Alpine Trekking Boots 외 3건</p>
            </div>
            <p class="pos-data-list__item-meta"><span>26.12.12 12:12:59</span></p>
          </div>
          <div class="flex gap-2">
            <PosButton variant="outline" size="icon-sm"><LucideUndo2 /></PosButton>
            <PosButton variant="outline" size="icon-sm"><LucideTrash2 /></PosButton>
          </div>
        </li>
      </ul>
    `})};var m,c,r;a.parameters={...a.parameters,docs:{...(m=a.parameters)==null?void 0:m.docs,source:{originalSource:`{
  name: '상품 상세형 — 상품 검색',
  render: () => ({
    components: {
      PosToggle
    },
    setup() {
      const favoriteList = ref([true, false]);
      return {
        favoriteList
      };
    },
    template: \`
      <ul class="pos-data-list w-[672px] p-6 box-content">
        <li v-for="(item, index) in favoriteList" :key="index" class="pos-data-list__item min-h-26">
          <PosToggle v-model="favoriteList[index]" type="favorite" />
          \${productBody()}
          <div class="flex gap-2">
            <PosToggle><LucideGift /></PosToggle>
            <PosToggle><LucidePlus /></PosToggle>
          </div>
        </li>
      </ul>
    \`
  })
}`,...(r=(c=a.parameters)==null?void 0:c.docs)==null?void 0:r.source}}};var _,u,v;e.parameters={...e.parameters,docs:{...(_=e.parameters)==null?void 0:_.docs,source:{originalSource:`{
  name: '상품 상세형 — 주문 장바구니',
  render: () => ({
    components: {
      PosButton,
      PosQuantity
    },
    setup() {
      const quantityList = ref([1, 3]);
      return {
        quantityList
      };
    },
    template: \`
      <ul class="pos-data-list w-[556px] p-6 box-content">
        <li v-for="(item, index) in quantityList" :key="index" class="pos-data-list__item min-h-26">
          \${productBody(\`
            <div class="pos-data-list__item-slot">
              <p class="pos-data-list__item-meta">
                <span>매장:<em class="text-danger">0</em></span>
                <span>창고:<em>2</em></span>
                <span>오프라인:<em>999</em></span>
              </p>
              <div class="flex items-center gap-1">
                <PosButton variant="outline" size="icon-sm"><LucidePercent /></PosButton>
                <PosButton variant="outline" size="icon-sm"><LucideTrash2 /></PosButton>
                <PosQuantity v-model="quantityList[index]" />
              </div>
            </div>
          \`)}
        </li>
      </ul>
    \`
  })
}`,...(v=(u=e.parameters)==null?void 0:u.docs)==null?void 0:v.source}}};var g,x,y;i.parameters={...i.parameters,docs:{...(g=i.parameters)==null?void 0:g.docs,source:{originalSource:`{
  name: '상품 상세형 — 결제·내역 상세',
  render: () => ({
    template: \`
      <ul class="pos-data-list w-[552px] p-6 box-content">
        <li class="pos-data-list__item min-h-20">
          <div class="pos-data-list__item-body">
            <div class="pos-data-list__item-row">
              <p class="pos-data-list__item-title">Thermal Insulated Gloves</p>
              \${amount}
            </div>
            <p class="pos-data-list__item-meta"><span>Small, Red</span><span>3개</span></p>
          </div>
        </li>
        <li class="pos-data-list__item min-h-20">
          <div class="pos-data-list__item-body">
            \${tags}
            <div class="pos-data-list__item-row">
              <p class="pos-data-list__item-title">Thermal Insulated Gloves</p>
              \${amount}
            </div>
            <div class="pos-data-list__item-row">
              <p class="pos-data-list__item-meta"><span>Small, Red</span><span>3개</span></p>
              \${discountMeta}
            </div>
          </div>
        </li>
      </ul>
    \`
  })
}`,...(y=(x=i.parameters)==null?void 0:x.docs)==null?void 0:y.source}}};var h,b,L;n.parameters={...n.parameters,docs:{...(h=n.parameters)==null?void 0:h.docs,source:{originalSource:`{
  name: '기본형 — 체크 행 (분할결제 항목별·환불 선택)',
  render: () => ({
    setup() {
      const checkList = ref([false, true, false]);
      return {
        checkList
      };
    },
    template: \`
      <ul class="pos-data-list w-[420px] p-6 box-content">
        <li v-for="(checked, index) in checkList" :key="index">
          <UiLabel class="pos-data-list__item min-h-20 !px-4">
            <UiCheckbox v-model="checkList[index]" :disabled="index === 2" />
            <div class="pos-data-list__item-body">
              <div class="pos-data-list__item-row">
                <p class="pos-data-list__item-title">Thermal Insulated Gloves</p>
                <p class="pos-data-list__item-amount">70,000원</p>
              </div>
              <div class="pos-data-list__item-row">
                <p class="pos-data-list__item-meta"><span>TNCO0TUNSO01BLKS</span><span>Small, Red</span></p>
              </div>
            </div>
          </UiLabel>
        </li>
      </ul>
    \`
  })
}`,...(L=(b=n.parameters)==null?void 0:b.docs)==null?void 0:L.source}}};var P,f,T;l.parameters={...l.parameters,docs:{...(P=l.parameters)==null?void 0:P.docs,source:{originalSource:`{
  name: '기본형 — 결제 수단 (결제 상세)',
  render: () => ({
    template: \`
      <ul class="pos-data-list w-[486px] p-6 box-content">
        <li class="pos-data-list__item min-h-20">
          <div class="pos-data-list__item-body">
            <p class="pos-data-list__item-meta"><span>25.12.31 13:30:59</span></p>
            <div class="pos-data-list__item-row">
              <p class="pos-data-list__item-title">신용카드(개인)</p>
              <p class="pos-data-list__item-amount">70,000원</p>
            </div>
            <p class="pos-data-list__item-meta">
              <span>123412341234</span>
              <span>현대</span>
              <span>3개월 할부</span>
            </p>
          </div>
        </li>
      </ul>
    \`
  })
}`,...(T=(f=l.parameters)==null?void 0:f.docs)==null?void 0:T.source}}};var w,k,B;o.parameters={...o.parameters,docs:{...(w=o.parameters)==null?void 0:w.docs,source:{originalSource:`{
  name: '기본형 — 결제/환불 내역 (누를 수 있음·선택)',
  render: () => ({
    setup() {
      const selectValue = ref(1);
      const historyList = ref([{
        tag: '교환',
        metaList: ['사후 환급', '교환 1회']
      }, {
        tag: '환불',
        metaList: ['환급 취소']
      }, {
        tag: '',
        metaList: []
      }]);
      const tagMap: Record<string, string> = {
        교환: 'bg-[#FFF8D3] text-[#F7860D]',
        환불: 'bg-danger-light text-danger'
      };
      return {
        selectValue,
        historyList,
        tagMap
      };
    },
    template: \`
      <ul class="pos-data-list w-[300px] p-6 box-content">
        <li
          v-for="(item, index) in historyList"
          :key="index"
          :class="['pos-data-list__item pos-data-list__item--clickable min-h-26', { 'pos-data-list__item--selected': selectValue === index }]"
          @click="selectValue = index"
        >
          <div class="pos-data-list__item-body">
            <div class="pos-data-list__item-row">
              <p class="pos-data-list__item-meta"><span>카드(현대) 외 2건</span><span>25.12.31 13:30:59</span></p>
              <Tags v-if="item.tag" size="sm" variant="category" :title="item.tag" :class="tagMap[item.tag]" />
            </div>
            <div class="pos-data-list__item-row">
              <p class="pos-data-list__item-title">385003948102</p>
              <p class="pos-data-list__item-amount">70,000원</p>
            </div>
            <div class="pos-data-list__item-row">
              <p class="pos-data-list__item-meta"><span>PERTEX® T Down jacket 외 9</span></p>
              <p v-if="item.metaList.length" class="pos-data-list__item-meta shrink-0">
                <span v-for="meta in item.metaList" :key="meta">{{ meta }}</span>
              </p>
            </div>
          </div>
        </li>
      </ul>
    \`
  })
}`,...(B=(k=o.parameters)==null?void 0:k.docs)==null?void 0:B.source}}};var S,D,F;p.parameters={...p.parameters,docs:{...(S=p.parameters)==null?void 0:S.docs,source:{originalSource:`{
  name: '기본형 — 보류 주문',
  render: () => ({
    components: {
      PosButton
    },
    template: \`
      <ul class="pos-data-list w-[432px] p-6 box-content">
        <li class="pos-data-list__item min-h-20 !px-4">
          <div class="pos-data-list__item-body">
            <div class="pos-data-list__item-row">
              <p class="pos-data-list__item-title">Alpine Trekking Boots 외 3건</p>
            </div>
            <p class="pos-data-list__item-meta"><span>26.12.12 12:12:59</span></p>
          </div>
          <div class="flex gap-2">
            <PosButton variant="outline" size="icon-sm"><LucideUndo2 /></PosButton>
            <PosButton variant="outline" size="icon-sm"><LucideTrash2 /></PosButton>
          </div>
        </li>
      </ul>
    \`
  })
}`,...(F=(D=p.parameters)==null?void 0:D.docs)==null?void 0:F.source}}};const V=["Search","Cart","Detail","Select","Payment","History","Hold"];export{e as Cart,i as Detail,o as History,p as Hold,l as Payment,a as Search,n as Select,V as __namedExportsOrder,j as default};
