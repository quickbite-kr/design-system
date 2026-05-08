import type { ReactNode } from "react";
import { BookUser, CircleHelp } from "lucide-react";
import { cn } from "@shared/lib";
import { Button, type ButtonProps } from "@shared/ui/button";

export type IconButtonProps = Omit<
    ButtonProps,
    "aria-label" | "children" | "leftIcon" | "rightIcon"
> & {
    label: string;
    icon: ReactNode;
};

export function IconButton({
    label,
    icon,
    type = "button",
    variant = "plain",
    size = "none",
    className,
    ...props
}: IconButtonProps) {
    return (
        <Button
            type={type}
            variant={variant}
            size={size}
            aria-label={label}
            className={cn("h-9 w-9 shrink-0 p-0", className)}
            {...props}
        >
            {icon}
        </Button>
    );
}

export type HelpIconButtonProps = Omit<IconButtonProps, "label" | "icon"> & {
    label?: string;
};

export function HelpIconButton({ label = "도움말", className, ...props }: HelpIconButtonProps) {
    return (
        <IconButton
            label={label}
            icon={<CircleHelp className="h-5 w-5 text-ds-text-muted" />}
            className={className}
            {...props}
        />
    );
}

export type PersonLoadIconButtonProps = Omit<IconButtonProps, "icon">;

export function PersonLoadIconButton({ className, ...props }: PersonLoadIconButtonProps) {
    return (
        <IconButton
            icon={<BookUser className="h-4 w-4" />}
            className={cn(
                "h-10 w-10 rounded-ds-sm border border-ds-border text-ds-text-muted",
                className,
            )}
            {...props}
        />
    );
}
