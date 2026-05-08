import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Textarea as ShadcnTextarea } from "@shared/ui/shadcn/textarea";
import { cn } from "@shared/lib";
import { Typography } from "@shared/ui/typography";

const textareaVariants = cva(
    [
        "shadow-none rounded-[4px] resize-none",
        "text-ds-text-primary placeholder:text-ds-text-muted",
        "focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-ds-primary",
    ],
    {
        variants: {
            size: {
                md: "min-h-[60px] p-3 text-[16px] md:text-[16px] font-normal text-ds-text-secondary",
                lg: "min-h-[80px] p-3 text-[18px] md:text-[18px] font-normal text-ds-text-tertiary",
            },
        },
        defaultVariants: {
            size: "md",
        },
    },
);

export type TextareaSize = NonNullable<VariantProps<typeof textareaVariants>["size"]>;

export type TextareaProps = Omit<React.ComponentPropsWithoutRef<typeof ShadcnTextarea>, "size"> &
    VariantProps<typeof textareaVariants> & {
        /** maxLength 사용 시 글자 수 표시 숨김 */
        hideCharCount?: boolean;
    };

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
    (
        {
            className,
            size,
            value,
            defaultValue,
            onChange,
            maxLength,
            hideCharCount = false,
            ...props
        },
        ref,
    ) => {
        const [uncontrolledLength, setUncontrolledLength] = React.useState(() =>
            typeof defaultValue === "string" ? defaultValue.length : 0,
        );
        const length =
            value !== undefined && value !== null ? String(value).length : uncontrolledLength;

        return (
            <div className="w-full">
                <ShadcnTextarea
                    ref={ref}
                    value={value}
                    defaultValue={defaultValue}
                    onChange={(e) => {
                        setUncontrolledLength(e.target.value.length);
                        onChange?.(e);
                    }}
                    maxLength={maxLength}
                    className={cn(textareaVariants({ size }), className)}
                    {...props}
                />
                {maxLength != null && !hideCharCount ? (
                    <Typography as="p" variant="label-md" tone="ds-muted" align="right" className="mt-1">
                        {length} / {maxLength}
                    </Typography>
                ) : null}
            </div>
        );
    },
);

Textarea.displayName = "Textarea";
