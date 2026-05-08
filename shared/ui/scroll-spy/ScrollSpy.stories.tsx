import type { Meta, StoryObj } from "@storybook/react";
import {
    ScrollSpy,
    ScrollSpyList,
    ScrollSpyTrigger,
    ScrollSpySection,
} from "@shared/ui/scroll-spy";
import { Typography } from "@shared/ui/typography";

const meta: Meta<typeof ScrollSpy> = {
    title: "Navigation/ScrollSpy",
    component: ScrollSpy,
    tags: ["autodocs"],
    args: {
        defaultSectionId: "intro",
    },
    decorators: [
        (Story) => (
            <div className="h-[400px] w-full max-w-md overflow-y-auto p-4">
                <Story />
            </div>
        ),
    ],
};

export default meta;
type Story = StoryObj<typeof ScrollSpy>;

const LOREM =
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.";

const SECTIONS = [
    { id: "intro", label: "업체소개", paragraphs: 2 },
    { id: "info", label: "업체 정보", paragraphs: 1 },
    { id: "reviews", label: "리뷰", paragraphs: 2 },
];

export const Default: Story = {
    render: (args) => (
        <ScrollSpy {...args}>
            <ScrollSpyList className="bg-ds-white">
                {SECTIONS.map(({ id, label }) => (
                    <ScrollSpyTrigger key={id} sectionId={id} className="flex-1">
                        {label}
                    </ScrollSpyTrigger>
                ))}
            </ScrollSpyList>
            {SECTIONS.map(({ id, label, paragraphs }) => (
                <ScrollSpySection key={id} sectionId={id} className="mt-4">
                    <div className="flex flex-col gap-2 rounded-ds-lg border border-ds-border bg-ds-bg-card p-4">
                        <Typography as="h3" variant="title-md">
                            {label}
                        </Typography>
                        {Array.from({ length: paragraphs }).map((_, i) => (
                            <Typography
                                key={i}
                                as="p"
                                variant="body-sm-regular"
                                tone="ds-muted"
                            >
                                {LOREM}
                            </Typography>
                        ))}
                    </div>
                </ScrollSpySection>
            ))}
        </ScrollSpy>
    ),
};
