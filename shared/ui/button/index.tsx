import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@shared/lib";

const buttonCva = cva(
    [
        "inline-flex items-center justify-center gap-2 whitespace-nowrap",
        "cursor-pointer font-bold shadow-none transition-colors",
        "focus-visible:outline-none focus-visible:ring-0 focus-visible:ring-offset-0",
        "disabled:pointer-events-none disabled:opacity-50",
        "[&_svg]:pointer-events-none [&_svg]:shrink-0",
    ],
    {
        variants: {
            /** 크기 — CTA 표준 + 모바일 탭/트리거 + Input sm/md 반응형 페어링용 + 사이즈 미지정 escape hatch */
            size: {
                "cta-40": "h-10 px-4 rounded-ds-sm text-sm font-semibold leading-[1.2]",
                "cta-48": "h-12 px-5 rounded-ds-sm text-base font-bold leading-[1.2]",
                /** Input `sm`(h-8.5)과 `md`(h-10) 반응형 페어용 — lg 미만 sm, lg 이상 md */
                "cta-md":
                    "h-8.5 px-4 rounded-ds-sm text-sm font-semibold leading-[1.2] lg:h-10",
                "tab-32": "h-8 px-2 rounded-ds-sm text-[0.8125rem] font-medium leading-[1.2]",
                unstyled: "h-auto p-0 text-inherit rounded-none",
            },
            /** 형태 — 색의 표현 강도 (solid가 가장 강함) */
            shape: {
                solid: "",
                outline: "border bg-ds-white",
                soft: "border",
                ghost: "bg-transparent",
                plain: "bg-transparent text-current hover:bg-transparent",
            },
            /** 톤 — 적용할 색상 */
            tone: {
                primary: "",
                secondary: "",
                danger: "",
                neutral: "",
            },
        },
        compoundVariants: [
            /* solid × tone */
            {
                shape: "solid",
                tone: "primary",
                class: "bg-ds-primary text-ds-white hover:bg-[color-mix(in_oklch,var(--ds-primary)_90%,black)]",
            },
            {
                shape: "solid",
                tone: "secondary",
                class: "bg-ds-secondary text-ds-white hover:bg-[color-mix(in_oklch,var(--ds-secondary)_90%,black)]",
            },
            {
                shape: "solid",
                tone: "danger",
                class: "bg-ds-error text-ds-white hover:bg-[color-mix(in_oklch,var(--ds-error)_90%,black)]",
            },
            {
                shape: "solid",
                tone: "neutral",
                class: "bg-ds-text-primary text-ds-white hover:bg-[color-mix(in_oklch,var(--ds-text-primary)_90%,white)]",
            },

            /* outline × tone */
            {
                shape: "outline",
                tone: "primary",
                class: "border-ds-primary text-ds-primary hover:bg-ds-bg-primary",
            },
            {
                shape: "outline",
                tone: "secondary",
                class: "border-ds-secondary text-ds-secondary hover:bg-[color-mix(in_oklch,var(--ds-secondary)_12%,white)]",
            },
            {
                shape: "outline",
                tone: "danger",
                class: "border-ds-error text-ds-error hover:bg-[color-mix(in_oklch,var(--ds-error)_12%,white)]",
            },
            {
                shape: "outline",
                tone: "neutral",
                class: "border-ds-border text-ds-text-primary hover:bg-ds-bg-card",
            },

            /* soft × tone — 옅은 채움 + 진한 글씨 */
            {
                shape: "soft",
                tone: "primary",
                class: "border-ds-bg-primary bg-ds-bg-primary text-ds-primary hover:bg-[color-mix(in_oklch,var(--ds-primary)_18%,white)]",
            },
            {
                shape: "soft",
                tone: "secondary",
                class: "border-transparent bg-[color-mix(in_oklch,var(--ds-secondary)_12%,white)] text-ds-secondary hover:bg-[color-mix(in_oklch,var(--ds-secondary)_18%,white)]",
            },
            {
                shape: "soft",
                tone: "danger",
                class: "border-transparent bg-[color-mix(in_oklch,var(--ds-error)_12%,white)] text-ds-error hover:bg-[color-mix(in_oklch,var(--ds-error)_18%,white)]",
            },
            {
                shape: "soft",
                tone: "neutral",
                class: "border-ds-bg-label bg-ds-bg-label text-ds-text-secondary hover:bg-ds-bg-card hover:text-ds-text-primary",
            },

            /* ghost × tone — 평소 투명 + hover 시 옅은 배경 */
            {
                shape: "ghost",
                tone: "primary",
                class: "text-ds-primary hover:bg-ds-bg-primary",
            },
            {
                shape: "ghost",
                tone: "secondary",
                class: "text-ds-secondary hover:bg-[color-mix(in_oklch,var(--ds-secondary)_12%,white)]",
            },
            {
                shape: "ghost",
                tone: "danger",
                class: "text-ds-error hover:bg-[color-mix(in_oklch,var(--ds-error)_12%,white)]",
            },
            {
                shape: "ghost",
                tone: "neutral",
                class: "text-ds-text-primary hover:bg-ds-bg-button",
            },
            /* plain은 tone 무관 (color escape hatch) */
        ],
        defaultVariants: {
            shape: "solid",
            tone: "primary",
            size: "cta-40",
        },
    },
);

export type ButtonShape = NonNullable<VariantProps<typeof buttonCva>["shape"]>;
export type ButtonTone = NonNullable<VariantProps<typeof buttonCva>["tone"]>;
export type ButtonSize = NonNullable<VariantProps<typeof buttonCva>["size"]>;

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> &
    VariantProps<typeof buttonCva> & {
        asChild?: boolean;
        leftIcon?: React.ReactNode;
        rightIcon?: React.ReactNode;
    };

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ shape, tone, size, asChild, leftIcon, rightIcon, className, children, ...rest }, ref) => {
        const Comp = asChild ? Slot : "button";

        return (
            <Comp
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                ref={ref as any}
                className={cn(buttonCva({ shape, tone, size }), className)}
                {...rest}
            >
                {asChild ? (
                    (() => {
                        const elementChildren = React.Children.toArray(children).filter(
                            React.isValidElement,
                        );
                        // Radix Slot은 자식이 "단일 React element"여야 합니다.
                        // JSX 내부 whitespace/textnode가 섞이는 경우를 대비해, element만 1개를 전달합니다.
                        const single = elementChildren.length === 1 ? elementChildren[0] : null;
                        const isFragment = single != null && single.type === React.Fragment;
                        const slotChild =
                            single != null && !isFragment ? single : <span>{children}</span>;

                        return slotChild;
                    })()
                ) : (
                    <>
                        {leftIcon ? <span className="inline-flex shrink-0">{leftIcon}</span> : null}
                        {children}
                        {rightIcon ? (
                            <span className="inline-flex shrink-0">{rightIcon}</span>
                        ) : null}
                    </>
                )}
            </Comp>
        );
    },
);

Button.displayName = "Button";
