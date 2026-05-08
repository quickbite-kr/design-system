import * as React from "react";
import { cn } from "@shared/lib";
import { Label } from "@shared/ui/label";
import { Typography } from "@shared/ui/typography";

/* ────────────────────────────────── FormField ─────────────────────────────── */

const LAYOUT_CLASS = {
    vertical: "flex flex-col gap-2.5",
    horizontal: "grid grid-cols-[72px_1fr] items-center gap-2",
} as const;

export type FormFieldProps = {
    /** 필드 레이블 텍스트 */
    label: string;
    /** 연결할 input의 id */
    htmlFor?: string;
    /** 에러 메시지 (있을 때만 표시) */
    error?: string;
    /** 레이블과 컨트롤 배치 — vertical: 위·아래, horizontal: 좌·우 (기본 vertical) */
    layout?: keyof typeof LAYOUT_CLASS;
    children: React.ReactNode;
    className?: string;
    isRequired?: boolean;
};

/**
 * Label + input 영역 + 에러 메시지 패턴을 표준화합니다.
 * layout으로 위·아래(vertical) / 좌·우(horizontal) 배치를 선택할 수 있습니다.
 */
export function FormField({
    label,
    htmlFor,
    error,
    layout = "vertical",
    children,
    className,
    isRequired = false,
}: FormFieldProps) {
    const errorBlock = error ? (
        <Typography variant="label-md" tone="ds-error">
            {error}
        </Typography>
    ) : null;

    return (
        <div className={cn(LAYOUT_CLASS[layout], className)}>
            <Label htmlFor={htmlFor}>
                <Typography as="span" variant="label-md" tone="ds-muted">
                    {label}
                </Typography>
                {isRequired && (
                    <Typography as="span" variant="label-md" tone="ds-accent" className="ml-0.5">
                        *
                    </Typography>
                )}
            </Label>
            {layout === "horizontal" ? (
                <div className="flex min-w-0 flex-col">
                    {children}
                    {errorBlock}
                </div>
            ) : (
                <>
                    {children}
                    {errorBlock}
                </>
            )}
        </div>
    );
}

/* ────────────────────────────────── FormSection ───────────────────────────── */

const DEFAULT_CONTENT_CLASS = "flex flex-col gap-3";
const DEFAULT_SECTION_CLASS = "mt-5 flex flex-col gap-3";

export type FormSectionProps = {
    /** 섹션 상단 제목 (h3, label variant) */
    title?: string;
    subtitle?: string;
    /** 제목 우측 액션 영역 (초기화 버튼 등) */
    headerAction?: React.ReactNode;
    /** children을 감쌀 wrapper에 적용할 className (예: mt-4 space-y-3) */
    contentClassName?: string;
    children: React.ReactNode;
    className?: string;
    isRequired?: boolean;
};

export function FormSection({
    title,
    subtitle,
    headerAction,
    contentClassName,
    children,
    className,
    isRequired = false,
}: FormSectionProps) {
    const hasHeader = title || headerAction;
    const contentClass =
        contentClassName ?? (hasHeader ? DEFAULT_SECTION_CLASS : DEFAULT_CONTENT_CLASS);
    const content = contentClass ? (
        <div className={cn("space-y-1", contentClass)}>{children}</div>
    ) : (
        children
    );

    return (
        <section className={cn("py-6", className)}>
            {hasHeader && (
                <div className={cn(headerAction && "flex items-center justify-between gap-2")}>
                    {title && (
                        <div className="flex items-center gap-1">
                            <Typography as="h3" variant="title-lg" tone="ds-primary">
                                {title}
                                {isRequired && (
                                    <Typography
                                        as="span"
                                        variant="title-lg"
                                        tone="ds-accent"
                                        className="ml-1"
                                    >
                                        *
                                    </Typography>
                                )}
                                {subtitle && (
                                    <Typography
                                        as="span"
                                        variant="label-md"
                                        tone="ds-muted"
                                        className="ml-2"
                                    >
                                        {subtitle}
                                    </Typography>
                                )}
                            </Typography>
                        </div>
                    )}

                    {headerAction}
                </div>
            )}
            {content}
        </section>
    );
}

/* ────────────────────────────────── Compound ──────────────────────────────── */

/** 폼 레이아웃 컴파운드: Form.Section, Form.Field */
export const Form = {
    Section: FormSection,
    Field: FormField,
} as const;
