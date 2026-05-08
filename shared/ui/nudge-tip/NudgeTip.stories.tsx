import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "@shared/ui/button";
import { NudgeTip } from "./index";

const meta: Meta<typeof NudgeTip> = {
    title: "Feedback/NudgeTip",
    component: NudgeTip,
    tags: ["autodocs"],
    argTypes: {
        pointerSide: {
            control: "select",
            options: [undefined, "top", "bottom", "left", "right"],
        },
        pointerAlign: {
            control: "select",
            options: ["start", "center", "end"],
        },
    },
    args: {
        children: "현금 400% 보장",
    },
};

export default meta;
type Story = StoryObj<typeof NudgeTip>;

/** 기본. Controls 패널에서 pointerSide·pointerAlign 토글. */
export const Default: Story = {};

/** 버튼 위에 띄우는 실사용 패턴 — bottom pointer + 닫기 버튼. */
export const AnchoredAboveButton: Story = {
    tags: ["!dev"],
    render: () => (
        <div className="relative w-72">
            <NudgeTip
                pointerSide="bottom"
                pointerAlign="center"
                className="absolute bottom-full left-1/2 mb-1 -translate-x-1/2"
                onClose={() => {}}
            >
                현금 400% 보장
            </NudgeTip>
            <Button size="cta-40" className="w-full">
                최저가 99,000원 예약하기
            </Button>
        </div>
    ),
};
