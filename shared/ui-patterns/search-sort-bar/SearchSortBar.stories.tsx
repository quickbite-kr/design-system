import type { Meta, StoryObj } from "@storybook/react";
import * as React from "react";
import { DEFAULT_SEARCH_SORT_OPTIONS, SearchSortBar } from "@shared/ui-patterns/search-sort-bar";

const meta: Meta<typeof SearchSortBar> = {
    title: "Patterns/SearchSortBar",
    component: SearchSortBar,
    tags: ["autodocs"],
    argTypes: {
        sortOptions: { control: false },
        showFavoritesChip: { control: "boolean" },
    },
    args: {
        sortOptions: DEFAULT_SEARCH_SORT_OPTIONS,
        showFavoritesChip: true,
    },
    decorators: [
        (Story) => (
            <div className="w-full max-w-[420px] p-2">
                <Story />
            </div>
        ),
    ],
};

export default meta;
type Story = StoryObj<typeof SearchSortBar>;

/**
 * 검색 결과 상단 정렬·찜 칩 바. sortOptions는 도메인이 주입한다.
 */
export const Default: Story = {
    render: (args) => {
        const [sortBy, setSortBy] = React.useState("price");
        const [favoritesOnly, setFavoritesOnly] = React.useState(false);
        return (
            <SearchSortBar
                {...args}
                sortBy={sortBy}
                onSortChange={setSortBy}
                favoritesOnly={favoritesOnly}
                onFavoritesOnlyChange={setFavoritesOnly}
            />
        );
    },
};
