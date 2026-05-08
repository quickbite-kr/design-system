import type { Meta, StoryObj } from "@storybook/react";
import { CircleHelp, Heart, Search, Settings } from "lucide-react";
import { IconButton } from "@shared/ui/icon-button";

const meta: Meta<typeof IconButton> = {
    title: "Actions/IconButton",
    component: IconButton,
    tags: ["autodocs"],
    parameters: { layout: "centered" },
    argTypes: {
        label: {
            control: "text",
            description: "스크린리더용 aria-label. 시각적으로는 노출되지 않음.",
        },
        icon: { control: false },
        disabled: { control: "boolean" },
    },
    args: {
        label: "도움말",
        icon: <CircleHelp className="h-5 w-5 text-muted-foreground" />,
    },
};

export default meta;
type Story = StoryObj<typeof IconButton>;

export const Default: Story = {};

/**
 * 다양한 아이콘 예시. 정사각 슬롯(36×36)에 아이콘이 가운데 정렬된다.
 */
export const Icons: Story = {
    render: () => (
        <div className="flex items-center gap-2">
            <IconButton label="도움말" icon={<CircleHelp className="h-5 w-5" />} />
            <IconButton label="찜하기" icon={<Heart className="h-5 w-5" />} />
            <IconButton label="검색" icon={<Search className="h-5 w-5" />} />
            <IconButton label="설정" icon={<Settings className="h-5 w-5" />} />
        </div>
    ),
};
