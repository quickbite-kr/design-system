import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@shared/lib";
import { Typography } from "@shared/ui/typography";

const chipCva = cva(
    [
        "inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full",
        "border font-medium shadow-none transition-colors",
        "cursor-pointer focus-visible:outline-none focus-visible:ring-0 focus-visible:ring-offset-0",
        "disabled:pointer-events-none disabled:opacity-50",
        "[&_svg]:pointer-events-none [&_svg]:shrink-0",
    ],
    {
        variants: {
            variant: {
                "black-line": "",
                "primary-line": "",
                "black-full": "",
                "primary-full": "",
            },
            selected: {
                true: "",
                false: "",
            },
            size: {
                xs: "h-6 px-2 text-xs",
                sm: "h-7 px-3",
                md: "h-8 px-4",
            },
        },
        compoundVariants: [
            {
                variant: "black-line",
                selected: false,
                className:
                    "border-ds-border bg-transparent text-ds-text-secondary hover:bg-ds-bg-card",
            },
            {
                variant: "black-line",
                selected: true,
                className:
                    "border-ds-text-tertiary bg-ds-bg-button text-ds-text-secondary hover:bg-ds-bg-button",
            },
            {
                variant: "primary-line",
                selected: false,
                className:
                    "border-ds-border bg-transparent text-ds-text-secondary hover:bg-ds-bg-card",
            },
            {
                variant: "primary-line",
                selected: true,
                className:
                    "border-ds-primary bg-ds-bg-primary/80 text-ds-primary hover:bg-ds-primary/10",
            },
            {
                variant: "black-full",
                selected: false,
                className:
                    "border-ds-bg-button bg-ds-bg-button text-ds-text-secondary hover:bg-ds-bg-button/70",
            },
            {
                variant: "black-full",
                selected: true,
                className:
                    "border-ds-text-primary bg-ds-text-primary text-ds-white hover:bg-ds-text-primary/90",
            },
            {
                variant: "primary-full",
                selected: false,
                className:
                    "border-ds-bg-button bg-ds-bg-button text-ds-text-secondary hover:bg-ds-bg-button/70",
            },
            {
                variant: "primary-full",
                selected: true,
                className: "border-ds-primary bg-ds-primary text-ds-white hover:bg-ds-primary/90",
            },
        ],
        defaultVariants: {
            variant: "black-full",
            size: "md",
        },
    },
);

export type ChipSize = NonNullable<VariantProps<typeof chipCva>["size"]>;

export type ChipProps = React.ButtonHTMLAttributes<HTMLButtonElement> &
    VariantProps<typeof chipCva> & {
        asChild?: boolean;
        /**
         * `true`/`false`: 토글·필터 선택 상태 + `aria-pressed` 전달.
         * 생략: 단순 액션 칩(스타일은 기본, `aria-pressed` 없음).
         */
        selected?: boolean;
        leftIcon?: React.ReactNode;
        rightIcon?: React.ReactNode;
    };

function renderChipLabel(children: React.ReactNode) {
    if (typeof children === "string" || typeof children === "number") {
        return (
            <Typography as="span" variant="label-lg" className="text-inherit">
                {children}
            </Typography>
        );
    }

    return children;
}

export const Chip = React.forwardRef<HTMLButtonElement, ChipProps>(
    (
        {
            variant,
            size,
            selected,
            asChild,
            leftIcon,
            rightIcon,
            className,
            children,
            type = "button",
            ...rest
        },
        ref,
    ) => {
        const Comp = asChild ? Slot : "button";
        const ariaPressed = selected === undefined ? undefined : selected;

        return (
            <Comp
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                ref={ref as any}
                type={asChild ? undefined : type}
                aria-pressed={ariaPressed}
                className={cn(chipCva({ variant, selected: selected ?? false, size }), className)}
                {...rest}
            >
                {asChild ? (
                    (() => {
                        const elementChildren = React.Children.toArray(children).filter(
                            React.isValidElement,
                        );
                        const single = elementChildren.length === 1 ? elementChildren[0] : null;
                        const isFragment = single != null && single.type === React.Fragment;
                        const slotChild =
                            single != null && !isFragment ? single : <span>{children}</span>;

                        return slotChild;
                    })()
                ) : (
                    <>
                        {leftIcon ? (
                            <span className="mr-0.5 inline-flex shrink-0">{leftIcon}</span>
                        ) : null}
                        {renderChipLabel(children)}
                        {rightIcon ? (
                            <span className="ml-0.5 inline-flex shrink-0">{rightIcon}</span>
                        ) : null}
                    </>
                )}
            </Comp>
        );
    },
);

Chip.displayName = "Chip";
