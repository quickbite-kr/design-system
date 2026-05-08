import type { Meta, StoryObj } from "@storybook/react";
import { SectionWithSrOnlyHeading } from "@shared/ui-patterns/section-with-sr-only-heading";
import { Typography } from "@shared/ui/typography";

const meta: Meta<typeof SectionWithSrOnlyHeading> = {
    title: "Patterns/SectionWithSrOnlyHeading",
    component: SectionWithSrOnlyHeading,
    tags: ["autodocs"],
    args: {
        id: "demo-section",
        title: "추천 상품",
    },
};

export default meta;
type Story = StoryObj<typeof SectionWithSrOnlyHeading>;

/**
 * h2가 sr-only로 숨겨져 있어 시각적으로는 보이지 않지만, 스크린리더는 title을 읽어
 * 섹션 맥락을 전달한다.
 */
export const Default: Story = {
    render: (args) => (
        <SectionWithSrOnlyHeading {...args}>
            <div className="rounded-ds-lg bg-ds-bg-card p-4">
                <Typography tone="ds-secondary">
                    상단에 sr-only h2(&ldquo;{args.title}&rdquo;)가 존재. DOM/SR로는 들리고
                    화면에는 안 보임.
                </Typography>
            </div>
        </SectionWithSrOnlyHeading>
    ),
};
