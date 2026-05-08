"use client";

import * as React from "react";
import {
    Tabs as ShadcnTabs,
    TabsList as ShadcnTabsList,
    TabsTrigger as ShadcnTabsTrigger,
    TabsContent as ShadcnTabsContent,
} from "@shared/ui/shadcn/tabs";
import { Typography, type TypographyV2Variant } from "@shared/ui/typography";
import { cn } from "@shared/lib";
import { cva } from "class-variance-authority";

type TabsVariant = "default" | "underline";
type TabsSize = "sm" | "md" | "lg";

interface TabsContextValue {
    variant?: TabsVariant;
    size?: TabsSize;
    fullWidth?: boolean;
}
const TabsContext = React.createContext<TabsContextValue>({
    variant: "default",
    size: "md",
    fullWidth: false,
});

const SIZE_TO_TEXT_VARIANT: Record<TabsSize, TypographyV2Variant> = {
    sm: "label-lg",
    md: "body-sm",
    lg: "title-md-soft",
};

export type TabsProps = React.ComponentPropsWithoutRef<typeof ShadcnTabs> & {
    variant?: "default" | "underline";
    size?: "sm" | "md" | "lg";
    /** underline 변형에서 트리거를 균등 분할(flex-1)로 표시. default는 항상 등분이라 영향 없음. */
    fullWidth?: boolean;
};
export type TabsListProps = React.ComponentPropsWithoutRef<typeof ShadcnTabsList>;
export type TabsTriggerProps = React.ComponentPropsWithoutRef<typeof ShadcnTabsTrigger>;
export type TabsContentProps = React.ComponentPropsWithoutRef<typeof ShadcnTabsContent>;

const Tabs = React.forwardRef<React.ElementRef<typeof ShadcnTabs>, TabsProps>(
    ({ variant = "default", size = "md", fullWidth = false, ...props }, ref) => (
        <TabsContext.Provider value={{ variant, size, fullWidth }}>
            <ShadcnTabs ref={ref} {...props} />
        </TabsContext.Provider>
    ),
);
Tabs.displayName = "Tabs";

const tabsListVariants = cva("", {
    variants: {
        variant: {
            default: "inline-flex w-full items-stretch bg-transparent p-0 rounded-none",
            underline: "bg-transparent p-0 rounded-none w-full justify-start h-auto items-stretch",
        },
        size: {
            sm: "h-10",
            md: "h-12",
            lg: "h-16",
        },
    },
    defaultVariants: {
        variant: "default",
        size: "md",
    },
    compoundVariants: [{ variant: "underline", className: "!h-auto" }],
});

const TabsList = React.forwardRef<React.ElementRef<typeof ShadcnTabsList>, TabsListProps>(
    ({ className, ...props }, ref) => {
        const { variant, size } = React.useContext(TabsContext);
        return (
            <ShadcnTabsList
                ref={ref}
                className={cn(tabsListVariants({ variant, size }), className)}
                {...props}
            />
        );
    },
);
TabsList.displayName = "TabsList";

const tabsTriggerVariants = cva(
    "cursor-pointer whitespace-nowrap leading-tight font-semibold data-[state=active]:font-bold",
    {
        variants: {
            variant: {
                default:
                    "h-full min-h-0 rounded-none border border-ds-border bg-ds-white text-ds-text-secondary hover:text-ds-text-primary [&:first-child]:rounded-l-ds-sm [&:last-child]:rounded-r-ds-sm [&:not(:first-child)]:-ml-px data-[state=active]:relative data-[state=active]:z-10 data-[state=active]:bg-ds-primary data-[state=active]:text-ds-white data-[state=active]:border-ds-primary data-[state=active]:shadow-none data-[state=active]:hover:text-ds-white",
                underline:
                    "h-full min-h-0 rounded-none bg-transparent border-b-2 border-solid border-border/40 text-muted-foreground data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-primary data-[state=active]:text-primary",
            },
            size: {
                sm: "px-3 py-1.5 text-xs",
                md: "px-4 py-2 text-sm",
                lg: "px-6 py-3 text-base",
            },
            fullWidth: {
                true: "flex-1",
                false: "",
            },
        },
        defaultVariants: {
            variant: "default",
            size: "md",
            fullWidth: false,
        },
    },
);

const TabsTrigger = React.forwardRef<React.ElementRef<typeof ShadcnTabsTrigger>, TabsTriggerProps>(
    ({ className, children, ...props }, ref) => {
        const { variant, size, fullWidth } = React.useContext(TabsContext);
        const textVariant = SIZE_TO_TEXT_VARIANT[size ?? "md"];
        return (
            <ShadcnTabsTrigger
                ref={ref}
                className={cn(tabsTriggerVariants({ variant, size, fullWidth }), className)}
                {...props}
            >
                {variant === "default" ? (
                    <Typography as="span" variant={textVariant} className="text-inherit">
                        {children}
                    </Typography>
                ) : (
                    children
                )}
            </ShadcnTabsTrigger>
        );
    },
);
TabsTrigger.displayName = "TabsTrigger";

const TabsContent = React.forwardRef<React.ElementRef<typeof ShadcnTabsContent>, TabsContentProps>(
    ({ className, ...props }, ref) => (
        <ShadcnTabsContent ref={ref} className={cn("", className)} {...props} />
    ),
);
TabsContent.displayName = "TabsContent";

export { Tabs, TabsList, TabsTrigger, TabsContent };
