"use client";

import { Heart } from "lucide-react";
import { Chip } from "@shared/ui/chip";
import { cn } from "@shared/lib";

export type SearchSortOption = {
    id: string;
    label: string;
};

/** 가격·인기·평점 — 검색 결과 페이지 공통 기본 정렬 칩 */
export const DEFAULT_SEARCH_SORT_OPTIONS: SearchSortOption[] = [
    { id: "price", label: "가격순" },
    { id: "popular", label: "인기순" },
    { id: "rating", label: "평점순" },
];

export type SearchSortBarProps = {
    className?: string;
    /** 정렬 칩 목록 (도메인별로 주입) */
    sortOptions: SearchSortOption[];
    sortBy: string;
    onSortChange: (id: string) => void;
    favoritesOnly: boolean;
    onFavoritesOnlyChange: (next: boolean) => void;
    /** 찜 칩 문구 */
    favoritesChipLabel?: string;
    /** 그룹 접근성 이름 */
    groupAriaLabel?: string;
    favoritesAriaLabelWhenOff?: string;
    favoritesAriaLabelWhenOn?: string;
    showFavoritesChip?: boolean;
};

/**
 * 검색 결과 상단: 찜한 상품 토글 + 정렬 칩. 도메인(차량·숙소 등)은 `sortOptions`로 구성합니다.
 */
export function SearchSortBar({
    className,
    sortOptions,
    sortBy,
    onSortChange,
    favoritesOnly,
    onFavoritesOnlyChange,
    favoritesChipLabel = "찜한 상품 보기",
    groupAriaLabel = "정렬 및 찜한 상품",
    favoritesAriaLabelWhenOff = "찜한 상품만 보기",
    favoritesAriaLabelWhenOn = "찜한 상품만 보기 해제",
    showFavoritesChip = true,
}: SearchSortBarProps) {
    return (
        <div
            className={cn(
                "mx-auto flex w-full max-w-[1280px] flex-wrap items-center justify-start gap-2 sm:gap-2.5",
                className,
            )}
            role="group"
            aria-label={groupAriaLabel}
        >
            {showFavoritesChip ? (
                <>
                    <Chip
                        variant="primary-line"
                        onClick={() => onFavoritesOnlyChange(!favoritesOnly)}
                        leftIcon={<Heart className="h-3.5 w-3.5" aria-hidden />}
                        aria-label={
                            favoritesOnly ? favoritesAriaLabelWhenOn : favoritesAriaLabelWhenOff
                        }
                    >
                        {favoritesChipLabel}
                    </Chip>

                    <span
                        className="hidden h-4 w-px shrink-0 bg-border sm:inline-block"
                        aria-hidden
                    />
                </>
            ) : null}

            <div className="flex flex-wrap items-center gap-1.5" aria-label="정렬 기준">
                {sortOptions.map((option) => (
                    <Chip
                        key={option.id}
                        variant="primary-line"
                        size="sm"
                        selected={sortBy === option.id}
                        onClick={() => onSortChange(option.id)}
                    >
                        {option.label}
                    </Chip>
                ))}
            </div>
        </div>
    );
}
