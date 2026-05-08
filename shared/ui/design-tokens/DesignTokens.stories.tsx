import React from "react";
import type { Meta, StoryObj } from "@storybook/react";

type ColorToken = {
    name: string;
    variable: `--ds-${string}`;
    utility: string;
};

type RadiusToken = {
    name: string;
    variable: `--ds-radius-${string}`;
    utility: string;
};

const COLOR_GROUPS: Array<{ title: string; tokens: ColorToken[] }> = [
    {
        title: "Main Colors",
        tokens: [
            { name: "White", variable: "--ds-white", utility: "bg-ds-white" },
            { name: "Black", variable: "--ds-black", utility: "bg-ds-black" },
            { name: "Primary", variable: "--ds-primary", utility: "bg-ds-primary" },
            { name: "Secondary", variable: "--ds-secondary", utility: "bg-ds-secondary" },
            { name: "Warning", variable: "--ds-warning", utility: "bg-ds-warning" },
            { name: "Notice", variable: "--ds-notice", utility: "bg-ds-notice" },
            { name: "Error", variable: "--ds-error", utility: "bg-ds-error" },
        ],
    },
    {
        title: "Text Colors",
        tokens: [
            { name: "Primary", variable: "--ds-text-primary", utility: "text-ds-text-primary" },
            {
                name: "Secondary",
                variable: "--ds-text-secondary",
                utility: "text-ds-text-secondary",
            },
            { name: "Tertiary", variable: "--ds-text-tertiary", utility: "text-ds-text-tertiary" },
            { name: "Muted", variable: "--ds-text-muted", utility: "text-ds-text-muted" },
            { name: "Disabled", variable: "--ds-text-disabled", utility: "text-ds-text-disabled" },
        ],
    },
    {
        title: "Background Colors",
        tokens: [
            { name: "Card", variable: "--ds-bg-card", utility: "bg-ds-bg-card" },
            { name: "Label", variable: "--ds-bg-label", utility: "bg-ds-bg-label" },
            { name: "Button", variable: "--ds-bg-button", utility: "bg-ds-bg-button" },
            { name: "Primary", variable: "--ds-bg-primary", utility: "bg-ds-bg-primary" },
        ],
    },
    {
        title: "Border Colors",
        tokens: [
            { name: "Border", variable: "--ds-border", utility: "border-ds-border" },
            {
                name: "Section",
                variable: "--ds-border-section",
                utility: "border-ds-border-section",
            },
        ],
    },
];

const RADIUS_TOKENS: RadiusToken[] = [
    { name: "Small", variable: "--ds-radius-sm", utility: "rounded-ds-sm" },
    { name: "Large", variable: "--ds-radius-lg", utility: "rounded-ds-lg" },
    { name: "Extra Large", variable: "--ds-radius-xl", utility: "rounded-ds-xl" },
];

function getCssVariableValue(variable: string) {
    if (typeof window === "undefined") {
        return "";
    }

    return getComputedStyle(document.documentElement).getPropertyValue(variable).trim();
}

function useCssVariableValue(variable: string) {
    const [value, setValue] = React.useState("");

    React.useEffect(() => {
        setValue(getCssVariableValue(variable));
    }, [variable]);

    return value;
}

function TokenValue({ variable }: { variable: string }) {
    const value = useCssVariableValue(variable);

    return <>{value || "not set"}</>;
}

function ColorTokenCard({ token }: { token: ColorToken }) {
    return (
        <article className="grid min-w-0 grid-cols-[56px_minmax(0,1fr)] gap-4 rounded-ds-xl border border-ds-border bg-ds-white p-4">
            <div
                className="h-14 w-14 rounded-ds-lg border border-ds-border-section shadow-sm"
                style={{ backgroundColor: `var(${token.variable})` }}
                aria-hidden="true"
            />
            <div className="min-w-0 space-y-2">
                <div className="flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-1">
                    <strong className="text-sm font-semibold text-ds-text-primary">
                        {token.name}
                    </strong>
                    <code className="text-xs text-ds-text-muted">{token.variable}</code>
                </div>
                <div className="flex flex-wrap gap-2 text-xs">
                    <code className="rounded-ds-sm bg-ds-bg-label px-2 py-1 text-ds-text-secondary">
                        <TokenValue variable={token.variable} />
                    </code>
                    <code className="rounded-ds-sm bg-ds-bg-label px-2 py-1 text-ds-text-secondary">
                        {token.utility}
                    </code>
                </div>
            </div>
        </article>
    );
}

function RadiusTokenCard({ token }: { token: RadiusToken }) {
    return (
        <article className="grid min-w-0 grid-cols-[72px_minmax(0,1fr)] gap-4 rounded-ds-xl border border-ds-border bg-ds-white p-4">
            <div
                className="h-[72px] w-[72px] border-2 border-ds-primary bg-ds-bg-primary"
                style={{ borderRadius: `var(${token.variable})` }}
                aria-hidden="true"
            />
            <div className="min-w-0 space-y-2">
                <div className="flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-1">
                    <strong className="text-sm font-semibold text-ds-text-primary">
                        {token.name}
                    </strong>
                    <code className="text-xs text-ds-text-muted">{token.variable}</code>
                </div>
                <div className="flex flex-wrap gap-2 text-xs">
                    <code className="rounded-ds-sm bg-ds-bg-label px-2 py-1 text-ds-text-secondary">
                        <TokenValue variable={token.variable} />
                    </code>
                    <code className="rounded-ds-sm bg-ds-bg-label px-2 py-1 text-ds-text-secondary">
                        {token.utility}
                    </code>
                </div>
            </div>
        </article>
    );
}

function DesignTokens() {
    return (
        <main className="min-h-screen bg-ds-bg-card px-6 py-8 text-ds-text-primary">
            <div className="mx-auto flex max-w-6xl flex-col gap-8">
                <header className="space-y-2">
                    <p className="text-sm font-medium text-ds-primary">Design System</p>
                    <h1 className="text-2xl font-bold tracking-normal text-ds-text-primary">
                        Design Tokens
                    </h1>
                    <p className="max-w-3xl text-sm leading-6 text-ds-text-muted">
                        apps/web/app/globals.css의 --ds-* 토큰과 Tailwind 유틸리티를 함께
                        확인합니다.
                    </p>
                </header>

                <div className="flex flex-col gap-8">
                    {COLOR_GROUPS.map((group) => (
                        <section key={group.title} className="space-y-3">
                            <h2 className="text-base font-semibold text-ds-text-primary">
                                {group.title}
                            </h2>
                            <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                                {group.tokens.map((token) => (
                                    <ColorTokenCard key={token.variable} token={token} />
                                ))}
                            </div>
                        </section>
                    ))}

                    <section className="space-y-3">
                        <h2 className="text-base font-semibold text-ds-text-primary">
                            Border Radius
                        </h2>
                        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                            {RADIUS_TOKENS.map((token) => (
                                <RadiusTokenCard key={token.variable} token={token} />
                            ))}
                        </div>
                    </section>
                </div>
            </div>
        </main>
    );
}

const meta: Meta<typeof DesignTokens> = {
    title: "Foundations/Design Tokens",
    component: DesignTokens,
    parameters: {
        layout: "fullscreen",
    },
};

export default meta;
type Story = StoryObj<typeof DesignTokens>;

export const Default: Story = {};
