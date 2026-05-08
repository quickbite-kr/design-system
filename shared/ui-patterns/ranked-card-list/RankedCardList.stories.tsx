import type { Meta, StoryObj } from "@storybook/react";
import { RankedCardList, type RankedCardListItem } from "@shared/ui-patterns/ranked-card-list";

const ITEMS: RankedCardListItem[] = [1, 2, 3, 4, 5, 6].map((n) => ({
    id: `item-${n}`,
    rank: n,
    title: `상품 ${n}`,
    subtitle: `₩${(n * 12000).toLocaleString()}부터`,
    imageNode: (
        <img
            src={`https://picsum.photos/200/200?random=${n}`}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover"
        />
    ),
}));

const meta: Meta<typeof RankedCardList> = {
    title: "Patterns/RankedCardList",
    component: RankedCardList,
    tags: ["autodocs"],
    args: {
        items: ITEMS,
    },
    argTypes: {
        items: { control: false },
        showPagination: { control: "boolean" },
    },
    decorators: [
        (Story) => (
            <div className="w-full max-w-[960px] p-2">
                <Story />
            </div>
        ),
    ],
};

export default meta;
type Story = StoryObj<typeof RankedCardList>;

/**
 * 순위 뱃지 + 이미지 + 제목/부제 카드 그리드. 모바일은 가로 스크롤, 데스크톱은 6열 그리드.
 * `imageSrc` 또는 `imageNode` 둘 중 하나로 이미지 지정.
 */
export const Default: Story = {};
