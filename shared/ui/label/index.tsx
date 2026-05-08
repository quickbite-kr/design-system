"use client";

import * as React from "react";
import { Label as ShadcnLabel } from "@shared/ui/shadcn/label";
import { cn } from "@shared/lib";

export type LabelProps = React.ComponentPropsWithoutRef<typeof ShadcnLabel>;

/**
 * shadcn Label 래퍼.
 * Radix Label 기반 — `htmlFor`로 폼 컨트롤과 연동되며 클릭 시 자동 focus.
 * 굵기·크기는 shadcn 기본값(text-sm / font-medium)을 유지하고, 색만 ds 토큰으로 고정.
 */
export const Label = React.forwardRef<React.ElementRef<typeof ShadcnLabel>, LabelProps>(
    ({ className, ...props }, ref) => (
        <ShadcnLabel ref={ref} className={cn("text-ds-text-secondary", className)} {...props} />
    ),
);
Label.displayName = "Label";
