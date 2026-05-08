"use client";

import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import * as VisuallyHiddenPrimitive from "@radix-ui/react-visually-hidden";
import { X } from "lucide-react";

import {
    Dialog,
    DialogPortal,
    DialogOverlay,
    DialogTrigger,
    DialogClose,
    DialogHeader,
    DialogFooter,
    DialogTitle as ShadcnDialogTitle,
    DialogDescription as ShadcnDialogDescription,
} from "@shared/ui/shadcn/dialog";
import { cn } from "@shared/lib";

/**
 * 우측 상단 X 닫기 버튼.
 * - `tabIndex={-1}` 기본 — 다이얼로그 열림 시 자동 포커스에서 제외 (마우스 클릭·Escape로 동작).
 * - `subtle`: ring·배경 강조 제거 (DialogContentFullscreen — passive 닫기).
 */
const DialogIconClose = ({
    subtle = false,
    className,
    tabIndex = -1,
    ...props
}: React.ComponentProps<typeof DialogPrimitive.Close> & { subtle?: boolean }) => (
    <DialogPrimitive.Close
        aria-label="닫기"
        tabIndex={tabIndex}
        {...props}
        className={cn(
            "absolute right-4 top-4 rounded-sm opacity-70 transition-opacity hover:opacity-100 focus:outline-none disabled:pointer-events-none",
            !subtle &&
                "ring-offset-background focus:ring-2 focus:ring-ring focus:ring-offset-2 data-[state=open]:bg-accent data-[state=open]:text-ds-text-muted",
            className,
        )}
    >
        <X className="h-6 w-6" strokeWidth={1} />
        <span className="sr-only">Close</span>
    </DialogPrimitive.Close>
);

/** 기본 Dialog 콘텐츠 (페이드만, 과한 애니메이션 없음) */
const DialogContent = React.forwardRef<
    React.ElementRef<typeof DialogPrimitive.Content>,
    React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content>
>(({ className, children, ...props }, ref) => (
    <DialogPortal>
        <DialogOverlay />
        <DialogPrimitive.Content
            ref={ref}
            className={cn(
                "fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-150 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 sm:rounded-sm",
                className,
            )}
            {...props}
        >
            {children}
            <DialogIconClose />
        </DialogPrimitive.Content>
    </DialogPortal>
));
DialogContent.displayName = "DialogContent";

/** 스크롤 가능한 본문 영역 (sticky header/footer와 함께 사용) */
const DialogScrollBody = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
    ({ className, ...props }, ref) => (
        <div
            ref={ref}
            className={cn(
                "relative flex-1 min-h-0 overflow-y-auto overflow-x-hidden [scrollbar-gutter:stable]",
                className,
            )}
            {...props}
        />
    ),
);
DialogScrollBody.displayName = "DialogScrollBody";

/**
 * sticky header + scrollable body + sticky footer 레이아웃.
 * `header`/`footer` 슬롯에 컨텐츠를 넣으면 자동으로 sticky로 붙고 가운데가 스크롤됩니다.
 * 직접 조합하고 싶을 땐 `DialogContent` + `DialogScrollBody`를 수동 합성해도 됩니다.
 *
 * NOTE: 열렸을 때 특정 버튼에 포커스 주려면 표준 Radix `onOpenAutoFocus`를 직접 넘기세요.
 *       (e.preventDefault() 후 ref.current?.focus() 패턴)
 */
type DialogContentScrollProps = React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content> & {
    header?: React.ReactNode;
    footer?: React.ReactNode;
};

const DialogContentScroll = React.forwardRef<
    React.ElementRef<typeof DialogPrimitive.Content>,
    DialogContentScrollProps
>(({ className, header, footer, children, ...props }, ref) => (
    <DialogPortal>
        <DialogOverlay />
        <DialogPrimitive.Content
            ref={ref}
            className={cn(
                "fixed left-[50%] top-[50%] z-50 flex w-full max-w-lg translate-x-[-50%] translate-y-[-50%] flex-col overflow-hidden border bg-background shadow-lg duration-150 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 sm:max-h-[90vh] rounded-sm",
                className,
            )}
            {...props}
        >
            {header ? (
                <div className="relative shrink-0 border-b px-6 pt-5 pb-3 pr-12">
                    {header}
                    <DialogIconClose />
                </div>
            ) : (
                <DialogIconClose />
            )}
            <DialogScrollBody className="px-6 py-4">{children}</DialogScrollBody>
            {footer ? <div className="shrink-0 border-t px-6 py-4">{footer}</div> : null}
        </DialogPrimitive.Content>
    </DialogPortal>
));
DialogContentScroll.displayName = "DialogContentScroll";

/** 전체 화면 Dialog 콘텐츠 (모바일 시트 등) */
type DialogContentFullscreenProps = React.ComponentPropsWithoutRef<
    typeof DialogPrimitive.Content
> & {
    /** true면 기본 닫기(X) 버튼 숨김 (헤더에서 직접 닫기 제공 시 사용) */
    hideCloseButton?: boolean;
};

const DialogContentFullscreen = React.forwardRef<
    React.ElementRef<typeof DialogPrimitive.Content>,
    DialogContentFullscreenProps
>(({ className, children, hideCloseButton = false, ...props }, ref) => (
    <DialogPortal>
        <DialogOverlay className="bg-black/60" />
        <DialogPrimitive.Content
            ref={ref}
            className={cn(
                "fixed z-50 flex flex-col bg-background shadow-lg duration-150",
                "inset-0 border-0",
                "md:inset-auto md:left-1/2 md:top-1/2 md:max-h-[90vh] md:w-full md:max-w-lg md:-translate-x-1/2 md:-translate-y-1/2 md:rounded-sm md:border",
                "data-[state=open]:animate-in data-[state=closed]:animate-out",
                "data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
                className,
            )}
            {...props}
        >
            {children}
            {!hideCloseButton && <DialogIconClose subtle />}
        </DialogPrimitive.Content>
    </DialogPortal>
));
DialogContentFullscreen.displayName = "DialogContentFullscreen";

type DialogFullscreenHeaderProps = {
    title: React.ReactNode;
    closeAriaLabel?: string;
    rightSlot?: React.ReactNode;
    leftSlot?: React.ReactNode;
    className?: string;
    titleClassName?: string;
};

const DialogFullscreenHeader = React.forwardRef<HTMLElement, DialogFullscreenHeaderProps>(
    ({ title, closeAriaLabel = "닫기", rightSlot, leftSlot, className, titleClassName }, ref) => (
        <header
            ref={ref}
            className={cn(
                "sticky top-0 z-40 flex h-12 shrink-0 items-center justify-between border-b border-border/60 bg-background px-4 md:rounded-t-sm",
                className,
            )}
        >
            {leftSlot ?? (
                <DialogPrimitive.Close
                    className="-ml-1 flex h-9 w-9 items-center justify-center focus:outline-none focus-visible:ring-0"
                    aria-label={closeAriaLabel}
                >
                    <X className="h-6 w-6" strokeWidth={1} />
                </DialogPrimitive.Close>
            )}

            <DialogTitle className={cn("text-base font-bold text-ds-text-primary", titleClassName)}>
                {title}
            </DialogTitle>

            <div className="flex h-9 w-9 items-center justify-center">
                {rightSlot ?? <span className="invisible h-5 w-5" aria-hidden />}
            </div>
        </header>
    ),
);
DialogFullscreenHeader.displayName = "DialogFullscreenHeader";

const DialogTitle = React.forwardRef<
    React.ElementRef<typeof ShadcnDialogTitle>,
    React.ComponentPropsWithoutRef<typeof ShadcnDialogTitle>
>(({ className, ...props }, ref) => (
    <ShadcnDialogTitle
        ref={ref}
        className={cn("font-bold text-ds-text-primary", className)}
        {...props}
    />
));
DialogTitle.displayName = "DialogTitle";

const DialogDescription = React.forwardRef<
    React.ElementRef<typeof ShadcnDialogDescription>,
    React.ComponentPropsWithoutRef<typeof ShadcnDialogDescription>
>(({ className, ...props }, ref) => (
    <ShadcnDialogDescription
        ref={ref}
        className={cn("font-medium text-ds-text-secondary", className)}
        {...props}
    />
));
DialogDescription.displayName = "DialogDescription";

const VisuallyHidden = VisuallyHiddenPrimitive.Root;

export {
    Dialog,
    DialogPortal,
    DialogOverlay,
    DialogTrigger,
    DialogClose,
    DialogContent,
    DialogContentScroll,
    DialogContentFullscreen,
    DialogFullscreenHeader,
    DialogHeader,
    DialogFooter,
    DialogTitle,
    DialogDescription,
    DialogScrollBody,
    VisuallyHidden,
};
