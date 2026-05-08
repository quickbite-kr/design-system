import type { ReactNode } from "react";

export type SectionWithSrOnlyHeadingProps = {
    /** 섹션과 제목을 연결하는 고유 id (aria-labelledby, h2 id에 사용) */
    id: string;
    /** 스크린 리더에만 노출되는 섹션 제목 */
    title: string;
    className?: string;
    children: ReactNode;
};

/**
 * 접근성용 sr-only 제목을 가진 섹션.
 * 시각적으로는 제목이 보이지 않고, 스크린 리더만 "title"을 읽어 섹션 맥락을 제공합니다.
 */
export function SectionWithSrOnlyHeading({
    id,
    title,
    className,
    children,
}: SectionWithSrOnlyHeadingProps) {
    return (
        <section className={className} aria-labelledby={id}>
            <h2 id={id} className="sr-only">
                {title}
            </h2>
            {children}
        </section>
    );
}
