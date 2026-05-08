import type { Meta, StoryObj } from "@storybook/react";
import { MediaInfoCard } from "@shared/ui-patterns/media-info-card";

const meta: Meta<typeof MediaInfoCard> = {
    title: "Patterns/MediaInfoCard",
    component: MediaInfoCard,
    tags: ["autodocs"],
    argTypes: {
        size: { control: "radio", options: ["sm", "md", "lg"] },
        layout: { control: "radio", options: ["horizontal", "vertical"] },
    },
    args: {
        size: "md",
        layout: "horizontal",
    },
};

export default meta;
type Story = StoryObj<typeof MediaInfoCard>;

/**
 * 이미지 + 제목/부제/메타 합성 카드. size·layout 두 축으로 변형 가능.
 */
export const Default: Story = {
    render: (args) => (
        <MediaInfoCard {...args} className="w-full max-w-[420px]">
            <MediaInfoCard.Media>
                <img
                    src="https://picsum.photos/240/240?random=1"
                    alt=""
                    aria-hidden="true"
                    className="h-full w-full object-cover"
                />
            </MediaInfoCard.Media>
            <MediaInfoCard.Content>
                <MediaInfoCard.Title>제주 신라호텔</MediaInfoCard.Title>
                <MediaInfoCard.Subtitle>5성급 · 서귀포시 중문</MediaInfoCard.Subtitle>
                <MediaInfoCard.Meta>1박 ₩320,000부터</MediaInfoCard.Meta>
            </MediaInfoCard.Content>
        </MediaInfoCard>
    ),
};
