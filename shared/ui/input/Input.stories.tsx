import type { Meta, StoryObj } from "@storybook/react";
import { Input, type InputSize } from "@shared/ui/input";

const SIZES: InputSize[] = ["sm", "md", "lg"];

const meta: Meta<typeof Input> = {
    title: "Form Controls/Input",
    component: Input,
    tags: ["autodocs"],
    argTypes: {
        size: { control: "select", options: SIZES },
        type: { control: "select", options: ["text", "email", "password", "number"] },
        disabled: { control: "boolean" },
        clearable: { control: "boolean" },
        maxLength: { control: "number" },
    },
    args: {
        placeholder: "입력해주세요",
        type: "text",
        size: "md",
    },
};

export default meta;
type Story = StoryObj<typeof Input>;

/** 기본. Controls 패널에서 size·clearable·maxLength·disabled 등을 토글. */
export const Default: Story = {};
