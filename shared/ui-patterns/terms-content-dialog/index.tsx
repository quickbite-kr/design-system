"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Button } from "@shared/ui/button";
import {
    Dialog,
    DialogClose,
    DialogContentFullscreen,
    DialogFullscreenHeader,
    DialogScrollBody,
    DialogTrigger,
} from "@shared/ui/dialog";

export type TermsContentDialogProps = {
    title: string;
    children: ReactNode;
    trigger: ReactNode;
};

export function TermsContentDialog({ title, children, trigger }: TermsContentDialogProps) {
    const [open, setOpen] = useState(false);
    const scrollRef = useRef<HTMLDivElement | null>(null);
    const [isConfirmEnabled, setIsConfirmEnabled] = useState(false);

    const checkScrollEnd = useCallback(() => {
        if (isConfirmEnabled) return;
        const el = scrollRef.current;
        if (!el) return;
        const reachedBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 8;
        if (reachedBottom) setIsConfirmEnabled(true);
    }, [isConfirmEnabled]);

    useEffect(() => {
        if (!open) {
            setIsConfirmEnabled(false);
            return;
        }
        const rafId = requestAnimationFrame(checkScrollEnd);
        const timerId = setTimeout(checkScrollEnd, 80);
        return () => {
            cancelAnimationFrame(rafId);
            clearTimeout(timerId);
        };
    }, [open, checkScrollEnd]);

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>{trigger}</DialogTrigger>
            <DialogContentFullscreen hideCloseButton className="flex flex-col p-0">
                <DialogFullscreenHeader title={title} closeAriaLabel={`${title} 닫기`} />
                <DialogScrollBody ref={scrollRef} onScroll={checkScrollEnd} className="px-4 py-6">
                    {children}
                </DialogScrollBody>
                <div className="shrink-0 border-t border-border bg-transparent px-4 py-4">
                    <DialogClose asChild>
                        <Button
                            type="button"
                            size="cta-48"
                            className="w-full rounded-xl"
                            disabled={!isConfirmEnabled}
                        >
                            네, 확인했습니다.
                        </Button>
                    </DialogClose>
                </div>
            </DialogContentFullscreen>
        </Dialog>
    );
}
