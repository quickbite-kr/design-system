import * as React from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@shared/lib";
import { Typography, type TypographyProps } from "@shared/ui/typography";

export type IconMetaItem = {
    icon: LucideIcon;
    label: string;
    value: React.ReactNode;
};

export type IconMetaListSize = "xs" | "sm";

export type IconMetaListProps = Omit<React.HTMLAttributes<HTMLElement>, "children"> & {
    items: ReadonlyArray<IconMetaItem | false | null | undefined>;
    size?: IconMetaListSize;
};

const TEXT_CLASS: Record<IconMetaListSize, string> = {
    xs: "gap-x-2 gap-y-1",
    sm: "gap-x-3 gap-y-1.5",
};

const ICON_CLASS: Record<IconMetaListSize, string> = {
    xs: "h-3 w-3",
    sm: "h-3.5 w-3.5",
};

const TEXT_VARIANT: Record<IconMetaListSize, TypographyProps["variant"]> = {
    xs: "label-md",
    sm: "label-lg",
};

export function IconMetaList({ items, size = "sm", className, ...props }: IconMetaListProps) {
    const visible = items.filter((it): it is IconMetaItem => Boolean(it));
    if (visible.length === 0) return null;

    return (
        <dl
            className={cn("flex flex-wrap text-ds-text-tertiary", TEXT_CLASS[size], className)}
            {...props}
        >
            {visible.map(({ icon: Icon, label, value }) => (
                <div key={label} className="inline-flex items-center gap-1">
                    <Icon className={ICON_CLASS[size]} aria-hidden />
                    <Typography as="dt" className="sr-only">
                        {label}
                    </Typography>
                    <Typography as="dd" variant={TEXT_VARIANT[size]} tone="ds-tertiary">
                        {value}
                    </Typography>
                </div>
            ))}
        </dl>
    );
}
