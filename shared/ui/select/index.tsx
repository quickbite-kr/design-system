"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import {
    Select as ShadcnSelect,
    SelectGroup,
    SelectValue,
    SelectTrigger as ShadcnSelectTrigger,
    SelectContent as ShadcnSelectContent,
    SelectLabel as ShadcnSelectLabel,
    SelectItem as ShadcnSelectItem,
    SelectSeparator as ShadcnSelectSeparator,
} from "@shared/ui/shadcn/select";
import { typographyVariants, type TypographyProps } from "@shared/ui/typography";
import { cn } from "@shared/lib";

export { ShadcnSelect as Select, SelectGroup, SelectValue };

const triggerTextStyle: Record<
    "sm" | "md" | "lg",
    { variant: TypographyProps["variant"]; tone: TypographyProps["tone"] }
> = {
    sm: { variant: "body-sm-regular", tone: "ds-tertiary" },
    md: { variant: "body-md-regular", tone: "ds-tertiary" },
    lg: { variant: "title-md-soft", tone: "ds-tertiary" },
};

const selectTriggerVariants = cva(
    [
        "shadow-none rounded-[4px]",
        "focus:border-ds-primary focus-visible:border-ds-primary data-[state=open]:border-ds-primary",
        "focus:ring-0 focus-visible:ring-0 focus-visible:ring-offset-0",
    ],
    {
        variants: {
            size: {
                sm: cn("h-8.5 px-3", typographyVariants(triggerTextStyle.sm)),
                md: cn("h-10 px-3", typographyVariants(triggerTextStyle.md)),
                lg: cn("h-12 px-3", typographyVariants(triggerTextStyle.lg)),
                /** lg 미만 sm → lg 이상 md 반응형 페어용 */
                "sm-md": cn(
                    "h-8.5 px-3 lg:h-10 lg:text-[16px]",
                    typographyVariants(triggerTextStyle.sm),
                ),
            },
        },
        defaultVariants: {
            size: "md",
        },
    },
);

export type SelectSize = NonNullable<VariantProps<typeof selectTriggerVariants>["size"]>;

export type SelectTriggerProps = Omit<
    React.ComponentPropsWithoutRef<typeof ShadcnSelectTrigger>,
    "size"
> &
    VariantProps<typeof selectTriggerVariants>;

const SelectTrigger = React.forwardRef<
    React.ElementRef<typeof ShadcnSelectTrigger>,
    SelectTriggerProps
>(({ className, size, ...props }, ref) => (
    <ShadcnSelectTrigger
        ref={ref}
        className={cn(selectTriggerVariants({ size }), className)}
        {...props}
    />
));
SelectTrigger.displayName = "SelectTrigger";

const SelectContent = React.forwardRef<
    React.ElementRef<typeof ShadcnSelectContent>,
    React.ComponentPropsWithoutRef<typeof ShadcnSelectContent>
>(({ className, ...props }, ref) => (
    <ShadcnSelectContent
        ref={ref}
        className={cn("max-h-60 overflow-y-auto font-medium shadow-none", className)}
        {...props}
    />
));
SelectContent.displayName = "SelectContent";

const SelectLabel = React.forwardRef<
    React.ElementRef<typeof ShadcnSelectLabel>,
    React.ComponentPropsWithoutRef<typeof ShadcnSelectLabel>
>(({ className, ...props }, ref) => (
    <ShadcnSelectLabel ref={ref} className={cn("font-bold", className)} {...props} />
));
SelectLabel.displayName = "SelectLabel";

const SelectItem = React.forwardRef<
    React.ElementRef<typeof ShadcnSelectItem>,
    React.ComponentPropsWithoutRef<typeof ShadcnSelectItem>
>(({ className, ...props }, ref) => (
    <ShadcnSelectItem ref={ref} className={cn("font-medium", className)} {...props} />
));
SelectItem.displayName = "SelectItem";

const SelectSeparator = React.forwardRef<
    React.ElementRef<typeof ShadcnSelectSeparator>,
    React.ComponentPropsWithoutRef<typeof ShadcnSelectSeparator>
>(({ className, ...props }, ref) => (
    <ShadcnSelectSeparator ref={ref} className={cn(className)} {...props} />
));
SelectSeparator.displayName = "SelectSeparator";

export { SelectTrigger, SelectContent, SelectLabel, SelectItem, SelectSeparator };
