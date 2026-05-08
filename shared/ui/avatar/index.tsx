"use client";

import * as React from "react";
import * as AvatarPrimitive from "@radix-ui/react-avatar";

import { cn } from "@shared/lib";
import {
    Avatar as ShadcnAvatar,
    AvatarFallback,
    AvatarImage as ShadcnAvatarImage,
} from "@shared/ui/shadcn/avatar";

const sizeClasses = {
    sm: "h-8 w-8",
    md: "h-10 w-10",
    lg: "h-12 w-12",
} as const;

export type AvatarSize = keyof typeof sizeClasses;

export type AvatarProps = React.ComponentPropsWithoutRef<typeof ShadcnAvatar> & {
    /** sm: 작은 아바타, md: 기본, lg: 큰 아바타 */
    size?: AvatarSize;
};

/**
 * shadcn Avatar 래퍼 (사이즈 커스터마이즈 중심)
 */
export function Avatar({ size = "md", className, ...props }: AvatarProps) {
    return <ShadcnAvatar className={cn(sizeClasses[size], className)} {...props} />;
}
Avatar.displayName = "Avatar";

export type AvatarImageProps = React.ComponentPropsWithoutRef<typeof AvatarPrimitive.Image>;

/**
 * 이미지가 아바타 박스를 비율 왜곡 없이 채우도록 object-cover 기본값을 주입한 래퍼.
 * 컨테이너 비정사각형이 가능한 사이즈로 확장될 경우에도 이미지가 찌그러지지 않는다.
 */
export const AvatarImage = React.forwardRef<
    React.ElementRef<typeof AvatarPrimitive.Image>,
    AvatarImageProps
>(({ className, ...props }, ref) => (
    <ShadcnAvatarImage ref={ref} className={cn("object-cover", className)} {...props} />
));
AvatarImage.displayName = "AvatarImage";

export { AvatarFallback };
