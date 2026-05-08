import type { Meta, StoryObj } from "@storybook/react";
import {
    Typography,
    TYPOGRAPHY_DS_TONES,
    TYPOGRAPHY_V2_VARIANTS,
} from "@shared/ui/typography";

const meta: Meta<typeof Typography> = {
    title: "Data Display/Typography",
    component: Typography,
    tags: ["autodocs"],
    argTypes: {
        variant: {
            control: "select",
            options: [...TYPOGRAPHY_V2_VARIANTS],
            description: "텍스트 크기와 굵기 프리셋.",
        },
        align: {
            control: "select",
            options: ["left", "center", "right"],
            description: "텍스트 정렬.",
        },
        tone: {
            control: "select",
            options: [...TYPOGRAPHY_DS_TONES],
            description: "디자인 시스템 텍스트 색상.",
        },
        truncate: {
            control: "boolean",
            description: "한 줄 말줄임 처리 여부.",
        },
        as: {
            control: "select",
            options: ["p", "span", "div", "h1", "h2", "label"],
            description: "렌더링할 HTML 태그.",
        },
        children: { control: "text" },
    },
    args: {
        variant: "body-md",
        align: "left",
        tone: "ds-primary",
        truncate: false,
        as: "p",
        children: "Dolharupang UI Typography",
    },
};

export default meta;
type Story = StoryObj<typeof Typography>;

/**
 * 기본 사용 형태. Controls 패널에서 variant·tone·align·truncate 등을 바꿔가며
 * 동작을 확인할 수 있다.
 */
export const Default: Story = {};

/** typography variant 전체 비교. 사이드바에는 노출하지 않고 Docs에서만 보여준다. */
export const TypographyScale: Story = {
    tags: ["!dev"],
    render: () => (
        <div className="flex flex-col gap-3">
            {TYPOGRAPHY_V2_VARIANTS.map((variant) => (
                <Typography key={variant} variant={variant} tone="ds-primary">
                    {variant}: The quick brown fox jumps over the lazy dog.
                </Typography>
            ))}
        </div>
    ),
};

/** 디자인 시스템 tone 전체 비교. 사이드바에는 노출하지 않고 Docs에서만 보여준다. */
export const DesignSystemTones: Story = {
    tags: ["!dev"],
    render: () => (
        <div className="flex flex-col gap-2">
            {TYPOGRAPHY_DS_TONES.map((tone) => (
                <div
                    key={tone}
                    className={
                        tone === "white"
                            ? "rounded-md bg-zinc-800 px-3 py-2"
                            : tone === "black"
                              ? "rounded-md bg-zinc-100 px-3 py-2"
                              : "px-1 py-0.5"
                    }
                >
                    <Typography variant="body-md" tone={tone}>
                        {tone}
                    </Typography>
                </div>
            ))}
        </div>
    ),
};

/** 고정 너비 안에서 truncate 옵션이 적용되는지 확인하는 예시. */
export const Truncate: Story = {
    args: {
        variant: "body-md",
        tone: "ds-primary",
        truncate: true,
        children:
            "이 텍스트는 아주 길어서 한 줄 말줄임이 적용되어야 합니다. 이 텍스트는 아주 길어서 한 줄 말줄임이 적용되어야 합니다.",
    },
    render: (args) => (
        <div className="w-[260px] border border-[#e5e7eb] p-3">
            <Typography {...args} />
        </div>
    ),
};
