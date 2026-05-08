import type { Meta, StoryObj } from "@storybook/react";
import { Calendar, Filter } from "lucide-react";
import { SearchStickyHeader } from "@shared/ui-patterns/search-sticky-header";
import { Typography } from "@shared/ui/typography";

const meta: Meta = {
    title: "Patterns/SearchStickyHeader",
    component: SearchStickyHeader.Root,
    tags: ["autodocs"],
};

export default meta;
type Story = StoryObj;

/**
 * 검색 결과 상단 고정 헤더 컴파운드. TopRow(필터/날짜) + BottomRow(칩 스크롤러)의
 * 2단 구조. 실제 페이지에서는 sticky로 작동.
 */
export const Default: Story = {
    render: () => (
        <div className="w-full max-w-[420px]">
            <SearchStickyHeader.Root>
                <SearchStickyHeader.Container>
                    <SearchStickyHeader.TopRow>
                        <SearchStickyHeader.FilterTrigger>
                            <Filter className="h-3.5 w-3.5" aria-hidden />
                            필터
                        </SearchStickyHeader.FilterTrigger>
                        <SearchStickyHeader.DateTrigger>
                            <Calendar className="h-3.5 w-3.5" aria-hidden />
                            04.08 - 04.10
                        </SearchStickyHeader.DateTrigger>
                    </SearchStickyHeader.TopRow>
                    <SearchStickyHeader.BottomRow>
                        <SearchStickyHeader.ChipScroller>
                            <SearchStickyHeader.Chip>가격순</SearchStickyHeader.Chip>
                            <SearchStickyHeader.Divider />
                            <SearchStickyHeader.Chip>5성급</SearchStickyHeader.Chip>
                            <SearchStickyHeader.Chip>조식 포함</SearchStickyHeader.Chip>
                            <SearchStickyHeader.Chip>무료 취소</SearchStickyHeader.Chip>
                        </SearchStickyHeader.ChipScroller>
                    </SearchStickyHeader.BottomRow>
                </SearchStickyHeader.Container>
            </SearchStickyHeader.Root>
            <div className="h-[300px] bg-ds-bg-card p-4">
                <Typography tone="ds-tertiary">↑ sticky 헤더, 아래는 검색 결과 영역.</Typography>
            </div>
        </div>
    ),
};
