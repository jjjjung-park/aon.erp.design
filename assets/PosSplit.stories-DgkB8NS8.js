import{c as o,_ as p}from"./PosToggle-CJms94GW.js";import"./iframe-EzxZ9YvN.js";import"./preload-helper-FI0fEOG2.js";import"./PageTabs-Dm7f6c0m.js";const v={title:"POS/템플릿/Split",tags:["autodocs"],parameters:{layout:"fullscreen",docs:{description:{component:["POS 바닥 화면 좌우 분할 — **고정 칸 380 + 넓은 칸은 남는 너비만큼 계속 늘어남** (사용자 결정 2026-12-10). 칸 구성이 정해진 틀이라 템플릿. **컴포넌트가 아니라 class로 쓰는 마크업 패턴** (`index.css` 맨 끝 `/*pos*/` 블록).","","```html","<!-- 넓은 칸 왼쪽 (주문) -->",'<div class="pos-split">','  <div class="pos-split__wide">…</div>','  <div class="pos-split__fix">…</div>',"</div>","<!-- 고정 칸 왼쪽 (결제/환불 내역) — 순서만 바꿈 -->",'<div class="pos-split">','  <div class="pos-split__fix">…</div>','  <div class="pos-split__wide">…</div>',"</div>","```","","- Figma(1024×768): 주문은 넓은 칸 왼쪽, 결제/환불 내역·분할 결제 상세·결제는 고정 칸 왼쪽. 모두 고정 칸 380·칸 간격 16. 1024 화면에서 넓은 칸은 580 (976 − 380 − 16)","- `.pos-split`: 가로 flex, 칸 간격 16. 탭 줄–칸 간격 16은 `MarkupPos` 화면 자리의 `gap-4`가 준다. 세로는 `flex-1 min-h-0`이라 **부모(화면 루트)가 세로 flex이고 높이가 정해져 있어야** 남은 높이(Figma 648)를 채운다","- `.pos-split__fix`: 너비 380 고정(`w-95`), 안 줄어듦. `.pos-split__wide`: 남는 너비 전부(`flex-1 min-w-0`) — 화면이 넓어질수록 이 칸만 늘어난다",'- 두 칸 모두 세로 flex. 안의 목록에 `flex-1 min-h-0`(또는 `UiScrollArea class="flex-1 min-h-0"`)을 주면 그 목록만 스크롤되고 제목 줄·아래 버튼은 고정',"- **칸 안 간격은 화면에서** (`gap-2` 등). Figma가 제목 줄–흰 상자 8, 상자–상자 9, 상자–버튼 10으로 제각각이고, 이 class들은 `@layer` 밖이라 넣으면 화면에서 못 바꾼다","- 흰 상자는 `PosCard`(`POS/UI 패턴/Card`) — 칸에 맞춰 `size`(lg 기본 `p-6` / sm 기본 `px-6 py-3`, 칸을 채우는 `flex-1` 기본), 다른 화면만 class로 덮어씀. 스토리는 주문(넓은 칸 `py-3`·고정 칸 `py-5`)·내역(고정 칸 목록 `p-3`·넓은 칸 기본) 값을 썼다. 내역 검색 상자만 Figma 높이 104에 맞춰 `p-4`(`p-3`이면 96)","- 화면 전체 틀(헤더·탭 줄·좌우 여백 24·아래 여백 16)은 `MarkupPos`·`PosNavigation` 몫. 스토리는 탭 줄 아래 영역만 보여 준다","- 브라우저 폭을 바꿔 보면 고정 칸은 380 그대로, 넓은 칸만 늘어난다 (스토리 최소 폭 1024)"].join(`
`)}}}},s={name:"넓은 칸 왼쪽 (주문)",render:()=>({components:{PosButton:p,PosCard:o},template:`
      <div class="flex flex-col h-[664px] min-w-[1024px] bg-surface-muted px-6 pb-4">
        <div class="pos-split">
          <div class="pos-split__wide gap-2">
            <div class="flex items-center justify-end h-8 shrink-0">
              <UiInput placeholder="바코드 입력" class="w-60" />
            </div>
            <PosCard class="py-3">
              <UiScrollArea class="flex-1 min-h-0">
                <ul class="pos-data-list">
                  <li v-for="n in 12" :key="n" class="pos-data-list__item min-h-20">
                    <div class="pos-data-list__item-body">
                      <div class="pos-data-list__item-row">
                        <p class="pos-data-list__item-title">상품명 {{ n }}</p>
                        <p class="pos-data-list__item-amount">70,000원</p>
                      </div>
                      <p class="pos-data-list__item-meta"><span>TNCO0TUNSO01BLKS</span><span>Small, Red</span></p>
                    </div>
                  </li>
                </ul>
              </UiScrollArea>
            </PosCard>
          </div>

          <div class="pos-split__fix gap-2">
            <div class="flex items-center h-8 shrink-0">
              <h3 class="title__bold">주문 내역</h3>
            </div>
            <PosCard size="sm" class="py-5">
              <div class="pos-info-list gap-3">
                <dl class="pos-info-list__item"><dt>총 주문 금액</dt><dd>120,000원</dd></dl>
                <dl class="pos-info-list__item"><dt>총 할인금액</dt><dd class="text-danger">-10,000원</dd></dl>
                <dl class="pos-info-list__item pos-info-list__item--vertical"><dt>총 결제 금액</dt><dd class="text-lg">110,000원</dd></dl>
              </div>
            </PosCard>
            <div class="grid grid-cols-[128px_1fr] gap-2 shrink-0">
              <PosButton variant="secondary" size="lg">전체 할인</PosButton>
              <PosButton variant="primary" size="lg">110,000원 결제하기</PosButton>
            </div>
          </div>
        </div>
      </div>
    `})},i={name:"고정 칸 왼쪽 (결제/환불 내역)",render:()=>({components:{PosCard:o},template:`
      <div class="flex flex-col h-[664px] min-w-[1024px] bg-surface-muted px-6 pb-4">
        <div class="pos-split">
          <div class="pos-split__fix gap-2">
            <div class="flex items-center h-8 shrink-0">
              <h3 class="title__bold">결제 내역</h3>
            </div>
            <PosCard size="sm" class="flex-none gap-2 p-4">
              <UiInput placeholder="주문번호, 상품명, 금액" />
              <UiInput placeholder="0000-00-00(토)" />
            </PosCard>
            <PosCard size="sm" class="p-3">
              <p class="shrink-0 text-xs text-muted">총 24건</p>
              <UiScrollArea class="flex-1 min-h-0">
                <ul class="pos-data-list">
                  <li v-for="n in 24" :key="n" class="pos-data-list__item">
                    <div class="pos-data-list__item-body">
                      <div class="pos-data-list__item-row">
                        <p class="pos-data-list__item-title">주문번호 2616011990{{ n }}</p>
                        <p class="pos-data-list__item-amount">35,000원</p>
                      </div>
                    </div>
                  </li>
                </ul>
              </UiScrollArea>
            </PosCard>
          </div>

          <div class="pos-split__wide gap-2">
            <div class="flex items-center h-8 shrink-0">
              <h3 class="title__bold">결제 상세</h3>
            </div>
            <PosCard class="items-center justify-center text-sm text-muted">
              표시할 결제 내역이 없습니다
            </PosCard>
          </div>
        </div>
      </div>
    `})};var l,a,t;s.parameters={...s.parameters,docs:{...(l=s.parameters)==null?void 0:l.docs,source:{originalSource:`{
  name: '넓은 칸 왼쪽 (주문)',
  render: () => ({
    components: {
      PosButton,
      PosCard
    },
    template: \`
      <div class="flex flex-col h-[664px] min-w-[1024px] bg-surface-muted px-6 pb-4">
        <div class="pos-split">
          <div class="pos-split__wide gap-2">
            <div class="flex items-center justify-end h-8 shrink-0">
              <UiInput placeholder="바코드 입력" class="w-60" />
            </div>
            <PosCard class="py-3">
              <UiScrollArea class="flex-1 min-h-0">
                <ul class="pos-data-list">
                  <li v-for="n in 12" :key="n" class="pos-data-list__item min-h-20">
                    <div class="pos-data-list__item-body">
                      <div class="pos-data-list__item-row">
                        <p class="pos-data-list__item-title">상품명 {{ n }}</p>
                        <p class="pos-data-list__item-amount">70,000원</p>
                      </div>
                      <p class="pos-data-list__item-meta"><span>TNCO0TUNSO01BLKS</span><span>Small, Red</span></p>
                    </div>
                  </li>
                </ul>
              </UiScrollArea>
            </PosCard>
          </div>

          <div class="pos-split__fix gap-2">
            <div class="flex items-center h-8 shrink-0">
              <h3 class="title__bold">주문 내역</h3>
            </div>
            <PosCard size="sm" class="py-5">
              <div class="pos-info-list gap-3">
                <dl class="pos-info-list__item"><dt>총 주문 금액</dt><dd>120,000원</dd></dl>
                <dl class="pos-info-list__item"><dt>총 할인금액</dt><dd class="text-danger">-10,000원</dd></dl>
                <dl class="pos-info-list__item pos-info-list__item--vertical"><dt>총 결제 금액</dt><dd class="text-lg">110,000원</dd></dl>
              </div>
            </PosCard>
            <div class="grid grid-cols-[128px_1fr] gap-2 shrink-0">
              <PosButton variant="secondary" size="lg">전체 할인</PosButton>
              <PosButton variant="primary" size="lg">110,000원 결제하기</PosButton>
            </div>
          </div>
        </div>
      </div>
    \`
  })
}`,...(t=(a=s.parameters)==null?void 0:a.docs)==null?void 0:t.source}}};var e,d,n;i.parameters={...i.parameters,docs:{...(e=i.parameters)==null?void 0:e.docs,source:{originalSource:`{
  name: '고정 칸 왼쪽 (결제/환불 내역)',
  render: () => ({
    components: {
      PosCard
    },
    template: \`
      <div class="flex flex-col h-[664px] min-w-[1024px] bg-surface-muted px-6 pb-4">
        <div class="pos-split">
          <div class="pos-split__fix gap-2">
            <div class="flex items-center h-8 shrink-0">
              <h3 class="title__bold">결제 내역</h3>
            </div>
            <PosCard size="sm" class="flex-none gap-2 p-4">
              <UiInput placeholder="주문번호, 상품명, 금액" />
              <UiInput placeholder="0000-00-00(토)" />
            </PosCard>
            <PosCard size="sm" class="p-3">
              <p class="shrink-0 text-xs text-muted">총 24건</p>
              <UiScrollArea class="flex-1 min-h-0">
                <ul class="pos-data-list">
                  <li v-for="n in 24" :key="n" class="pos-data-list__item">
                    <div class="pos-data-list__item-body">
                      <div class="pos-data-list__item-row">
                        <p class="pos-data-list__item-title">주문번호 2616011990{{ n }}</p>
                        <p class="pos-data-list__item-amount">35,000원</p>
                      </div>
                    </div>
                  </li>
                </ul>
              </UiScrollArea>
            </PosCard>
          </div>

          <div class="pos-split__wide gap-2">
            <div class="flex items-center h-8 shrink-0">
              <h3 class="title__bold">결제 상세</h3>
            </div>
            <PosCard class="items-center justify-center text-sm text-muted">
              표시할 결제 내역이 없습니다
            </PosCard>
          </div>
        </div>
      </div>
    \`
  })
}`,...(n=(d=i.parameters)==null?void 0:d.docs)==null?void 0:n.source}}};const x=["WideFirst","FixFirst"];export{i as FixFirst,s as WideFirst,x as __namedExportsOrder,v as default};
