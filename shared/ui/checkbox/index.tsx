"use client";

import * as React from "react";
import { Checkbox as ShadcnCheckbox } from "@shared/ui/shadcn/checkbox";
import { cn } from "@shared/lib";

export type CheckboxSize = "sm" | "md";
export type CheckboxTone = "dark" | "primary";

export type CheckboxProps = React.ComponentPropsWithoutRef<typeof ShadcnCheckbox> & {
    size?: CheckboxSize;
    tone?: CheckboxTone;
};

const sizeStyles: Record<CheckboxSize, string> = {
    sm: "h-4 w-4 rounded-[4px] [&_svg]:h-2.5 [&_svg]:w-2.5",
    md: "h-5 w-5 rounded-[4px] [&_svg]:h-3 [&_svg]:w-3",
};

const toneStyles: Record<CheckboxTone, string> = {
    dark: "border-ds-text-secondary data-[state=checked]:bg-ds-text-secondary data-[state=checked]:text-ds-white",
    primary:
        "border-ds-primary data-[state=checked]:bg-ds-primary data-[state=checked]:text-ds-white",
};

/**
 * shadcn Checkbox 래퍼.
 * 네모 형태, tone으로 색상 전환 (dark / primary).
 */
export const Checkbox = React.forwardRef<React.ElementRef<typeof ShadcnCheckbox>, CheckboxProps>(
    ({ className, size = "md", tone = "dark", ...props }, ref) => (
        <ShadcnCheckbox
            ref={ref}
            className={cn(
                sizeStyles[size],
                toneStyles[tone],
                "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                className,
            )}
            {...props}
        />
    ),
);
Checkbox.displayName = "Checkbox";
