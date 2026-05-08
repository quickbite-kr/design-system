import * as React from "react";

// Minimal shim replicating next/image's public API for Storybook rendering.
// Ignores loader/priority/placeholder/blurDataURL; maps fill → absolute inset styles.

type NextImageProps = Omit<React.ImgHTMLAttributes<HTMLImageElement>, "loading" | "src"> & {
    src: string | { src: string };
    alt: string;
    width?: number | `${number}`;
    height?: number | `${number}`;
    fill?: boolean;
    sizes?: string;
    quality?: number | `${number}`;
    priority?: boolean;
    placeholder?: "blur" | "empty";
    blurDataURL?: string;
    loader?: unknown;
    unoptimized?: boolean;
    onLoadingComplete?: unknown;
};

const Image = React.forwardRef<HTMLImageElement, NextImageProps>(function NextImageShim(
    props,
    ref,
) {
    const {
        src,
        alt,
        width,
        height,
        fill,
        sizes,
        quality: _quality,
        priority: _priority,
        placeholder: _placeholder,
        blurDataURL: _blurDataURL,
        loader: _loader,
        unoptimized: _unoptimized,
        onLoadingComplete: _onLoadingComplete,
        style,
        ...rest
    } = props;

    const resolvedSrc = typeof src === "string" ? src : src?.src;
    const fillStyle: React.CSSProperties | undefined = fill
        ? { position: "absolute", inset: 0, width: "100%", height: "100%", ...style }
        : style;

    return (
        <img
            ref={ref}
            src={resolvedSrc}
            alt={alt}
            width={fill ? undefined : (width as number | string | undefined)}
            height={fill ? undefined : (height as number | string | undefined)}
            sizes={sizes}
            loading="lazy"
            decoding="async"
            style={fillStyle}
            {...rest}
        />
    );
});

export default Image;
export type { NextImageProps as ImageProps };
