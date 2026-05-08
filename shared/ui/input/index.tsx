import * as React from "react";
import { X } from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";
import { Input as ShadcnInput } from "@shared/ui/shadcn/input";
import { cn } from "@shared/lib";
import { Typography } from "@shared/ui/typography";

const inputVariants = cva(
    [
        "shadow-none rounded-[4px]",
        "text-ds-text-primary placeholder:text-ds-text-muted",
        "focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-ds-primary",
    ],
    {
        variants: {
            size: {
                sm: "h-8.5 px-3 text-[14px] font-normal text-ds-text-secondary",
                md: "h-10 px-3 text-[16px] md:text-[16px] font-normal text-ds-text-secondary",
                lg: "h-12 px-3 text-[18px] md:text-[18px] font-normal text-ds-text-tertiary",
                /** lg 미만 sm(h-8.5/14px) → lg 이상 md(h-10/16px) 반응형 페어용 */
                "sm-md":
                    "h-8.5 px-3 text-[14px] font-normal text-ds-text-secondary lg:h-10 lg:text-[16px]",
            },
        },
        defaultVariants: {
            size: "md",
        },
    },
);

export type InputSize = NonNullable<VariantProps<typeof inputVariants>["size"]>;

export type InputProps = Omit<React.ComponentPropsWithoutRef<typeof ShadcnInput>, "size"> &
    VariantProps<typeof inputVariants> & {
        clearable?: boolean;
        /** clear 버튼에 추가할 className (동그라미 기본 스타일 위에 병합) */
        clearButtonClassName?: string;
        /** maxLength 사용 시 글자 수 표시 숨김 */
        hideCharCount?: boolean;
    };

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
    (
        {
            className,
            size,
            value,
            defaultValue,
            onChange,
            maxLength,
            clearable = false,
            clearButtonClassName,
            hideCharCount = false,
            disabled,
            type,
            ...props
        },
        ref,
    ) => {
        const isControlled = value !== undefined && value !== null;
        const innerRef = React.useRef<HTMLInputElement>(null);
        const mergedRef = (el: HTMLInputElement | null) => {
            (innerRef as React.MutableRefObject<HTMLInputElement | null>).current = el;
            if (typeof ref === "function") ref(el);
            else if (ref) ref.current = el;
        };

        const [uncontrolledValue, setUncontrolledValue] = React.useState(() =>
            String(defaultValue ?? ""),
        );
        const currentValue = isControlled ? String(value) : uncontrolledValue;
        const length = currentValue.length;
        const showClear = clearable && !disabled && currentValue.length > 0;

        const emitClearChange = () => {
            const syntheticEvent = {
                target: { value: "" },
            } as React.ChangeEvent<HTMLInputElement>;
            onChange?.(syntheticEvent);
        };

        const handleClear = () => {
            if (!isControlled) {
                setUncontrolledValue("");
                if (innerRef.current) innerRef.current.value = "";
            }
            emitClearChange();
        };

        return (
            <div className="w-full">
                <div className="relative">
                    <ShadcnInput
                        ref={mergedRef}
                        value={value}
                        defaultValue={defaultValue}
                        onChange={(e) => {
                            if (!isControlled) setUncontrolledValue(e.target.value);
                            onChange?.(e);
                        }}
                        maxLength={maxLength}
                        disabled={disabled}
                        type={type}
                        className={cn(inputVariants({ size }), clearable && "pr-10", className)}
                        {...props}
                    />
                    {showClear ? (
                        <button
                            type="button"
                            aria-label="입력 지우기"
                            onClick={handleClear}
                            className={cn(
                                "absolute right-3 top-1/2 flex h-6 w-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-ds-bg-button text-ds-text-muted hover:text-ds-text-primary",
                                clearButtonClassName,
                            )}
                        >
                            <X className="h-3.5 w-3.5" />
                        </button>
                    ) : null}
                </div>
                {maxLength != null && !hideCharCount ? (
                    <Typography as="p" variant="label-md" tone="ds-muted" align="right" className="mt-1">
                        {length} / {maxLength}
                    </Typography>
                ) : null}
            </div>
        );
    },
);

Input.displayName = "Input";
