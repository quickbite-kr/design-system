import type { Meta, StoryObj } from "@storybook/react";
import { Button, type ButtonShape, type ButtonTone, type ButtonSize } from "./index";

const SHAPES: ButtonShape[] = ["solid", "outline", "soft", "ghost", "plain"];
const TONES: ButtonTone[] = ["primary", "secondary", "danger", "neutral"];
const SIZES: ButtonSize[] = ["cta-40", "cta-48", "tab-32", "unstyled"];

const meta: Meta<typeof Button> = {
    title: "Actions/Button",
    component: Button,
    tags: ["autodocs"],
    argTypes: {
        shape: {
            control: "select",
            options: SHAPES,
            description: "색의 표현 강도 (solid가 가장 강함).",
        },
        tone: {
            control: "select",
            options: TONES,
            description: "적용할 색상.",
        },
        size: {
            control: "select",
            options: SIZES,
            description:
                "cta-40 / cta-48 / tab-32(모바일 탭·트리거) / unstyled(스타일 없는 button 요소).",
        },
        children: { control: "text" },
        disabled: { control: "boolean" },
    },
    args: {
        shape: "solid",
        tone: "primary",
        size: "cta-40",
        children: "Button",
    },
};

export default meta;
type Story = StoryObj<typeof Button>;

/**
 * 기본 사용 형태. Controls 패널에서 shape·tone·size·disabled를 바꿔가며
 * 동작을 확인할 수 있다.
 */
export const Default: Story = {};

/**
 * shape × tone 매트릭스. 사이드바에는 노출하지 않고 Docs에서만 비교용으로 보여준다.
 */
export const Matrix: Story = {
    tags: ["!dev"],
    render: () => (
        <div className="flex flex-col gap-4">
            {SHAPES.map((shape) => (
                <div key={shape} className="flex flex-wrap items-center gap-3">
                    <span className="w-16 text-sm text-muted-foreground">{shape}</span>
                    {TONES.map((tone) => (
                        <Button key={`${shape}-${tone}`} shape={shape} tone={tone} size="cta-40">
                            {tone}
                        </Button>
                    ))}
                </div>
            ))}
        </div>
    ),
};
