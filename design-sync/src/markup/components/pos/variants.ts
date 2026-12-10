import type { VariantProps } from "class-variance-authority"
import { cva } from "class-variance-authority"
// 일반 버튼 variant
export const posButtonVariants = cva(
  "inline-flex align-middle items-center justify-center gap-1  whitespace-nowrap rounded-sm  font-bold transition-all cursor-pointer " +
  "disabled:pointer-events-none [&_svg]:pointer-events-none disabled:bg-disabled disabled:border-0 disabled:text-disabled-text shrink-0 [&_svg]:shrink-0 outline-none " +
  " aria-invalid:ring-danger/20 dark:aria-invalid:ring-danger/40 aria-invalid:border-danger focus-visible:ring-ring/50 focus-visible:ring-[2px] ",
  {
    variants: {
      variant: {
        primary:
          "bg-primary text-neutral shadow-xs hover:bg-[var(--color-blue-600)] active:bg-[var(--color-blue-700)]",
        destructive:
          "bg-danger-light text-danger border-danger/20 border shadow-xs hover:border-danger active:bg-danger/15",
        outline:
          "bg-background border border-border text-muted shadow-xs hover:text-default hover:border-default active:bg-surface-muted dark:bg-inputs/30 dark:border-border dark:hover:bg-inputs/50",
        secondary:
          "bg-primary-light border-primary/20 border text-primary shadow-xs hover:border-primary active:bg-primary/15",
        ghost:
          "text-muted hover:text-default dark:hover:bg-accent/50 disabled:bg-background disabled:bg-transparent",
      },
      // 아이콘 크기를 버튼이 정할 때(size-* class 없는 svg)만 선 굵기 보정 — 12px 2.8·16px 2.4, 24px는 루시드 기본 2
      // (class로 size-3·size-4를 준 아이콘은 index.css의 전역 보정이 같은 값을 줌)
      size: {
        "sm": "h-6 rounded-md px-padding-xs text-xs [&_svg:not([class*='size-'])]:size-3 [&_svg.lucide:not([class*='size-'])]:[stroke-width:calc(var(--shape-stroke-xs)*2)]",
        "md": "h-10 rounded-md px-padding-xs text-md [&_svg:not([class*='size-'])]:size-4 [&_svg.lucide:not([class*='size-'])]:[stroke-width:calc(var(--shape-stroke-sm)*1.5)]",
        "lg": "h-14 rounded-md px-padding-xs text-md [&_svg:not([class*='size-'])]:size-6",
        "icon-sm": "size-8 rounded-sm [&_svg:not([class*='size-'])]:size-4 [&_svg.lucide:not([class*='size-'])]:[stroke-width:calc(var(--shape-stroke-sm)*1.5)]",
        "icon": "size-10 rounded-sm [&_svg:not([class*='size-'])]:size-6",
      },
    },

  },
)

export type PosButtonVariants = VariantProps<typeof posButtonVariants>

// 토글 버튼 variant
export const posToggleVariants = cva(
  "px-0 min-w-0 transition-all cursor-pointer shrink-0 outline-none disabled:pointer-events-none disabled:opacity-100 disabled:bg-disabled disabled:border-0 disabled:text-disabled-text focus-visible:ring-[2px] " +
  "bg-background border border-border text-muted shadow-xs hover:bg-background hover:border-primary hover:text-primary active:bg-primary-light active:border-primary active:text-primary " +
  "data-[state=on]:border-transparent data-[state=on]:bg-primary-light data-[state=on]:text-primary data-[state=on]:hover:border-primary  data-[state=on]:active:border-primary",
  {
    variants: {
      size: {
        "icon-sm": "size-8 rounded-sm [&_svg:not([class*='size-'])]:size-4",
        "icon": "size-10 rounded-sm [&_svg:not([class*='size-'])]:size-6",
      },
    },
    defaultVariants: {
      size: "icon",
    },
  },
)

export type PosToggleVariants = VariantProps<typeof posToggleVariants>

// 카드(흰 상자) variant — 바닥 화면 칸 안의 흰 본문. 테두리 없음, 칸을 채움(flex-1)
// 패딩 기본값만 size로 정하고(lg 넓은 칸 · sm 고정 칸), 다른 화면은 class로 덮어씀 (PosCard가 cn으로 겹치는 패딩을 정리)
export const posCardVariants = cva(
  "flex flex-col flex-1 min-h-0 rounded-md bg-background",
  {
    variants: {
      size: {
        lg: "p-6",
        sm: "px-6 py-3",
      },
    },
    defaultVariants: {
      size: "lg",
    },
  },
)

export type PosCardVariants = VariantProps<typeof posCardVariants>
