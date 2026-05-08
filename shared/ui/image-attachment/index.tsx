"use client";

import * as React from "react";
import { Camera, X } from "lucide-react";
import { Button } from "@shared/ui/button";
import { cn } from "@shared/lib";

const SLOT_SIZE = "h-24 w-24";

export type ImageAttachmentProps = {
    /** 현재 첨부된 파일 목록 (controlled) */
    value: File[];
    /** 파일 목록 변경 시 호출 */
    onChange: (files: File[]) => void;
    /** 최대 첨부 개수 */
    maxCount: number;
    /** input accept (기본: image/*) */
    accept?: string;
    /** 추가 버튼 aria-label */
    addButtonAriaLabel?: string;
    className?: string;
};

/**
 * 이미지 첨부 UI. 추가 버튼 + 썸네일이 가로로 붙고, maxCount까지 제한.
 */
export function ImageAttachment({
    value,
    onChange,
    maxCount,
    accept = "image/*",
    addButtonAriaLabel = "사진 추가",
    className,
}: ImageAttachmentProps) {
    const inputRef = React.useRef<HTMLInputElement>(null);
    const [previews, setPreviews] = React.useState<string[]>([]);

    const revokePreviews = React.useCallback((urls: string[]) => {
        urls.forEach((url) => URL.revokeObjectURL(url));
    }, []);

    React.useEffect(() => {
        const urls = value.map((f) => URL.createObjectURL(f));
        setPreviews((prev) => {
            revokePreviews(prev);
            return urls;
        });
        return () => revokePreviews(urls);
    }, [value, revokePreviews]);

    const handleAdd = () => {
        if (value.length >= maxCount) return;
        inputRef.current?.click();
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const next = e.target.files ? Array.from(e.target.files) : [];
        const merged = [...value, ...next].slice(0, maxCount);
        onChange(merged);
        e.target.value = "";
    };

    const handleRemove = (index: number) => {
        const next = value.filter((_, i) => i !== index);
        onChange(next);
    };

    const canAdd = value.length < maxCount;

    return (
        <div className={cn("flex flex-wrap items-start gap-3", className)}>
            <input
                ref={inputRef}
                type="file"
                accept={accept}
                multiple
                className="sr-only"
                aria-hidden
                onChange={handleInputChange}
            />
            {canAdd && (
                <Button
                    type="button"
                    shape="soft" tone="neutral"
                    size="unstyled"
                    className={cn(
                        "flex shrink-0 items-center justify-center rounded-ds-lg border border-ds-border bg-ds-bg-card [&_svg]:size-auto",
                        SLOT_SIZE,
                    )}
                    aria-label={addButtonAriaLabel}
                    onClick={handleAdd}
                >
                    <Camera className="h-12 w-12 shrink-0 text-ds-text-muted" />
                </Button>
            )}
            {value.map((file, index) => (
                <div
                    key={`${file.name}-${index}`}
                    className={cn(
                        "relative shrink-0 overflow-hidden rounded-ds-lg border border-ds-border",
                        SLOT_SIZE,
                    )}
                >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        src={previews[index]}
                        alt=""
                        className="h-full w-full object-cover"
                        aria-hidden
                    />
                    <Button
                        type="button"
                        shape="plain"
                        size="unstyled"
                        className="absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded-full bg-black/50 text-white hover:bg-black/70"
                        aria-label={`${index + 1}번 사진 제거`}
                        onClick={() => handleRemove(index)}
                    >
                        <X className="h-3 w-3 shrink-0" />
                    </Button>
                </div>
            ))}
        </div>
    );
}
