"use client";

import * as React from "react";
import { Switch as ShadcnSwitch } from "@shared/ui/shadcn/switch";
import { cn } from "@shared/lib";

export type SwitchProps = React.ComponentPropsWithoutRef<typeof ShadcnSwitch>;

export const Switch = React.forwardRef<React.ElementRef<typeof ShadcnSwitch>, SwitchProps>(
    ({ className, ...props }, ref) => (
        <ShadcnSwitch
            ref={ref}
            className={cn("focus-visible:ring-offset-2", className)}
            {...props}
        />
    ),
);

Switch.displayName = "Switch";
