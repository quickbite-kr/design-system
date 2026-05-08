import type { Meta, StoryObj } from "@storybook/react";
import { SectionBar } from "./index";

const meta: Meta<typeof SectionBar> = {
    title: "Layout/SectionBar",
    component: SectionBar,
    tags: ["autodocs"],
    argTypes: {
        weight: {
            control: "select",
            options: ["hairline", "section", "block"],
            description: "굵기 — hairline(1px) / section(6px) / block(8px).",
        },
        fullBleed: {
            control: "boolean",
            description: "true면 부모의 좌우 패딩을 무시하고 화면 너비 전체로 확장.",
        },
    },
    args: {
        weight: "section",
        fullBleed: false,
    },
    decorators: [
        (Story) => (
            <div className="w-full max-w-2xl bg-background px-4 py-6">
                <p className="text-sm text-muted-foreground">위 섹션</p>
                <Story />
                <p className="text-sm text-muted-foreground">아래 섹션</p>
            </div>
        ),
    ],
};

export default meta;
type Story = StoryObj<typeof SectionBar>;

/**
 * 기본 사용 형태. Controls 패널에서 `weight`(hairline/section/block)와
 * `fullBleed`를 바꿔가며 동작을 확인할 수 있다.
 */
export const Default: Story = {
    render: (args) => <SectionBar {...args} className="my-3" />,
};
