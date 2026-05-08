"use client";

import * as React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@shared/lib";

type LinkRowProps = React.ComponentPropsWithoutRef<typeof Link>;

const LinkRow = React.forwardRef<React.ComponentRef<typeof Link>, LinkRowProps>(
    ({ className, children, ...props }, ref) => (
        <Link
            ref={ref}
            className={cn("flex w-full items-center justify-between gap-2", className)}
            {...props}
        >
            {children}
        </Link>
    ),
);
LinkRow.displayName = "LinkRow";

type LinkRowStartProps = React.HTMLAttributes<HTMLSpanElement>;

function LinkRowStart({ className, ...props }: LinkRowStartProps) {
    return <span className={cn("flex items-center gap-3", className)} {...props} />;
}
LinkRowStart.displayName = "LinkRowStart";

type LinkRowEndProps = React.HTMLAttributes<HTMLSpanElement>;

function LinkRowEnd({ className, children, ...props }: LinkRowEndProps) {
    return (
        <span className={cn("flex shrink-0 items-center gap-2", className)} {...props}>
            {children}
            <ChevronRight size={20} className="shrink-0 text-ds-text-muted" aria-hidden />
        </span>
    );
}
LinkRowEnd.displayName = "LinkRowEnd";

export { LinkRow, LinkRowStart, LinkRowEnd };
