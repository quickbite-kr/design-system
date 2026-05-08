import type { Meta, StoryObj } from "@storybook/react";
import { Textarea, type TextareaSize } from "@shared/ui/textarea";

const SIZES: TextareaSize[] = ["md", "lg"];

const meta: Meta<typeof Textarea> = {
    title: "Form Controls/Textarea",
    component: Textarea,
    tags: ["autodocs"],
    argTypes: {
        size: { control: "select", options: SIZES },
        placeholder: { control: "text" },
        disabled: { control: "boolean" },
        rows: { control: "number" },
        maxLength: { control: "number" },
    },
    args: {
        size: "md",
        placeholder: "내용을 입력해주세요",
    },
};

export default meta;
type Story = StoryObj<typeof Textarea>;

export const Default: Story = {};

export const WithCount: Story = {
    args: { maxLength: 500, placeholder: "500자까지" },
};
