"use client";

import { Minus, Plus } from "lucide-react";

import { cn } from "@shared/lib";
import { Button } from "@shared/ui/button";
import { Typography, type TypographyProps } from "@shared/ui/typography";

export type QuantityPickerSize = "sm" | "md" | "lg";

const stepButtonSizeClass: Record<QuantityPickerSize, string> = {
    sm: "h-7 w-7",
    md: "h-8 w-8",
    lg: "h-10 w-10",
};

const iconSize: Record<QuantityPickerSize, number> = {
    sm: 14,
    md: 16,
    lg: 20,
};

const quantityTextVariant: Record<QuantityPickerSize, NonNullable<TypographyProps["variant"]>> = {
    sm: "body-sm-bold",
    md: "body-sm-bold",
    lg: "body-md-bold",
};

const quantityTextMinWidth: Record<QuantityPickerSize, string> = {
    sm: "min-w-7",
    md: "min-w-8",
    lg: "min-w-10",
};

export type QuantityPickerProps = {
    quantity: number;
    onChange: (quantity: number) => void;
    min?: number;
    max?: number;
    /** sm: 컴팩트, md: 기본, lg: 터치 친화 */
    size?: QuantityPickerSize;
    className?: string;
};

export function QuantityPicker({
    quantity,
    onChange,
    min = 0,
    max = 99,
    size = "md",
    className,
}: QuantityPickerProps) {
    const stepButtonClass = cn(
        "flex items-center justify-center rounded-ds-sm transition-colors disabled:opacity-50 text-ds-text-primary",
        stepButtonSizeClass[size],
    );

    return (
        <div
            className={cn(
                "flex items-center rounded-ds-sm border border-ds-border p-0.5",
                className,
            )}
        >
            <Button
                type="button"
                shape="plain"
                size="unstyled"
                className={stepButtonClass}
                onClick={() => onChange(quantity - 1)}
                disabled={quantity <= min}
                aria-label="수량 감소"
            >
                <Minus size={iconSize[size]} />
            </Button>
            <Typography
                as="span"
                variant={quantityTextVariant[size]}
                align="center"
                className={quantityTextMinWidth[size]}
            >
                {quantity}
            </Typography>
            <Button
                type="button"
                shape="plain"
                size="unstyled"
                className={stepButtonClass}
                onClick={() => onChange(quantity + 1)}
                disabled={quantity >= max}
                aria-label="수량 증가"
            >
                <Plus size={iconSize[size]} />
            </Button>
        </div>
    );
}
