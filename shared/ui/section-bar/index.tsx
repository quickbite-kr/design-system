import { cn } from "@shared/lib";

const WEIGHT_CLASS = {
    hairline: "h-px",
    section: "h-1.5",
    block: "h-2",
} as const;

export type SectionBarProps = {
    weight?: keyof typeof WEIGHT_CLASS;
    /** 부모의 좌우 패딩을 무시하고 화면 너비 전체로 확장 */
    fullBleed?: boolean;
    className?: string;
};

/** 섹션 사이를 시각적으로 분리하는 가로 띠. 데스크톱 노출 여부는 호출부에서 breakpoint 클래스로 제어한다. */
export function SectionBar({ weight = "section", fullBleed = false, className }: SectionBarProps) {
    return (
        <div
            role="presentation"
            aria-hidden
            className={cn(
                "bg-ds-border-section",
                WEIGHT_CLASS[weight],
                fullBleed
                    ? "relative left-1/2 right-1/2 w-screen -translate-x-1/2"
                    : "w-full",
                className,
            )}
        />
    );
}
