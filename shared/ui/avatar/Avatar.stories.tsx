import type { Meta, StoryObj } from "@storybook/react";
import { Avatar, AvatarFallback, AvatarImage, type AvatarSize } from "@shared/ui/avatar";

type AvatarStoryArgs = {
    size: AvatarSize;
    src?: string;
    alt?: string;
    fallback?: string;
};

const meta: Meta<AvatarStoryArgs> = {
    title: "Data Display/Avatar",
    component: Avatar,
    tags: ["autodocs"],
    argTypes: {
        size: {
            control: "select",
            options: ["sm", "md", "lg"],
            description: "아바타 크기.",
        },
        src: {
            control: "text",
            description: "이미지 URL. 비우면 fallback 텍스트가 표시됩니다.",
        },
        alt: {
            control: "text",
            description: "이미지 alt.",
        },
        fallback: {
            control: "text",
            description: "이미지 로드 실패/미지정 시 보여줄 fallback 텍스트.",
        },
    },
    args: {
        size: "md",
        src: undefined,
        alt: "사용자",
        fallback: "AA",
    },
    render: (args) => (
        <Avatar size={args.size}>
            <AvatarImage src={args.src} alt={args.alt ?? "avatar"} />
            <AvatarFallback>{args.fallback ?? "AA"}</AvatarFallback>
        </Avatar>
    ),
};

export default meta;
type Story = StoryObj<AvatarStoryArgs>;

/**
 * 기본 사용 형태. Controls 패널에서 size, src, alt, fallback을 바꿔가며
 * fallback↔이미지·사이즈 동작을 확인할 수 있다.
 */
export const Default: Story = {};

/**
 * 가로/세로 비율이 다른 이미지가 들어와도 object-cover 기본값으로
 * 찌그러짐 없이 박스를 채우는지 확인하는 케이스.
 */
export const Image: Story = {
    render: (args) => (
        <div className="flex flex-wrap items-center gap-3">
            <Avatar size={args.size}>
                <AvatarImage
                    src="https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d?auto=format&fit=crop&w=320&h=120&q=80"
                    alt="가로로 긴 이미지"
                />
                <AvatarFallback>WIDE</AvatarFallback>
            </Avatar>
            <Avatar size={args.size}>
                <AvatarImage
                    src="https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d?auto=format&fit=crop&w=120&h=320&q=80"
                    alt="세로로 긴 이미지"
                />
                <AvatarFallback>TALL</AvatarFallback>
            </Avatar>
        </div>
    ),
    args: {
        size: "lg",
    },
};
