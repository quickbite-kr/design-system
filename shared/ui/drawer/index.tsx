"use client";

import * as React from "react";
import {
    Drawer,
    DrawerPortal,
    DrawerOverlay,
    DrawerTrigger,
    DrawerClose,
    DrawerContent as ShadcnDrawerContent,
    DrawerFooter,
    DrawerTitle as ShadcnDrawerTitle,
    DrawerDescription as ShadcnDrawerDescription,
    DrawerHeader as ShadcnDrawerHeader,
} from "@shared/ui/shadcn/drawer";
import { Typography } from "@shared/ui/typography";
import { cn } from "@shared/lib";

const DrawerContent = React.forwardRef<
    React.ElementRef<typeof ShadcnDrawerContent>,
    React.ComponentPropsWithoutRef<typeof ShadcnDrawerContent>
>(({ className, ...props }, ref) => (
    <ShadcnDrawerContent
        ref={ref}
        className={cn(
            "rounded-t-ds-xl border-ds-border bg-ds-white",
            "[&>div:first-child]:mt-3 [&>div:first-child]:h-1 [&>div:first-child]:w-12 [&>div:first-child]:bg-ds-border",
            className,
        )}
        {...props}
    />
));
DrawerContent.displayName = "DrawerContent";

const DrawerTitle = ({
    className,
    ...props
}: React.ComponentPropsWithoutRef<typeof ShadcnDrawerTitle>) => (
    <Typography
        as={ShadcnDrawerTitle}
        variant="title-lg"
        tone="ds-primary"
        className={cn("text-center", className)}
        {...props}
    />
);
DrawerTitle.displayName = "DrawerTitle";

const DrawerDescription = ({
    className,
    ...props
}: React.ComponentPropsWithoutRef<typeof ShadcnDrawerDescription>) => (
    <Typography
        as={ShadcnDrawerDescription}
        variant="body-sm-regular"
        tone="ds-muted"
        className={className}
        {...props}
    />
);

const DrawerHeader = ({
    className,
    ...props
}: React.ComponentPropsWithoutRef<typeof ShadcnDrawerHeader>) => (
    <div
        className={cn("grid gap-1.5 p-4 text-center border-b border-ds-border", className)}
        {...props}
    />
);

DrawerDescription.displayName = "DrawerDescription";

export {
    Drawer,
    DrawerPortal,
    DrawerOverlay,
    DrawerTrigger,
    DrawerClose,
    DrawerContent,
    DrawerHeader,
    DrawerFooter,
    DrawerTitle,
    DrawerDescription,
};
