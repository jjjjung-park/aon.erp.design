const h={title:"POS/UI 패턴/InfoList",tags:["autodocs"],parameters:{docs:{description:{component:["POS 정보 목록 — 라벨–값 한 줄 (Figma 로컬 `SubItem` 215회 + `Amount Display` 32회). 값에는 금액뿐 아니라 결제 유형·메모·환급 이력 같은 글자도 들어간다(결제 상세 패널 「결제 정보」「기타 정보」). 주문·결제·분할결제·결제완료 화면, 할인·분할결제·환불 모달 왼쪽 요약, 결제/환불 내역·교환 상세 등에서 쓴다. **컴포넌트가 아니라 class로 쓰는 마크업 패턴**(2026-11-30 사용자 결정). `Amount Display`(금액 크게)도 따로 class 없이 세로형 줄로 쓴다(사용자 결정).","","```html",'<div class="pos-info-list gap-1.5">','  <dl class="pos-info-list__item"><dt>총 결제 금액</dt><dd>100,000원</dd></dl>','  <dl class="pos-info-list__item"><dt>할인 금액</dt><dd class="text-danger">-120,000원</dd></dl>','  <dl class="pos-info-list__item pos-info-list__item--detail"><dt>이전 결제금액 (1)</dt><dd>-40,000원</dd></dl>',"  <!-- 금액 크게 (Figma Amount Display) -->",'  <dl class="pos-info-list__item pos-info-list__item--vertical"><dt>결제 후 잔액</dt><dd class="text-lg">0원</dd></dl>',"</div>","```","","- 이름은 BEM: 블록 `.pos-info-list`(라벨–값 줄 묶음, 세로로 쌓기만) → 줄 `__item` → 변형 `--detail`·`--vertical`. 다른 목록은 블록을 따로 (`pos-product-list`, `pos-history-list` 예정). 모두 `index.css` 맨 끝 `/*pos*/` 블록","- `.pos-info-list__item`: 라벨(`dt`) 14px 보통 · 금액(`dd`) 14px 굵게, 양 끝 정렬","- Figma에 나오는 4가지:","  - 기본: 검정 / 검정 (총 주문 금액, 환급 금액)","  - 할인: 금액만 빨강 — `dd`에 `text-danger` (총 할인금액, 할인 금액)","  - 세부 항목: `.pos-info-list__item--detail` — 회색 + 들여쓰기 8. 위 줄의 내역 (총 할인금액 아래 기본·상품·전체 할인, 총 결제 금액 아래 이전 결제금액, Figma 28곳 모두 같음)","  - 강조: 금액만 파랑 — `dd`에 `text-primary` (결제 후 잔액)","- **금액 크게(Figma `Amount Display`)**: `.pos-info-list__item--vertical`(라벨 위·금액 아래, 간격 4) + `dd`에 `text-lg`(20px). 색은 같은 방식 — 이번 결제 금액·발행 금액·할인 적용중은 `text-primary`, 총 환불금액은 `text-danger`. 패널 위에 혼자 있을 때도 BEM상 `.pos-info-list`로 감싼다",'  - 설명("3명 중 1번째", Figma 1곳)은 `dd`면 굵게 나와서 `dl` 다음에 `<p class="text-xs text-muted">`로','- 환불 모달(전체환불·분할환불·분할환불-환불완료) 왼쪽 아래: Figma는 총 결제 금액·남은 결제 금액이 14px 세로형이지만 **다른 화면 규칙에 맞춤**(2026-11-30 사용자 결정) — 총 결제 금액은 가로 한 줄, 남은 결제 금액은 **"환불 후 잔액"으로 이름을 바꿔**(결제 후 잔액과 짝) 구분선 아래 금액 크게',"- **디자인 정책 — 왼쪽 회색 칸** (2026-11-30): 금액 크게는 두 자리에서만. 강조 단계: 최상위 강조형 > 강조형 > 일반","  - **맨 위: 최상위 강조형 — 이번 동작의 금액**, 파랑 (이번 결제 금액·이번 환불 예정 금액·발행 금액·할인 적용중)","  - 가운데 목록: 일반 — 가로 한 줄 (계산 근거·내역)","  - **맨 아래: 강조형 — 이 화면에서 눈에 띄어야 하는 금액**, 구분선 아래 검정 (결제 후 잔액·현재판매가·환불 후 잔액)","  - 위·아래는 화면에 따라 없을 수 있음. 14px 세로형은 쓰지 않음",'- 줄 사이 간격·구분선은 화면에서 (`.pos-info-list`에 `gap-*`, `<UiSeparator class="data-[orientation=horizontal]:h-px bg-border" />`). Figma 간격이 4·6·12로 제각각이라 class에 안 넣음',"- 금액 콤마·부호·단위는 개발이 만든 문자열 그대로","- Figma 확인 필요: `SubItem` 세트가 3벌이라 높이 20/24가 섞여 있음, `align` 값 이름이 반대(`vertical`이 가로 한 줄), `Amount Display`도 로컬·라이브러리 2벌"].join(`
`)}}}},d={name:"분할결제 모달 왼쪽 칸",render:()=>({template:`
      <div class="flex h-[488px] w-[200px] flex-col justify-between rounded-md bg-surface-muted p-5 box-content">
        <div class="pos-info-list">
          <dl class="pos-info-list__item pos-info-list__item--vertical"><dt>이번 결제 금액</dt><dd class="text-lg text-primary">44,680원</dd></dl>
        </div>
        <div class="pos-info-list gap-3">
          <div class="flex flex-col gap-1.5">
            <dl class="pos-info-list__item"><dt>총 결제 금액</dt><dd>100,000원</dd></dl>
            <dl class="pos-info-list__item"><dt>남은 결제 금액</dt><dd>44,680원</dd></dl>
            <div class="flex flex-col gap-1">
              <dl class="pos-info-list__item pos-info-list__item--detail"><dt>이전 결제금액 (1)</dt><dd>-40,000원</dd></dl>
              <dl class="pos-info-list__item pos-info-list__item--detail"><dt>이전 결제금액 (2)</dt><dd>-15,320원</dd></dl>
            </div>
          </div>
          <UiSeparator class="data-[orientation=horizontal]:h-px bg-border" />
          <dl class="pos-info-list__item"><dt>거스름돈</dt><dd>5,400원</dd></dl>
          <UiSeparator class="data-[orientation=horizontal]:h-px bg-border" />
          <dl class="pos-info-list__item pos-info-list__item--vertical"><dt>결제 후 잔액</dt><dd class="text-lg">0원</dd></dl>
        </div>
      </div>
    `})},t={name:"색 4가지",render:()=>({template:`
      <div class="pos-info-list w-[200px] gap-1.5 p-5 box-content">
        <dl class="pos-info-list__item"><dt>총 주문 금액</dt><dd>120,000원</dd></dl>
        <dl class="pos-info-list__item"><dt>총 할인금액</dt><dd class="text-danger">-20,000원</dd></dl>
        <dl class="pos-info-list__item pos-info-list__item--detail"><dt>기본 할인</dt><dd>-10,000원</dd></dl>
        <dl class="pos-info-list__item pos-info-list__item--detail"><dt>상품 할인</dt><dd>-10,000원</dd></dl>
        <dl class="pos-info-list__item"><dt>결제 후 잔액</dt><dd class="text-primary">70,000원</dd></dl>
      </div>
    `})},s={name:"환불 모달 왼쪽 칸 (분할환불)",render:()=>({template:`
      <div class="flex h-[488px] w-[200px] flex-col justify-between rounded-md bg-surface-muted p-5 box-content">
        <div class="pos-info-list">
          <dl class="pos-info-list__item pos-info-list__item--vertical"><dt>이번 환불 예정 금액</dt><dd class="text-lg text-primary">70,000원</dd></dl>
        </div>
        <div class="pos-info-list gap-3">
          <dl class="pos-info-list__item"><dt>총 결제 금액</dt><dd>100,000원</dd></dl>
          <UiSeparator class="data-[orientation=horizontal]:h-px bg-border" />
          <dl class="pos-info-list__item pos-info-list__item--vertical"><dt>환불 후 잔액</dt><dd class="text-lg">66,667원</dd></dl>
        </div>
      </div>
    `})},i={name:"금액 크게 (색 3가지)",render:()=>({template:`
      <div class="pos-info-list w-[200px] gap-6 p-5 box-content">
        <dl class="pos-info-list__item pos-info-list__item--vertical"><dt>현재판매가</dt><dd class="text-lg">60,000원</dd></dl>
        <dl class="pos-info-list__item pos-info-list__item--vertical"><dt>이번 결제 금액</dt><dd class="text-lg text-primary">44,680원</dd></dl>
        <dl class="pos-info-list__item pos-info-list__item--vertical"><dt>총 환불금액</dt><dd class="text-lg text-danger">-125,000원</dd></dl>
      </div>
    `})},l={name:"정보 (결제 상세 패널)",render:()=>({template:`
      <div class="flex w-[552px] flex-col gap-6 p-6 box-content">
        <div class="pos-info-list gap-2">
          <dl class="pos-info-list__item"><dt>결제 유형</dt><dd>카드(국민) 외 3건</dd></dl>
          <dl class="pos-info-list__item"><dt>총 주문 금액</dt><dd>30,000,000원</dd></dl>
          <dl class="pos-info-list__item"><dt>총 할인 금액</dt><dd class="text-danger">-13,000원</dd></dl>
          <dl class="pos-info-list__item"><dt>총 결제 금액</dt><dd>230,000,000원</dd></dl>
        </div>
        <div class="pos-info-list gap-2">
          <dl class="pos-info-list__item"><dt>환급 이력</dt><dd>-</dd></dl>
          <dl class="pos-info-list__item"><dt>메모</dt><dd>특이한 고객</dd></dl>
        </div>
      </div>
    `})};var e,o,a;d.parameters={...d.parameters,docs:{...(e=d.parameters)==null?void 0:e.docs,source:{originalSource:`{
  name: '분할결제 모달 왼쪽 칸',
  render: () => ({
    template: \`
      <div class="flex h-[488px] w-[200px] flex-col justify-between rounded-md bg-surface-muted p-5 box-content">
        <div class="pos-info-list">
          <dl class="pos-info-list__item pos-info-list__item--vertical"><dt>이번 결제 금액</dt><dd class="text-lg text-primary">44,680원</dd></dl>
        </div>
        <div class="pos-info-list gap-3">
          <div class="flex flex-col gap-1.5">
            <dl class="pos-info-list__item"><dt>총 결제 금액</dt><dd>100,000원</dd></dl>
            <dl class="pos-info-list__item"><dt>남은 결제 금액</dt><dd>44,680원</dd></dl>
            <div class="flex flex-col gap-1">
              <dl class="pos-info-list__item pos-info-list__item--detail"><dt>이전 결제금액 (1)</dt><dd>-40,000원</dd></dl>
              <dl class="pos-info-list__item pos-info-list__item--detail"><dt>이전 결제금액 (2)</dt><dd>-15,320원</dd></dl>
            </div>
          </div>
          <UiSeparator class="data-[orientation=horizontal]:h-px bg-border" />
          <dl class="pos-info-list__item"><dt>거스름돈</dt><dd>5,400원</dd></dl>
          <UiSeparator class="data-[orientation=horizontal]:h-px bg-border" />
          <dl class="pos-info-list__item pos-info-list__item--vertical"><dt>결제 후 잔액</dt><dd class="text-lg">0원</dd></dl>
        </div>
      </div>
    \`
  })
}`,...(a=(o=d.parameters)==null?void 0:o.docs)==null?void 0:a.source}}};var n,p,c;t.parameters={...t.parameters,docs:{...(n=t.parameters)==null?void 0:n.docs,source:{originalSource:`{
  name: '색 4가지',
  render: () => ({
    template: \`
      <div class="pos-info-list w-[200px] gap-1.5 p-5 box-content">
        <dl class="pos-info-list__item"><dt>총 주문 금액</dt><dd>120,000원</dd></dl>
        <dl class="pos-info-list__item"><dt>총 할인금액</dt><dd class="text-danger">-20,000원</dd></dl>
        <dl class="pos-info-list__item pos-info-list__item--detail"><dt>기본 할인</dt><dd>-10,000원</dd></dl>
        <dl class="pos-info-list__item pos-info-list__item--detail"><dt>상품 할인</dt><dd>-10,000원</dd></dl>
        <dl class="pos-info-list__item"><dt>결제 후 잔액</dt><dd class="text-primary">70,000원</dd></dl>
      </div>
    \`
  })
}`,...(c=(p=t.parameters)==null?void 0:p.docs)==null?void 0:c.source}}};var r,_,m;s.parameters={...s.parameters,docs:{...(r=s.parameters)==null?void 0:r.docs,source:{originalSource:`{
  name: '환불 모달 왼쪽 칸 (분할환불)',
  render: () => ({
    template: \`
      <div class="flex h-[488px] w-[200px] flex-col justify-between rounded-md bg-surface-muted p-5 box-content">
        <div class="pos-info-list">
          <dl class="pos-info-list__item pos-info-list__item--vertical"><dt>이번 환불 예정 금액</dt><dd class="text-lg text-primary">70,000원</dd></dl>
        </div>
        <div class="pos-info-list gap-3">
          <dl class="pos-info-list__item"><dt>총 결제 금액</dt><dd>100,000원</dd></dl>
          <UiSeparator class="data-[orientation=horizontal]:h-px bg-border" />
          <dl class="pos-info-list__item pos-info-list__item--vertical"><dt>환불 후 잔액</dt><dd class="text-lg">66,667원</dd></dl>
        </div>
      </div>
    \`
  })
}`,...(m=(_=s.parameters)==null?void 0:_.docs)==null?void 0:m.source}}};var f,x,g;i.parameters={...i.parameters,docs:{...(f=i.parameters)==null?void 0:f.docs,source:{originalSource:`{
  name: '금액 크게 (색 3가지)',
  render: () => ({
    template: \`
      <div class="pos-info-list w-[200px] gap-6 p-5 box-content">
        <dl class="pos-info-list__item pos-info-list__item--vertical"><dt>현재판매가</dt><dd class="text-lg">60,000원</dd></dl>
        <dl class="pos-info-list__item pos-info-list__item--vertical"><dt>이번 결제 금액</dt><dd class="text-lg text-primary">44,680원</dd></dl>
        <dl class="pos-info-list__item pos-info-list__item--vertical"><dt>총 환불금액</dt><dd class="text-lg text-danger">-125,000원</dd></dl>
      </div>
    \`
  })
}`,...(g=(x=i.parameters)==null?void 0:x.docs)==null?void 0:g.source}}};var v,u,b;l.parameters={...l.parameters,docs:{...(v=l.parameters)==null?void 0:v.docs,source:{originalSource:`{
  name: '정보 (결제 상세 패널)',
  render: () => ({
    template: \`
      <div class="flex w-[552px] flex-col gap-6 p-6 box-content">
        <div class="pos-info-list gap-2">
          <dl class="pos-info-list__item"><dt>결제 유형</dt><dd>카드(국민) 외 3건</dd></dl>
          <dl class="pos-info-list__item"><dt>총 주문 금액</dt><dd>30,000,000원</dd></dl>
          <dl class="pos-info-list__item"><dt>총 할인 금액</dt><dd class="text-danger">-13,000원</dd></dl>
          <dl class="pos-info-list__item"><dt>총 결제 금액</dt><dd>230,000,000원</dd></dl>
        </div>
        <div class="pos-info-list gap-2">
          <dl class="pos-info-list__item"><dt>환급 이력</dt><dd>-</dd></dl>
          <dl class="pos-info-list__item"><dt>메모</dt><dd>특이한 고객</dd></dl>
        </div>
      </div>
    \`
  })
}`,...(b=(u=l.parameters)==null?void 0:u.docs)==null?void 0:b.source}}};const y=["Panel","Colors","Refund","Large","Info"];export{t as Colors,l as Info,i as Large,d as Panel,s as Refund,y as __namedExportsOrder,h as default};
