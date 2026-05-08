import * as React from "react";

type NextLinkProps = Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
    href: string | { pathname?: string; query?: Record<string, string | number | undefined> };
    as?: string;
    prefetch?: boolean | null;
    replace?: boolean;
    scroll?: boolean;
    shallow?: boolean;
    passHref?: boolean;
    locale?: string | false;
    legacyBehavior?: boolean;
};

function resolveHref(
    href: NextLinkProps["href"],
): string {
    if (typeof href === "string") return href;
    const pathname = href?.pathname ?? "/";
    const query = href?.query ?? {};
    const params = new URLSearchParams();
    for (const [k, v] of Object.entries(query)) {
        if (v !== undefined) params.set(k, String(v));
    }
    const qs = params.toString();
    return qs ? `${pathname}?${qs}` : pathname;
}

const Link = React.forwardRef<HTMLAnchorElement, NextLinkProps>(function NextLinkShim(
    props,
    ref,
) {
    const {
        href,
        as: _as,
        prefetch: _prefetch,
        replace: _replace,
        scroll: _scroll,
        shallow: _shallow,
        passHref: _passHref,
        locale: _locale,
        legacyBehavior: _legacyBehavior,
        children,
        onClick,
        ...rest
    } = props;

    return (
        <a
            ref={ref}
            href={resolveHref(href)}
            onClick={(e) => {
                // In Storybook, prevent real navigation unless consumer opts in.
                e.preventDefault();
                onClick?.(e);
            }}
            {...rest}
        >
            {children}
        </a>
    );
});

export default Link;
