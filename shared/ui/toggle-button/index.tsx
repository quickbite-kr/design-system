"use client";

import * as React from "react";
import { cva } from "class-variance-authority";

import { cn } from "@shared/lib";

type ToggleButtonSize = "xs" | "sm" | "md" | "lg";
type ToggleButtonTone = "primary" | "dark";

type ToggleButtonGroupContextValue = {
    value: string | undefined;
    onValueChange: (value: string) => void;
    size: ToggleButtonSize;
    tone: ToggleButtonTone;
    disabled?: boolean;
};

const ToggleButtonGroupContext = React.createContext<ToggleButtonGroupContextValue | null>(null);

const groupVariants = cva("inline-flex items-center rounded-full", {
    variants: {
        tone: {
            primary: "bg-ds-primary",
            dark: "bg-ds-text-primary",
        },
        size: {
            xs: "gap-0.5 p-0.5",
            sm: "gap-0.5 p-0.5",
            md: "gap-0.5 p-0.5",
            lg: "gap-1 p-1",
        },
    },
    defaultVariants: {
        tone: "primary",
        size: "md",
    },
});

const buttonBaseClass = [
    "inline-flex items-center justify-center whitespace-nowrap rounded-full",
    "font-semibold transition-colors cursor-pointer",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
    "disabled:pointer-events-none disabled:opacity-60",
].join(" ");

const buttonVariants = cva(buttonBaseClass, {
    variants: {
        tone: {
            primary: "",
            dark: "",
        },
        size: {
            xs: "h-7 min-w-12 px-2.5 text-xs",
            sm: "h-8 min-w-14 px-3 text-xs",
            md: "h-9 min-w-16 px-4 text-sm",
            lg: "h-10 min-w-20 px-5 text-base",
        },
        selected: {
            true: "",
            false: "",
        },
    },
    compoundVariants: [
        {
            tone: "primary",
            selected: true,
            className: "bg-ds-white text-ds-primary",
        },
        {
            tone: "primary",
            selected: false,
            className:
                "bg-transparent text-ds-white hover:bg-[color-mix(in_oklch,var(--ds-primary)_90%,black)]",
        },
        {
            tone: "dark",
            selected: true,
            className: "bg-ds-white text-ds-text-primary",
        },
        {
            tone: "dark",
            selected: false,
            className:
                "bg-transparent text-ds-white hover:bg-[color-mix(in_oklch,var(--ds-text-primary)_90%,white)]",
        },
    ],
    defaultVariants: {
        tone: "primary",
        size: "md",
        selected: false,
    },
});

export type ToggleButtonGroupProps = Omit<
    React.HTMLAttributes<HTMLDivElement>,
    "defaultValue" | "onChange"
> & {
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    size?: ToggleButtonSize;
    tone?: ToggleButtonTone;
    disabled?: boolean;
};

export type ToggleButtonProps = Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "value"> & {
    value: string;
};

export const ToggleButtonGroup = React.forwardRef<HTMLDivElement, ToggleButtonGroupProps>(
    (
        {
            value,
            defaultValue,
            onValueChange,
            size = "md",
            tone = "primary",
            disabled,
            className,
            role,
            ...props
        },
        ref,
    ) => {
        const [uncontrolledValue, setUncontrolledValue] = React.useState(defaultValue);
        const selectedValue = value ?? uncontrolledValue;

        const handleValueChange = React.useCallback(
            (nextValue: string) => {
                if (disabled) return;
                if (value === undefined) {
                    setUncontrolledValue(nextValue);
                }
                onValueChange?.(nextValue);
            },
            [disabled, onValueChange, value],
        );

        return (
            <ToggleButtonGroupContext.Provider
                value={{
                    value: selectedValue,
                    onValueChange: handleValueChange,
                    size,
                    tone,
                    disabled,
                }}
            >
                <div
                    ref={ref}
                    role={role ?? "radiogroup"}
                    className={cn(groupVariants({ tone, size }), className)}
                    {...props}
                />
            </ToggleButtonGroupContext.Provider>
        );
    },
);

ToggleButtonGroup.displayName = "ToggleButtonGroup";

export const ToggleButton = React.forwardRef<HTMLButtonElement, ToggleButtonProps>(
    ({ value, className, onClick, disabled, ...props }, ref) => {
        const context = React.useContext(ToggleButtonGroupContext);

        if (!context) {
            throw new Error("ToggleButton must be used within ToggleButtonGroup.");
        }

        const isSelected = context.value === value;
        const isDisabled = Boolean(context.disabled || disabled);

        return (
            <button
                ref={ref}
                type="button"
                role="radio"
                aria-checked={isSelected}
                disabled={isDisabled}
                data-state={isSelected ? "active" : "inactive"}
                className={cn(
                    buttonVariants({
                        tone: context.tone,
                        size: context.size,
                        selected: isSelected,
                    }),
                    className,
                )}
                onClick={(event) => {
                    if (!isDisabled) {
                        context.onValueChange(value);
                    }
                    onClick?.(event);
                }}
                {...props}
            />
        );
    },
);

ToggleButton.displayName = "ToggleButton";
