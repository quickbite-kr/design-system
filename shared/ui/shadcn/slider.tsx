"use client";

import * as React from "react";
import * as SliderPrimitive from "@radix-ui/react-slider";

import { cn } from "@shared/lib";

type SliderRenderThumbArgs = {
    index: number;
    value: number;
    thumb: React.ReactElement;
};

type SliderProps = React.ComponentPropsWithoutRef<typeof SliderPrimitive.Root> & {
    renderThumb?: (args: SliderRenderThumbArgs) => React.ReactNode;
};

const Slider = React.forwardRef<React.ElementRef<typeof SliderPrimitive.Root>, SliderProps>(
    ({ className, value, defaultValue, onValueChange, renderThumb, ...props }, ref) => {
        const [uncontrolledValue, setUncontrolledValue] = React.useState<number[]>(
            () => value ?? defaultValue ?? [0],
        );

        const thumbValues = value ?? uncontrolledValue;

        const handleValueChange = React.useCallback(
            (nextValue: number[]) => {
                if (value === undefined) setUncontrolledValue(nextValue);
                onValueChange?.(nextValue);
            },
            [onValueChange, value],
        );

        return (
            <SliderPrimitive.Root
                ref={ref}
                className={cn(
                    "relative flex w-full touch-none select-none items-center",
                    className,
                )}
                value={value}
                defaultValue={defaultValue}
                onValueChange={handleValueChange}
                {...props}
            >
                <SliderPrimitive.Track className="relative h-1.5 w-full grow overflow-hidden rounded-full bg-primary/20">
                    <SliderPrimitive.Range className="absolute h-full bg-primary" />
                </SliderPrimitive.Track>
                {thumbValues.map((thumbValue, index) => (
                    <React.Fragment key={index}>
                        {renderThumb?.({
                            index,
                            value: thumbValue,
                            thumb: (
                                <SliderPrimitive.Thumb className="block h-4 w-4 rounded-full border border-primary/50 bg-background shadow transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50" />
                            ),
                        }) ?? (
                            <SliderPrimitive.Thumb className="block h-4 w-4 rounded-full border border-primary/50 bg-background shadow transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50" />
                        )}
                    </React.Fragment>
                ))}
            </SliderPrimitive.Root>
        );
    },
);
Slider.displayName = SliderPrimitive.Root.displayName;

export { Slider };
