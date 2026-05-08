"use client";

import * as React from "react";
import { cva } from "class-variance-authority";
import { cn } from "@shared/lib";
import { Typography, type TypographyProps } from "@shared/ui/typography";

type MediaInfoCardSize = "sm" | "md" | "lg";
type MediaInfoCardLayout = "horizontal" | "vertical";

type MediaInfoCardContextValue = {
    size: MediaInfoCardSize;
    layout: MediaInfoCardLayout;
};

const MediaInfoCardContext = React.createContext<MediaInfoCardContextValue>({
    size: "md",
    layout: "horizontal",
});

const rootVariants = cva("flex min-w-0", {
    variants: {
        layout: {
            horizontal: "flex-row items-center justify-center",
            vertical: "flex-col items-center",
        },
        size: {
            sm: "gap-3",
            md: "gap-4",
            lg: "gap-6",
        },
    },
    defaultVariants: {
        layout: "horizontal",
        size: "md",
    },
});

const mediaVariants = cva("relative shrink-0 overflow-hidden rounded-ds-lg", {
    variants: {
        size: {
            sm: "h-16 w-24",
            md: "h-20 w-32",
            lg: "h-24 w-36",
        },
    },
    defaultVariants: {
        size: "md",
    },
});

const titleVariantBySize: Record<MediaInfoCardSize, TypographyProps["variant"]> = {
    sm: "heading-md-soft",
    md: "heading-md",
    lg: "heading-lg",
};

type MediaInfoCardProps = React.HTMLAttributes<HTMLDivElement> & {
    size?: MediaInfoCardSize;
    layout?: MediaInfoCardLayout;
};

type MediaInfoCardMediaProps = React.HTMLAttributes<HTMLDivElement>;
type MediaInfoCardContentProps = React.HTMLAttributes<HTMLDivElement>;

type MediaInfoCardTitleProps = Omit<TypographyProps, "variant"> & {
    variant?: TypographyProps["variant"];
};

type MediaInfoCardSubtitleProps = Omit<TypographyProps, "variant"> & {
    variant?: TypographyProps["variant"];
};

type MediaInfoCardMetaProps = Omit<TypographyProps, "variant"> & {
    variant?: TypographyProps["variant"];
};

const MediaInfoCardRoot = React.forwardRef<HTMLDivElement, MediaInfoCardProps>(
    ({ size = "md", layout, className, ...props }, ref) => {
        const resolvedLayout = layout ?? "horizontal";

        return (
            <MediaInfoCardContext.Provider value={{ size, layout: resolvedLayout }}>
                <div
                    ref={ref}
                    className={cn(rootVariants({ size, layout: resolvedLayout }), className)}
                    {...props}
                />
            </MediaInfoCardContext.Provider>
        );
    },
);
MediaInfoCardRoot.displayName = "MediaInfoCard";

const MediaInfoCardMedia = React.forwardRef<HTMLDivElement, MediaInfoCardMediaProps>(
    ({ className, ...props }, ref) => {
        const { size } = React.useContext(MediaInfoCardContext);
        return <div ref={ref} className={cn(mediaVariants({ size }), className)} {...props} />;
    },
);
MediaInfoCardMedia.displayName = "MediaInfoCard.Media";

const MediaInfoCardContent = React.forwardRef<HTMLDivElement, MediaInfoCardContentProps>(
    ({ className, ...props }, ref) => (
        <div ref={ref} className={cn("min-w-0", className)} {...props} />
    ),
);
MediaInfoCardContent.displayName = "MediaInfoCard.Content";

function MediaInfoCardTitle({ as = "h2", className, variant, ...props }: MediaInfoCardTitleProps) {
    const { size, layout } = React.useContext(MediaInfoCardContext);

    return (
        <Typography
            as={as}
            variant={variant ?? titleVariantBySize[size]}
            tone="ds-primary"
            align={layout === "vertical" ? "center" : "left"}
            className={className}
            {...props}
        />
    );
}

function MediaInfoCardSubtitle({
    as = "p",
    className,
    variant = "body-md",
    tone = "ds-secondary",
    align,
    ...props
}: MediaInfoCardSubtitleProps) {
    const { layout } = React.useContext(MediaInfoCardContext);
    return (
        <Typography
            as={as}
            variant={variant}
            tone={tone}
            align={align ?? (layout === "vertical" ? "center" : "left")}
            className={className}
            {...props}
        />
    );
}

function MediaInfoCardMeta({
    as = "p",
    className,
    variant = "label-md",
    tone = "ds-tertiary",
    align,
    ...props
}: MediaInfoCardMetaProps) {
    const { layout } = React.useContext(MediaInfoCardContext);
    return (
        <Typography
            as={as}
            variant={variant}
            tone={tone}
            align={align ?? (layout === "vertical" ? "center" : "left")}
            className={className}
            {...props}
        />
    );
}

const MediaInfoCard = Object.assign(MediaInfoCardRoot, {
    Media: MediaInfoCardMedia,
    Content: MediaInfoCardContent,
    Title: MediaInfoCardTitle,
    Subtitle: MediaInfoCardSubtitle,
    Meta: MediaInfoCardMeta,
});

export { MediaInfoCard };
