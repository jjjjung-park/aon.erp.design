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
          "text-muted hover:text-default dark:hover:bg-accent/50 disabled:bg-background ",
      },
      size: {
        "sm": "h-6 rounded-md px-padding-xs text-xs [&_svg:not([class*='size-'])]:size-3",
        "md": "h-10 rounded-md px-padding-xs text-md [&_svg:not([class*='size-'])]:size-4",
        "lg": "h-14 rounded-md px-padding-xs text-md [&_svg:not([class*='size-'])]:size-6",
        "icon-sm": "size-8 rounded-sm [&_svg:not([class*='size-'])]:size-4 ",
        "icon": "size-10 rounded-sm [&_svg:not([class*='size-'])]:size-6 ",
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
