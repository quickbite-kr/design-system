import type { Meta, StoryObj } from "@storybook/react";
import { InlineNotice, type InlineNoticeTone } from "./index";

const TONES: ReadonlyArray<{ tone: InlineNoticeTone; label: string }> = [
    { tone: "default", label: "기본 안내 메시지입니다." },
    { tone: "primary", label: "리뷰·결제 등 주요 안내 메시지입니다." },
    { tone: "warning", label: "유의사항을 반드시 확인해 주세요." },
    { tone: "danger", label: "취소·환불이 불가합니다." },
];

const meta: Meta<typeof InlineNotice> = {
    title: "Feedback/InlineNotice",
    component: InlineNotice,
    tags: ["autodocs"],
    args: {
        children: "안내 메시지입니다.",
        tone: "default",
        surface: "card",
    },
    argTypes: {
        tone: {
            control: "select",
            options: ["default", "warning", "danger", "primary"],
        },
        surface: {
            control: "radio",
            options: ["card", "bar", "plain"],
        },
    },
    decorators: [
        (Story) => (
            <div className="w-full max-w-xl">
                <Story />
            </div>
        ),
    ],
};

export default meta;
type Story = StoryObj<typeof InlineNotice>;

/** 기본 사용 형태. Controls 패널에서 `tone`·`surface`를 바꿔가며 동작을 확인할 수 있다. */
export const Default: Story = {};

/** 톤별 비교 — card / bar 표면에서 한눈에 보기 위한 매트릭스. */
export const Variants: Story = {
    render: () => (
        <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
                {TONES.map(({ tone, label }) => (
                    <InlineNotice key={`card-${tone}`} tone={tone} surface="card">
                        {label}
                    </InlineNotice>
                ))}
            </div>
            <div className="flex flex-col gap-2">
                {TONES.map(({ tone, label }) => (
                    <InlineNotice key={`bar-${tone}`} tone={tone} surface="bar">
                        {label}
                    </InlineNotice>
                ))}
            </div>
        </div>
    ),
};
