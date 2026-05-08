import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselPrevious,
    CarouselNext,
} from "@shared/ui/carousel";

const meta: Meta<typeof Carousel> = {
    title: "Data Display/Carousel",
    component: Carousel,
    tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Carousel>;

const slides = [
    { id: 1, content: "슬라이드 1", bg: "bg-muted" },
    { id: 2, content: "슬라이드 2", bg: "bg-muted/80" },
    { id: 3, content: "슬라이드 3", bg: "bg-muted/60" },
    { id: 4, content: "슬라이드 4", bg: "bg-muted" },
    { id: 5, content: "슬라이드 5", bg: "bg-muted/80" },
    { id: 6, content: "슬라이드 6", bg: "bg-muted/60" },
    { id: 7, content: "슬라이드 7", bg: "bg-muted" },
    { id: 8, content: "슬라이드 8", bg: "bg-muted/80" },
];

export const Default: Story = {
    render: () => (
        <Carousel className="w-full max-w-xs">
            <CarouselContent>
                {slides.map((slide) => (
                    <CarouselItem key={slide.id}>
                        <div
                            className={`flex aspect-square items-center justify-center rounded-lg ${slide.bg} p-6`}
                        >
                            <span className="text-4xl font-semibold">{slide.content}</span>
                        </div>
                    </CarouselItem>
                ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
        </Carousel>
    ),
};

export const MultipleSlides: Story = {
    render: () => (
        <Carousel
            className="w-full max-w-sm"
            opts={{
                align: "start",
            }}
        >
            <CarouselContent className="-ml-3">
                {slides.map((slide) => (
                    <CarouselItem key={slide.id} className="basis-1/2 pl-3 md:basis-1/3">
                        <div
                            className={`flex aspect-square items-center justify-center rounded-lg ${slide.bg} p-4`}
                        >
                            <span className="text-2xl font-semibold">{slide.content}</span>
                        </div>
                    </CarouselItem>
                ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
        </Carousel>
    ),
};
