"use client";

import * as React from "react";
import { Typography } from "@shared/ui/typography";
import { cn } from "@shared/lib";

/** 스크롤 스파이 네비게이션 — underline 형태 단일 디자인. 세부 스타일은 consumer className으로 오버라이드. */
const LIST_BASE_CLASS =
    "relative flex w-full items-stretch justify-start rounded-none border-b border-ds-border/10 bg-ds-white";

const LIST_STICKY_CLASS =
    "sticky top-0 z-10 before:pointer-events-none before:absolute before:inset-x-0 before:bottom-full before:h-[var(--scroll-spy-sticky-mask-height,0px)] before:bg-inherit before:content-['']";

const TRIGGER_BASE_CLASS =
    "inline-flex h-full items-center justify-center whitespace-nowrap rounded-none border-b-2 border-solid border-transparent bg-transparent px-8 py-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ds-primary focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:border-ds-primary";

interface ScrollSpyContextValue {
    activeSectionId: string | null;
    stickyMaskHeight: number;
    sectionRefs: React.MutableRefObject<Map<string, HTMLElement>>;
    registerSection: (id: string, el: HTMLElement | null) => void;
    registerList: (el: HTMLDivElement | null) => void;
    scrollToSection: (id: string, options?: { behavior?: ScrollBehavior }) => void;
    /** Observer가 섹션 등록 후 실행되도록 하는 카운터 */
    registrationVersion: number;
}

const ScrollSpyContext = React.createContext<ScrollSpyContextValue | null>(null);

function useScrollSpy() {
    const ctx = React.useContext(ScrollSpyContext);
    if (!ctx) throw new Error("ScrollSpyTrigger/ScrollSpySection must be used within ScrollSpy");
    return ctx;
}

export type ScrollSpyProps = {
    /** 초기에 활성으로 표시할 섹션 id (스크롤 전) */
    defaultSectionId?: string;
    /** 뷰포트 상단에서 얼마나 내려온 지점을 기준으로 활성 섹션을 정할지 (0~1, 기본 0.2 = 상단 20%) */
    rootMarginTop?: number;
    /** 실제 스크롤되는 컨테이너가 별도로 있으면 명시적으로 전달 */
    scrollContainerRef?: React.RefObject<HTMLElement | null>;
    /** sticky 상단 영역이 리스트 외부에 있으면 전달 */
    stickyBoundaryRef?: React.RefObject<HTMLElement | null>;
    /** true면 defaultSectionId와 실제 스크롤 위치를 함께 맞춘다 */
    syncInitialScroll?: boolean;
    className?: string;
    children: React.ReactNode;
};

function findNearestScrollContainer(node: HTMLElement | null) {
    if (typeof window === "undefined") return null;

    let current = node?.parentElement ?? null;

    while (current) {
        const style = window.getComputedStyle(current);
        const overflowY = style.overflowY || style.overflow;
        const isScrollable = /(auto|scroll|overlay)/.test(overflowY);

        if (isScrollable) {
            return current;
        }

        current = current.parentElement;
    }

    return null;
}

function scrollContainerToSection(
    scrollContainer: HTMLElement,
    section: HTMLElement,
    stickyOffset: number,
    behavior: ScrollBehavior,
) {
    const containerRect = scrollContainer.getBoundingClientRect();
    const sectionRect = section.getBoundingClientRect();
    const top = scrollContainer.scrollTop + (sectionRect.top - containerRect.top) - stickyOffset;

    scrollContainer.scrollTo({
        top: Math.max(top, 0),
        behavior,
    });
}

function centerTriggerInList(trigger: HTMLElement, behavior: ScrollBehavior) {
    const list = trigger.parentElement;
    if (!list) return;

    const left = trigger.offsetLeft - (list.clientWidth - trigger.clientWidth) / 2;

    list.scrollTo({
        left: Math.max(left, 0),
        behavior,
    });
}

function resolveActiveSectionId(params: {
    ids: string[];
    sections: Map<string, HTMLElement>;
    observerRoot: HTMLElement | null;
    stickyBoundaryHeight: number;
    rootMarginPx: number;
}) {
    const { ids, sections, observerRoot, stickyBoundaryHeight, rootMarginPx } = params;
    const rootRect = observerRoot?.getBoundingClientRect();
    const scrollTop = observerRoot?.scrollTop ?? window.scrollY;
    const clientHeight = observerRoot?.clientHeight ?? window.innerHeight;
    const scrollHeight = observerRoot?.scrollHeight ?? document.documentElement.scrollHeight;
    const maxScrollTop = Math.max(scrollHeight - clientHeight, 0);

    if (maxScrollTop <= 1 || scrollTop <= 1) return ids[0] ?? null;

    const activationOffset = stickyBoundaryHeight + rootMarginPx;
    const sectionTops = ids.flatMap((id) => {
        const section = sections.get(id);
        if (!section) return [];

        const rect = section.getBoundingClientRect();
        const top = scrollTop + rect.top - (rootRect?.top ?? 0);

        return [{ id, top }];
    });

    if (sectionTops.length === 0) return null;

    // 각 섹션이 active로 전환되는 raw 임계점 (첫 섹션은 임계점 없음).
    const thresholds = sectionTops.slice(1).map((s) => s.top - activationOffset);

    // 콘텐츠가 짧아 스크롤로 도달할 수 없는 trailing 임계점들을
    // [직전 도달 가능 임계점 ~ maxScrollTop] 구간에 균등 분배해
    // 모든 섹션이 스크롤만으로도 active가 될 수 있게 한다.
    const firstUnreachable = thresholds.findIndex((t) => t > maxScrollTop);
    if (firstUnreachable !== -1) {
        const unreachableCount = thresholds.length - firstUnreachable;
        const start = firstUnreachable === 0 ? 0 : thresholds[firstUnreachable - 1];
        const span = Math.max(maxScrollTop - start, 0);

        for (let i = 0; i < unreachableCount; i += 1) {
            thresholds[firstUnreachable + i] = start + (span * (i + 1)) / (unreachableCount + 1);
        }
    }

    let activeSectionId = sectionTops[0].id;
    for (let i = 0; i < thresholds.length; i += 1) {
        if (scrollTop + 1 < thresholds[i]) break;
        activeSectionId = sectionTops[i + 1].id;
    }

    return activeSectionId;
}

const ScrollSpy = React.forwardRef<HTMLDivElement, ScrollSpyProps>((props, ref) => {
    const {
        defaultSectionId = null,
        rootMarginTop = 0.2,
        scrollContainerRef,
        stickyBoundaryRef,
        syncInitialScroll = false,
        className,
        children,
    } = props;
    const [activeSectionId, setActiveSectionId] = React.useState<string | null>(
        defaultSectionId ?? null,
    );
    const [registrationVersion, setRegistrationVersion] = React.useState(0);
    const sectionRefs = React.useRef<Map<string, HTMLElement>>(new Map());
    const listRef = React.useRef<HTMLDivElement | null>(null);
    const observerRef = React.useRef<IntersectionObserver | null>(null);
    const initialScrollSyncedRef = React.useRef(false);
    const pendingClickIdRef = React.useRef<string | null>(null);
    const pendingClickTimeoutRef = React.useRef<number | null>(null);
    const [stickyBoundaryHeight, setStickyBoundaryHeight] = React.useState(0);
    const [stickyMaskHeight, setStickyMaskHeight] = React.useState(0);

    const registerSection = React.useCallback((id: string, el: HTMLElement | null) => {
        const map = sectionRefs.current;
        const had = map.has(id);
        if (el) map.set(id, el);
        else map.delete(id);
        const hasNow = map.has(id);
        if (had !== hasNow) setRegistrationVersion((v) => v + 1);
    }, []);

    const registerList = React.useCallback((el: HTMLDivElement | null) => {
        if (listRef.current === el) return;
        listRef.current = el;
        setRegistrationVersion((v) => v + 1);
    }, []);

    React.useEffect(() => {
        setActiveSectionId(defaultSectionId ?? null);
        initialScrollSyncedRef.current = false;
    }, [defaultSectionId]);

    React.useEffect(() => {
        const stickyBoundaryEl = stickyBoundaryRef?.current ?? listRef.current;

        if (!stickyBoundaryEl) {
            setStickyBoundaryHeight(0);
            return;
        }

        const updateHeight = () => {
            setStickyBoundaryHeight(stickyBoundaryEl.offsetHeight);
        };

        updateHeight();

        if (typeof ResizeObserver === "undefined") return;

        const observer = new ResizeObserver(() => updateHeight());
        observer.observe(stickyBoundaryEl);

        return () => observer.disconnect();
    }, [registrationVersion, stickyBoundaryRef]);

    const resolveScrollContainer = React.useCallback(() => {
        if (scrollContainerRef?.current) return scrollContainerRef.current;

        const firstSection = sectionRefs.current.values().next().value ?? null;
        return findNearestScrollContainer(firstSection ?? listRef.current);
    }, [scrollContainerRef]);

    React.useEffect(() => {
        const scrollContainer = resolveScrollContainer();

        if (!scrollContainer || typeof window === "undefined") {
            setStickyMaskHeight(0);
            return;
        }

        const updateMaskHeight = () => {
            const { paddingTop } = window.getComputedStyle(scrollContainer);
            setStickyMaskHeight(Number.parseFloat(paddingTop) || 0);
        };

        updateMaskHeight();

        if (typeof ResizeObserver === "undefined") return;

        const observer = new ResizeObserver(() => updateMaskHeight());
        observer.observe(scrollContainer);

        return () => observer.disconnect();
    }, [registrationVersion, resolveScrollContainer]);

    const scrollToSection = React.useCallback(
        (id: string, options?: { behavior?: ScrollBehavior }) => {
            const el = sectionRefs.current.get(id);
            if (!el || typeof window === "undefined") return;

            const behavior = options?.behavior ?? "smooth";
            const scrollContainer = resolveScrollContainer();
            setActiveSectionId(id);

            // 짧은 콘텐츠에서 클릭한 섹션이 maxScrollTop 안쪽에 들어가지 않을 때,
            // 스크롤 정착 전까지 active를 클릭한 섹션으로 잠가둔다.
            pendingClickIdRef.current = id;
            if (pendingClickTimeoutRef.current !== null) {
                window.clearTimeout(pendingClickTimeoutRef.current);
            }
            pendingClickTimeoutRef.current = window.setTimeout(
                () => {
                    pendingClickIdRef.current = null;
                    pendingClickTimeoutRef.current = null;
                },
                behavior === "smooth" ? 800 : 100,
            );

            if (scrollContainer) {
                scrollContainerToSection(scrollContainer, el, stickyBoundaryHeight, behavior);
                return;
            }

            el.style.scrollMarginTop = `${stickyBoundaryHeight}px`;
            el.scrollIntoView({ behavior, block: "start" });
        },
        [resolveScrollContainer, stickyBoundaryHeight],
    );

    React.useEffect(() => {
        const map = sectionRefs.current;
        if (map.size === 0) return;

        const scrollContainer = resolveScrollContainer();
        const rootMarginPx =
            typeof window !== "undefined"
                ? (scrollContainer?.clientHeight ?? window.innerHeight) * rootMarginTop
                : 0;
        const topMargin = stickyBoundaryHeight + rootMarginPx;
        const observerRoot = scrollContainer ?? null;

        const updateActiveSection = () => {
            if (pendingClickIdRef.current !== null) return;

            const ids = Array.from(map.keys());
            const bestId = resolveActiveSectionId({
                ids,
                sections: map,
                observerRoot,
                stickyBoundaryHeight,
                rootMarginPx,
            });

            if (bestId !== null) {
                setActiveSectionId((prev) => (prev === bestId ? prev : bestId));
            }
        };

        const observer = new IntersectionObserver(updateActiveSection, {
            root: observerRoot,
            rootMargin: `-${topMargin}px 0px -60% 0px`,
            threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1],
        });

        map.forEach((el) => observer.observe(el));
        observerRef.current = observer;
        updateActiveSection();

        const scrollTarget = scrollContainer ?? window;
        scrollTarget.addEventListener("scroll", updateActiveSection, { passive: true });
        window.addEventListener("resize", updateActiveSection);

        return () => {
            scrollTarget.removeEventListener("scroll", updateActiveSection);
            window.removeEventListener("resize", updateActiveSection);
            observer.disconnect();
            observerRef.current = null;
        };
    }, [resolveScrollContainer, rootMarginTop, registrationVersion, stickyBoundaryHeight]);

    React.useEffect(() => {
        if (!syncInitialScroll || !defaultSectionId || initialScrollSyncedRef.current) return;
        if (!sectionRefs.current.has(defaultSectionId)) return;

        initialScrollSyncedRef.current = true;

        const rafId = window.requestAnimationFrame(() => {
            scrollToSection(defaultSectionId, { behavior: "auto" });
        });

        return () => window.cancelAnimationFrame(rafId);
    }, [
        defaultSectionId,
        registrationVersion,
        scrollToSection,
        stickyBoundaryHeight,
        syncInitialScroll,
    ]);

    const value: ScrollSpyContextValue = {
        activeSectionId,
        stickyMaskHeight,
        sectionRefs,
        registerSection,
        registerList,
        scrollToSection,
        registrationVersion,
    };

    return (
        <ScrollSpyContext.Provider value={value}>
            <div ref={ref} className={cn("flex min-w-0 flex-col", className)}>
                {children}
            </div>
        </ScrollSpyContext.Provider>
    );
});
ScrollSpy.displayName = "ScrollSpy";

export type ScrollSpyListProps = React.ComponentPropsWithoutRef<"div"> & {
    sticky?: boolean;
};

const ScrollSpyList = React.forwardRef<HTMLDivElement, ScrollSpyListProps>(
    ({ className, sticky = true, style, ...props }, ref) => {
        const { registerList, stickyMaskHeight } = useScrollSpy();

        const setRef = React.useCallback(
            (el: HTMLDivElement | null) => {
                registerList(el);
                if (typeof ref === "function") ref(el);
                else if (ref) (ref as React.MutableRefObject<HTMLDivElement | null>).current = el;
            },
            [ref, registerList],
        );

        const styleWithStickyMask = sticky
            ? ({
                  "--scroll-spy-sticky-mask-height": `${stickyMaskHeight}px`,
                  ...style,
              } as React.CSSProperties)
            : style;

        return (
            <div
                ref={setRef}
                role="tablist"
                className={cn(LIST_BASE_CLASS, sticky && LIST_STICKY_CLASS, className)}
                style={styleWithStickyMask}
                {...props}
            />
        );
    },
);
ScrollSpyList.displayName = "ScrollSpyList";

export type ScrollSpyTriggerProps = React.ComponentPropsWithoutRef<"button"> & {
    sectionId: string;
};

const ScrollSpyTrigger = React.forwardRef<HTMLButtonElement, ScrollSpyTriggerProps>(
    ({ sectionId, className, children, onClick, ...props }, ref) => {
        const { activeSectionId, scrollToSection } = useScrollSpy();
        const isActive = activeSectionId === sectionId;
        const localRef = React.useRef<HTMLButtonElement | null>(null);

        const setRef = React.useCallback(
            (el: HTMLButtonElement | null) => {
                localRef.current = el;
                if (typeof ref === "function") ref(el);
                else if (ref)
                    (ref as React.MutableRefObject<HTMLButtonElement | null>).current = el;
            },
            [ref],
        );

        const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
            scrollToSection(sectionId);
            onClick?.(e);
        };

        React.useEffect(() => {
            if (!isActive) return;
            const el = localRef.current;
            if (!el) return;

            centerTriggerInList(el, "smooth");
        }, [isActive]);

        return (
            <button
                ref={setRef}
                id={`${sectionId}-trigger`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={sectionId}
                data-state={isActive ? "active" : "inactive"}
                className={cn(TRIGGER_BASE_CLASS, className)}
                onClick={handleClick}
                {...props}
            >
                <Typography
                    as="span"
                    variant="body-sm-bold"
                    tone={isActive ? "ds-accent" : "ds-secondary"}
                >
                    {children}
                </Typography>
            </button>
        );
    },
);
ScrollSpyTrigger.displayName = "ScrollSpyTrigger";

export type ScrollSpySectionProps = React.ComponentPropsWithoutRef<"section"> & {
    sectionId: string;
};

const ScrollSpySection = React.forwardRef<HTMLElement, ScrollSpySectionProps>(
    ({ sectionId, className, children, ...props }, ref) => {
        const { registerSection } = useScrollSpy();
        const localRef = React.useRef<HTMLElement | null>(null);

        const setRef = React.useCallback(
            (el: HTMLElement | null) => {
                localRef.current = el;
                registerSection(sectionId, el);
                if (typeof ref === "function") ref(el);
                else if (ref) (ref as React.MutableRefObject<HTMLElement | null>).current = el;
            },
            [sectionId, registerSection, ref],
        );

        React.useEffect(() => {
            return () => registerSection(sectionId, null);
        }, [sectionId, registerSection]);

        return (
            <section
                ref={setRef}
                id={sectionId}
                role="tabpanel"
                aria-labelledby={`${sectionId}-trigger`}
                className={className}
                {...props}
            >
                {children}
            </section>
        );
    },
);
ScrollSpySection.displayName = "ScrollSpySection";

export { ScrollSpy, ScrollSpyList, ScrollSpyTrigger, ScrollSpySection };
