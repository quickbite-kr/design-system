import * as React from "react";
import { Spinner as ShadcnSpinner } from "@shared/ui/shadcn/spinner";
import { cn } from "@shared/lib";

const SIZE_CLASS = {
    sm: "size-4",
    md: "size-6",
    lg: "size-8",
} as const;

const TONE_CLASS = {
    neutral: "text-ds-text-tertiary",
    gray: "text-ds-text-muted",
    primary: "text-ds-primary",
} as const;

export type SpinnerSize = keyof typeof SIZE_CLASS;
export type SpinnerTone = keyof typeof TONE_CLASS;

export type SpinnerProps = React.ComponentProps<"svg"> & {
    size?: SpinnerSize;
    tone?: SpinnerTone;
};

export function Spinner({ className, size = "md", tone = "neutral", ...props }: SpinnerProps) {
    return (
        <ShadcnSpinner className={cn(SIZE_CLASS[size], TONE_CLASS[tone], className)} {...props} />
    );
}
