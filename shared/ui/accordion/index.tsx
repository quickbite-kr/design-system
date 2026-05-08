"use client";

import * as React from "react";
import * as AccordionPrimitive from "@radix-ui/react-accordion";

import { cn } from "@shared/lib";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger as ShadcnAccordionTrigger,
} from "@shared/ui/shadcn/accordion";

export type AccordionTriggerProps = React.ComponentPropsWithoutRef<
    typeof AccordionPrimitive.Trigger
>;

/**
 * cars-faq 등 본 프로덕트 사용 패턴에 맞춰 기본 패딩과 hover 처리를 정합한 래퍼.
 * 트리거 내부 타이포(Q 라벨, 질문 등)는 consumer가 Text로 직접 컴포지션한다.
 */
const AccordionTrigger = React.forwardRef<
    React.ElementRef<typeof AccordionPrimitive.Trigger>,
    AccordionTriggerProps
>(({ className, ...props }, ref) => (
    <ShadcnAccordionTrigger
        ref={ref}
        className={cn("py-3 hover:no-underline", className)}
        {...props}
    />
));
AccordionTrigger.displayName = "AccordionTrigger";

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };
