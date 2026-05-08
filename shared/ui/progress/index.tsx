import * as React from "react";

import { cn } from "@shared/lib";

export type ProgressTone = "primary" | "warning" | "success";

export type ProgressProps = Omit<React.ProgressHTMLAttributes<HTMLProgressElement>, "children"> & {
    tone?: ProgressTone;
};

const toneClassName: Record<ProgressTone, string> = {
    primary: "[&::-moz-progress-bar]:bg-ds-primary [&::-webkit-progress-value]:bg-ds-primary",
    warning: "[&::-moz-progress-bar]:bg-ds-warning [&::-webkit-progress-value]:bg-ds-warning",
    success: "[&::-moz-progress-bar]:bg-green-500 [&::-webkit-progress-value]:bg-green-500",
};

export const Progress = React.forwardRef<HTMLProgressElement, ProgressProps>(
    ({ tone = "primary", max = 100, className, ...props }, ref) => {
        return (
            <progress
                ref={ref}
                max={max}
                className={cn(
                    "block h-2 w-full overflow-hidden rounded-full border-0 bg-ds-bg-button text-ds-primary",
                    "appearance-none [&::-moz-progress-bar]:rounded-full [&::-webkit-progress-bar]:rounded-full",
                    "[&::-webkit-progress-bar]:bg-ds-bg-button [&::-webkit-progress-value]:rounded-full [&::-webkit-progress-value]:transition-all",
                    toneClassName[tone],
                    className,
                )}
                {...props}
            />
        );
    },
);

Progress.displayName = "Progress";
