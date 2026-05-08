import type { Meta, StoryObj } from "@storybook/react";
import { ContentSection } from "@shared/ui-patterns/content-section";

const meta: Meta = {
    title: "Patterns/ContentSection",
    component: ContentSection.Root,
    tags: ["autodocs"],
};

export default meta;
type Story = StoryObj;

/**
 * 콘텐츠 섹션 레이아웃 컴파운드 (Root/Header/Title/Description/Body/ActionLink).
 * Title은 모바일 title-lg, 데스크톱 heading-lg로 자동 전환.
 */
export const Default: Story = {
    render: () => (
        <ContentSection.Root headingId="demo-section" className="w-full max-w-[640px]">
            <div className="flex items-start w-full justify-between">
                <ContentSection.Header>
                    <ContentSection.Title id="demo-section">추천 상품</ContentSection.Title>
                    <ContentSection.Description>
                        이번 주 가장 인기 있는 상품을 모았어요.
                    </ContentSection.Description>
                </ContentSection.Header>

                <ContentSection.ActionLink href="/all">전체보기</ContentSection.ActionLink>
            </div>
            <ContentSection.Body>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {[1, 2, 3, 4].map((n) => (
                        <div key={n} className="aspect-square rounded-ds-lg bg-ds-bg-card" />
                    ))}
                </div>
            </ContentSection.Body>
        </ContentSection.Root>
    ),
};
