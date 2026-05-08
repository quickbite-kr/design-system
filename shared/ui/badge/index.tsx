import * as React from "react";

import { cn } from "@shared/lib";
import { Badge as ShadcnBadge } from "@shared/ui/shadcn/badge";
import { Typography } from "@shared/ui/typography";

const sizeRootClasses = {
    md: "h-6.5 px-1 py-0 rounded-ds-sm",
    sm: "h-5 px-1.5 py-0 rounded-sm",
} as const;

export type BadgeSize = keyof typeof sizeRootClasses;

const variantClasses = {
    /** 채워진 배지 — 본 디자인 시스템의 기본 형태 */
    fill: "border-transparent bg-ds-text-primary text-ds-white",
    /** 외곽선만 있는 배지 — 약한 강조 */
    line: "border border-ds-border bg-transparent text-ds-text-primary",
} as const;

export type BadgeVariant = keyof typeof variantClasses;

export type BadgeProps = Omit<
    React.ComponentPropsWithoutRef<typeof ShadcnBadge>,
    "size" | "variant"
> & {
    size?: BadgeSize;
    variant?: BadgeVariant;
};

function renderBadgeContent(children: React.ReactNode, size: BadgeSize) {
    const childArray = React.Children.toArray(children);
    const isTextContent =
        childArray.length > 0 &&
        childArray.every((child) => typeof child === "string" || typeof child === "number");

    if (isTextContent) {
        const textVariant = size === "sm" ? "label-sm" : "body-sm";
        return (
            <Typography as="span" variant={textVariant} className="text-inherit leading-1">
                {childArray}
            </Typography>
        );
    }
    return children;
}

export function Badge({
    className,
    children,
    size = "md",
    variant = "fill",
    ...props
}: BadgeProps) {
    return (
        <ShadcnBadge
            className={cn(
                "inline-flex box-border items-center justify-center gap-1 font-normal shadow-none",
                sizeRootClasses[size],
                variantClasses[variant],
                className,
            )}
            {...props}
        >
            {renderBadgeContent(children, size)}
        </ShadcnBadge>
    );
}
Badge.displayName = "Badge";

export { badgeVariants } from "@shared/ui/shadcn/badge";
