"use client";

import * as React from "react";
import { Typography, type TypographyV2Variant } from "@shared/ui/typography";
import { cn } from "@shared/lib";

export type ButtonGroupSize = "sm" | "md";

const SIZE_CLASSES: Record<ButtonGroupSize, string> = {
    sm: "h-8 px-3",
    md: "h-10 px-4",
};

const SIZE_TO_TEXT_VARIANT: Record<ButtonGroupSize, TypographyV2Variant> = {
    sm: "label-lg",
    md: "body-sm",
};

export interface ButtonGroupProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
    /** 토글 사이즈 */
    size?: ButtonGroupSize;
    /** 선택된 자식의 value */
    value: string;
    /** 선택 값이 변경될 때 호출 */
    onValueChange?: (value: string) => void;
}

type ToggleChildProps = {
    value?: string;
    onClick?: React.MouseEventHandler<HTMLButtonElement>;
    className?: string;
    shape?: string;
    tone?: string;
    size?: string;
    children?: React.ReactNode;
};

export const ButtonGroup = React.forwardRef<HTMLDivElement, ButtonGroupProps>(
    ({ size = "md", value, onValueChange, className, children, ...props }, ref) => {
        const textVariant = SIZE_TO_TEXT_VARIANT[size];
        return (
            <div
                ref={ref}
                role="tablist"
                className={cn("inline-flex w-full items-stretch", className)}
                {...props}
            >
                {React.Children.map(children, (child) => {
                    if (!React.isValidElement<ToggleChildProps>(child)) return child;

                    const childValue = child.props.value;
                    const isSelected = childValue !== undefined && childValue === value;

                    return React.cloneElement(child, {
                        shape: isSelected ? "solid" : "plain",
                        tone: isSelected ? "primary" : "neutral",
                        size: "unstyled",
                        role: "tab",
                        "aria-selected": isSelected,
                        className: cn(
                            "flex-1 border transition-colors",
                            SIZE_CLASSES[size],
                            "[&:first-child]:rounded-l-ds-sm [&:last-child]:rounded-r-ds-sm [&:not(:first-child)]:-ml-px",
                            isSelected
                                ? "relative z-10 border-ds-primary"
                                : "bg-ds-white border-ds-border text-ds-text-secondary hover:text-ds-text-primary",
                            child.props.className,
                        ),
                        onClick: (e: React.MouseEvent<HTMLButtonElement>) => {
                            if (childValue !== undefined) onValueChange?.(childValue);
                            child.props.onClick?.(e);
                        },
                        children: (
                            <Typography as="span" variant={textVariant} className="text-inherit">
                                {child.props.children}
                            </Typography>
                        ),
                    } as ToggleChildProps & { role: string; "aria-selected": boolean });
                })}
            </div>
        );
    },
);
ButtonGroup.displayName = "ButtonGroup";
