import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "@shared/ui/button";
import { TermsContentDialog } from "@shared/ui-patterns/terms-content-dialog";
import { Typography } from "@shared/ui/typography";

const meta: Meta<typeof TermsContentDialog> = {
    title: "Patterns/TermsContentDialog",
    component: TermsContentDialog,
    tags: ["autodocs"],
    parameters: { layout: "centered" },
};

export default meta;
type Story = StoryObj<typeof TermsContentDialog>;

const DemoContent = () => (
    <>
        {Array.from({ length: 30 }, (_, i) => (
            <Typography
                key={i}
                as="p"
                variant="body-sm-regular"
                tone="ds-secondary"
                className="mb-3 leading-relaxed"
            >
                제{i + 1}조 (약관) 본 약관은 데모용 텍스트입니다. 사용자가 끝까지 스크롤해야
                하단 동의 버튼이 활성화됩니다.
            </Typography>
        ))}
    </>
);

/**
 * 약관 내용을 끝까지 스크롤해야 동의 버튼이 활성화되는 dialog. trigger와 children에 약관
 * 본문을 넣으면 끝.
 */
export const Default: Story = {
    render: () => (
        <TermsContentDialog title="이용약관" trigger={<Button>약관 보기</Button>}>
            <DemoContent />
        </TermsContentDialog>
    ),
};
