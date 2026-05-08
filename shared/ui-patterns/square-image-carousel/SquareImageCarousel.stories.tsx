import type { Meta, StoryObj } from "@storybook/react";
import {
    SquareImageCarousel,
    SquareImageGallery,
    SquareImageThumbnails,
} from "@shared/ui-patterns/square-image-carousel";

const IMAGES = [1, 2, 3, 4, 5].map((n) => ({
    src: `https://picsum.photos/600/600?random=${n}`,
    alt: `데모 이미지 ${n}`,
}));

const meta: Meta<typeof SquareImageGallery> = {
    title: "Patterns/SquareImageCarousel",
    component: SquareImageGallery,
    tags: ["autodocs"],
    decorators: [
        (Story) => (
            <div className="w-full max-w-[480px] p-2">
                <Story />
            </div>
        ),
    ],
    args: {
        images: IMAGES,
    },
    argTypes: {
        images: { control: false },
        thumbSize: { control: "radio", options: ["sm", "md", "lg"] },
    },
};

export default meta;
type Story = StoryObj<typeof SquareImageGallery>;

/**
 * 썸네일 ↔ 캐러셀 토글 갤러리. 썸네일 클릭 시 캐러셀 진입, 우상단 X로 복귀.
 */
export const Gallery: Story = {};

/**
 * 썸네일 행만 단독 사용. tablist 패턴 (roving tabindex).
 */
export const ThumbnailsOnly: StoryObj<typeof SquareImageThumbnails> = {
    render: () => <SquareImageThumbnails images={IMAGES} thumbSize="md" />,
};

/**
 * 캐러셀만 단독 사용. 좌우 화살표 + 카운터 표시.
 */
export const CarouselOnly: StoryObj<typeof SquareImageCarousel> = {
    render: () => <SquareImageCarousel images={IMAGES} />,
};
