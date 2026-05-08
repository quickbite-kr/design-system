import type { Meta, StoryObj } from "@storybook/react";
import * as React from "react";
import { ImageAttachment } from "@shared/ui/image-attachment";

const meta: Meta<typeof ImageAttachment> = {
    title: "Form Controls/ImageAttachment",
    component: ImageAttachment,
    tags: ["autodocs"],
    argTypes: {
        maxCount: {
            control: { type: "number", min: 1, max: 10, step: 1 },
            description: "최대 첨부 가능한 사진 수.",
        },
        accept: {
            control: "text",
            description: 'input[type=file]의 accept 속성. 기본 "image/*".',
        },
        value: { control: false },
        onChange: { control: false },
    },
    args: {
        maxCount: 5,
        accept: "image/*",
    },
    decorators: [
        (Story) => (
            <div className="w-full max-w-[480px] p-2">
                <Story />
            </div>
        ),
    ],
};

export default meta;
type Story = StoryObj<typeof ImageAttachment>;

/**
 * 파일 추가 버튼을 눌러 사진을 첨부할 수 있다. maxCount에 도달하면 추가 버튼이 사라지고,
 * 각 썸네일의 X 버튼으로 개별 제거가 가능.
 */
export const Default: Story = {
    render: (args) => {
        const [files, setFiles] = React.useState<File[]>([]);
        return <ImageAttachment {...args} value={files} onChange={setFiles} />;
    },
};
