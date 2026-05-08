"use client";

import * as React from "react";
import {
    RadioGroup as ShadcnRadioGroup,
    RadioGroupItem as ShadcnRadioGroupItem,
} from "@shared/ui/shadcn/radio-group";
import { cn } from "@shared/lib";
import { Label, LabelProps } from "@radix-ui/react-label";
import { Typography } from "../typography";

export type RadioGroupProps = React.ComponentPropsWithoutRef<typeof ShadcnRadioGroup>;
export type RadioProps = React.ComponentPropsWithoutRef<typeof ShadcnRadioGroupItem>;

const RadioGroup = React.forwardRef<React.ElementRef<typeof ShadcnRadioGroup>, RadioGroupProps>(
    ({ className, ...props }, ref) => (
        <ShadcnRadioGroup ref={ref} className={cn("grid gap-3", className)} {...props} />
    ),
);
RadioGroup.displayName = "RadioGroup";

/**
 * 미선택: ds-border 외곽선 + 투명 배경
 * 선택: bg-ds-primary 채움 + 가운데 흰 점
 */
const Radio = React.forwardRef<React.ElementRef<typeof ShadcnRadioGroupItem>, RadioProps>(
    ({ className, ...props }, ref) => (
        <ShadcnRadioGroupItem
            ref={ref}
            className={cn(
                "h-5 w-5 shrink-0 rounded-full border border-ds-border bg-transparent shadow-none transition-colors",
                "data-[state=checked]:border-ds-primary data-[state=checked]:bg-ds-primary",
                "[&_svg]:h-2 [&_svg]:w-2 [&_svg]:fill-white [&_svg]:text-white",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ds-primary focus-visible:ring-offset-2",
                className,
            )}
            {...props}
        />
    ),
);

const RadioLabel = React.forwardRef<React.ElementRef<typeof Label>, LabelProps>(
    ({ className, htmlFor, ...props }, ref) => (
        <Typography
            as="label"
            htmlFor={htmlFor}
            ref={ref as React.RefObject<HTMLElement>}
            variant="body-md-regular"
            tone="ds-primary"
            className={cn("font-normal", className)}
            {...props}
        />
    ),
);

Radio.displayName = "Radio";
RadioLabel.displayName = "RadioLabel";

export type RadioWrapperProps = React.HTMLAttributes<HTMLDivElement>;

/** Radio + RadioLabel(아이콘 등 포함)을 한 줄에 정렬하는 레이아웃 wrapper. */
function RadioWrapper({ className, ...props }: RadioWrapperProps) {
    return <div className={cn("flex items-center gap-4", className)} {...props} />;
}
RadioWrapper.displayName = "RadioWrapper";

export { RadioGroup, Radio, RadioLabel, RadioWrapper };
