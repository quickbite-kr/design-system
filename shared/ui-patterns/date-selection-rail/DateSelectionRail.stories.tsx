import type { Meta, StoryObj } from "@storybook/react";
import { DateSelectionRail } from "@shared/ui-patterns/date-selection-rail";

const meta: Meta<typeof DateSelectionRail> = {
    title: "Patterns/DateSelectionRail",
    component: DateSelectionRail,
    tags: ["autodocs"],
    argTypes: {
        itemCount: {
            control: { type: "number", min: 3, max: 14, step: 1 },
            description: "한 번에 표시할 날짜 항목 수.",
        },
    },
    args: {
        itemCount: 7,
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
type Story = StoryObj<typeof DateSelectionRail>;

/**
 * 가로 스크롤 날짜 선택 레일. 기본은 오늘부터 itemCount일을 보여주고, 사용자가
 * 날짜를 클릭하면 가운데로 자동 스크롤한다.
 */
export const Default: Story = {};
