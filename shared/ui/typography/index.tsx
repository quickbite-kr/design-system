import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@shared/lib";

export const typographyVariants = cva("tracking-[-0.04em]", {
    variants: {
        variant: {
            /* ── 기존 (마이그레이션 완료 후 제거) ── */
            display: "text-[2rem] font-bold leading-[1.2]",
            headline: "text-2xl font-bold leading-[1.2]",
            price: "text-xl font-bold leading-[1.2]",
            title: "text-lg font-bold leading-[1.2]",
            label: "text-base font-bold leading-[1.2]",
            labelMedium: "text-base font-medium leading-[1.2]",
            body: "text-sm font-medium leading-[1.2]",
            strong: "text-sm font-bold leading-[1.2]",
            caption: "text-xs font-medium leading-[1.2]",

            /* ── v2: Display ── */
            "display-lg": "text-[32px] font-bold leading-[1.2]",
            "display-md-bold": "text-[28px] font-bold leading-[1.2]",
            "display-md": "text-[28px] font-semibold leading-[1.2]",

            /* ── v2: Heading ── */
            "heading-xl": "text-[24px] font-black leading-[1.2]",
            "heading-lg": "text-[22px] font-bold leading-[1.2]",
            "heading-md": "text-[20px] font-bold leading-[1.2]",
            "heading-md-soft": "text-[20px] font-semibold leading-[1.2]",

            /* ── v2: Title ── */
            "title-lg": "text-[18px] font-semibold leading-[1.2]",
            "title-md": "text-[16px] font-bold leading-[1.2]",
            "title-md-soft": "text-[16px] font-semibold leading-[1.2]",
            "title-md-regular": "text-[16px] font-medium leading-[1.2]",

            /* ── v2: Body ── */
            "body-md-bold": "text-[15px] font-bold leading-[1.2]",
            "body-md": "text-[15px] font-semibold leading-[1.2]",
            "body-md-regular": "text-[15px] font-medium leading-[1.2]",
            "body-sm-bold": "text-[14px] font-bold leading-[1.2]",
            "body-sm": "text-[14px] font-semibold leading-[1.2]",
            "body-sm-regular": "text-[14px] font-medium leading-[1.2]",

            /* ── v2: Label ── */
            "label-lg-bold": "text-[13px] font-bold leading-[1.2]",
            "label-lg": "text-[13px] font-semibold leading-[1.2]",
            "label-lg-regular": "text-[13px] font-medium leading-[1.2]",
            "label-md": "text-[12px] font-medium leading-[1.2]",
            "label-md-muted": "text-[12px] font-normal leading-[1.2]",
            "label-sm-bold": "text-[11px] font-bold leading-[1.2]",
            "label-sm": "text-[11px] font-medium leading-[1.2]",
        },
        align: {
            left: "text-left",
            center: "text-center",
            right: "text-right",
        },
        tone: {
            /* ── 기존 (마이그레이션 완료 후 제거) ── */
            default: "text-foreground",
            muted: "text-muted-foreground",
            lightMuted: "text-muted-foreground/80",
            primary: "text-primary",
            danger: "text-destructive",

            /* ── v2 ── */
            "ds-primary": "text-ds-text-primary",
            "ds-secondary": "text-ds-text-secondary",
            "ds-tertiary": "text-ds-text-tertiary",
            "ds-muted": "text-ds-text-muted",
            "ds-disabled": "text-ds-text-disabled",
            "ds-accent": "text-ds-primary",
            "ds-error": "text-ds-error",
            "ds-warning": "text-ds-warning",
            "ds-notice": "text-ds-notice",

            /** 배너·히어로 등 고대비 배경용 (테마와 무관하게 고정 색이 필요할 때만) */
            white: "text-white",
            black: "text-black",
        },
        truncate: {
            true: "truncate",
            false: "",
        },
    },
    defaultVariants: {
        variant: "body",
        align: "left",
        tone: "default",
        truncate: false,
    },
});

/** v2 typography variant 목록 (스토리·배너 등 공통 참조) */
export const TYPOGRAPHY_V2_VARIANTS = [
    "display-lg",
    "display-md",
    "heading-lg",
    "heading-md",
    "heading-md-soft",
    "title-lg",
    "title-md",
    "title-md-soft",
    "body-md-bold",
    "body-md",
    "body-md-regular",
    "body-sm-bold",
    "body-sm",
    "body-sm-regular",
    "label-lg-bold",
    "label-lg",
    "label-lg-regular",
    "label-md",
    "label-md-muted",
    "label-sm-bold",
    "label-sm",
] as const;

export type TypographyV2Variant = (typeof TYPOGRAPHY_V2_VARIANTS)[number];

/** DS 톤 + 고정 흑백 (스토리 컨트롤·문서용) */
export const TYPOGRAPHY_DS_TONES = [
    "ds-primary",
    "ds-secondary",
    "ds-tertiary",
    "ds-muted",
    "ds-disabled",
    "ds-accent",
    "ds-error",
    "ds-warning",
    "ds-notice",
    "white",
    "black",
] as const;

export type TypographyDsTone = (typeof TYPOGRAPHY_DS_TONES)[number];

type BaseProps = VariantProps<typeof typographyVariants> & {
    as?: React.ElementType;
    className?: string;
    children?: React.ReactNode;
    htmlFor?: string;
    ref?: React.RefObject<HTMLElement>;
};

/**
 * NOTE:
 * - Polymorphic 타입을 완벽하게(태그별 props까지) 맞추려면 제네릭/유틸 타입이 더 필요함.
 * - 지금은 "디자인 시스템 최소 세트" 단계라, 우선 JSX 네임스페이스 이슈를 확실히 제거하고
 *   실사용에 충분한 수준으로만 간단하게 둠.
 */
export type TypographyProps = BaseProps & React.HTMLAttributes<HTMLElement>;

export function Typography({
    as,
    variant,
    align,
    tone,
    truncate,
    className,
    htmlFor,
    ref,
    ...props
}: TypographyProps) {
    const Comp = (as ?? "p") as React.ElementType;

    return (
        <Comp
            ref={ref}
            className={cn(typographyVariants({ variant, align, tone, truncate }), className)}
            {...(htmlFor !== undefined ? { htmlFor } : {})}
            {...props}
        />
    );
}
