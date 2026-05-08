import * as React from "react";
import { ChevronRight } from "lucide-react";
import Link from "next/link";

import { cn } from "@shared/lib";
import { Typography, type TypographyProps } from "@shared/ui/typography";

export type ContentSectionRootProps = React.HTMLAttributes<HTMLElement> & {
    /** 섹션 제목과 연결할 heading id (section aria-labelledby에 사용) */
    headingId?: string;
};

export function ContentSectionRoot({
    headingId,
    className,
    children,
    ...props
}: ContentSectionRootProps) {
    const labelledBy = props["aria-labelledby"] ?? headingId;

    return (
        <section
            {...props}
            aria-labelledby={labelledBy}
            className={cn("flex flex-col w-full gap-5 lg:gap-6", className)}
        >
            {children}
        </section>
    );
}

export type ContentSectionHeaderProps = React.HTMLAttributes<HTMLDivElement>;

export function ContentSectionHeader({ className, ...props }: ContentSectionHeaderProps) {
    return <div className={cn("flex flex-col items-start gap-1 lg:gap-2", className)} {...props} />;
}

export type ContentSectionTitleProps = Omit<TypographyProps, "as" | "variant">;

export function ContentSectionTitle({
    align = "left",
    tone = "ds-primary",
    className,
    children,
    ...props
}: ContentSectionTitleProps) {
    return (
        <Typography as="h2" variant="title-lg" tone={tone} align={align} className={className} {...props}>
            <span className="lg:hidden">{children}</span>
            <Typography as="span" variant="heading-lg" tone={tone} className="hidden lg:inline">
                {children}
            </Typography>
        </Typography>
    );
}

export type ContentSectionDescriptionProps = Omit<TypographyProps, "as" | "variant">;

export function ContentSectionDescription({
    align = "left",
    tone = "ds-secondary",
    className,
    ...props
}: ContentSectionDescriptionProps) {
    return (
        <Typography
            as="p"
            variant="body-sm-regular"
            tone={tone}
            align={align}
            className={className}
            {...props}
        />
    );
}

export type ContentSectionBodyProps = React.HTMLAttributes<HTMLDivElement>;

export function ContentSectionBody({ className, ...props }: ContentSectionBodyProps) {
    return <div className={className} {...props} />;
}

export type ContentSectionActionLinkProps = React.ComponentProps<typeof Link>;

export function ContentSectionActionLink({
    className,
    children = "전체보기",
    ...props
}: ContentSectionActionLinkProps) {
    return (
        <Link
            className={cn(
                "shrink-0 flex items-center gap-0.5 text-ds-text-tertiary lg:text-ds-primary hover:text-foreground",
                className,
            )}
            {...props}
        >
            <ChevronRight className="h-5 w-5 lg:hidden" strokeWidth={1.5} aria-hidden />
            <Typography as="span" variant="body-sm-bold" tone="ds-accent" className="hidden lg:inline">
                {children}
            </Typography>
        </Link>
    );
}

/** 콘텐츠 섹션 레이아웃 컴파운드: ContentSection.Root/Header/Title/Description/Body/ActionLink */
export const ContentSection = {
    Root: ContentSectionRoot,
    Header: ContentSectionHeader,
    Title: ContentSectionTitle,
    Description: ContentSectionDescription,
    Body: ContentSectionBody,
    ActionLink: ContentSectionActionLink,
} as const;
