"use client";

import * as React from "react";
import { AlertTriangle, Info } from "lucide-react";
import { cn } from "@shared/lib";
import { Typography, type TypographyProps } from "@shared/ui/typography";

export type InlineNoticeTone = "default" | "warning" | "danger" | "primary";
export type InlineNoticeSurface = "card" | "bar" | "plain";

export type InlineNoticeProps = {
    children: React.ReactNode;
    /** 색상 — 텍스트·아이콘·배경 색을 결정 */
    tone?: InlineNoticeTone;
    /**
     * 표면(배경/패딩) 스타일.
     * - `card` 라운드 박스 + 옅은 배경 (기본)
     * - `bar` 양쪽 끝까지 차는 띠형 (라운드 없음)
     * - `plain` 배경/패딩 없음 (텍스트만)
     */
    surface?: InlineNoticeSurface;
    /**
     * `undefined`면 톤별 자동(warning/danger=AlertTriangle, primary=Info),
     * `null`이면 아이콘 비표시.
     */
    icon?: React.ReactNode | null;
    role?: "alert" | "status" | "note";
    className?: string;
    textClassName?: string;
};

const TONE_TEXT_TONE: Record<InlineNoticeTone, NonNullable<TypographyProps["tone"]>> = {
    default: "ds-secondary",
    warning: "ds-notice",
    danger: "ds-error",
    primary: "ds-accent",
};

const TONE_AUTO_ICON: Record<InlineNoticeTone, React.ComponentType<{ className?: string }> | null> =
    {
        default: null,
        warning: AlertTriangle,
        danger: AlertTriangle,
        primary: Info,
    };

const TONE_SURFACE_BG: Record<InlineNoticeTone, string> = {
    default: "bg-ds-bg-card",
    warning: "bg-ds-warning/10",
    danger: "bg-ds-error/10",
    primary: "bg-ds-bg-primary",
};

const TONE_ICON_COLOR: Record<InlineNoticeTone, string> = {
    default: "text-ds-text-muted",
    warning: "text-ds-notice",
    danger: "text-ds-error",
    primary: "text-ds-primary",
};

const SURFACE_LAYOUT: Record<InlineNoticeSurface, string> = {
    card: "flex gap-2 rounded-ds-sm p-3",
    bar: "flex gap-2 rounded-ds-sm px-4 py-2",
    plain: "flex gap-2",
};

const TEXT_REF_ATTR = "data-inline-notice-body";

export function InlineNotice({
    children,
    tone = "default",
    surface = "card",
    icon,
    role,
    className,
    textClassName,
}: InlineNoticeProps) {
    const AutoIcon = icon === undefined ? TONE_AUTO_ICON[tone] : null;
    const resolvedIcon = AutoIcon ? (
        <AutoIcon className={cn("h-4 w-4 shrink-0", TONE_ICON_COLOR[tone])} aria-hidden />
    ) : (
        icon
    );

    const containerRef = React.useRef<HTMLDivElement>(null);
    const [isMultiline, setIsMultiline] = React.useState(false);

    React.useLayoutEffect(() => {
        const container = containerRef.current;
        if (!container) return;
        const textEl = container.querySelector<HTMLElement>(`[${TEXT_REF_ATTR}]`);
        if (!textEl) return;

        const measure = () => {
            const styles = window.getComputedStyle(textEl);
            const fontSize = parseFloat(styles.fontSize);
            const lineHeight = parseFloat(styles.lineHeight);
            const unit = Number.isFinite(lineHeight) ? lineHeight : fontSize * 1.2;
            setIsMultiline(textEl.getBoundingClientRect().height > unit * 1.4);
        };

        measure();
        const ro = new ResizeObserver(measure);
        ro.observe(textEl);
        ro.observe(container);
        return () => ro.disconnect();
    }, [children]);

    return (
        <div
            ref={containerRef}
            role={role}
            className={cn(
                SURFACE_LAYOUT[surface],
                isMultiline ? "items-start" : "items-center",
                surface !== "plain" && TONE_SURFACE_BG[tone],
                className,
            )}
        >
            {resolvedIcon ?? null}
            <Typography
                as="p"
                variant="label-md"
                tone={TONE_TEXT_TONE[tone]}
                className={textClassName}
                {...{ [TEXT_REF_ATTR]: "" }}
            >
                {children}
            </Typography>
        </div>
    );
}
