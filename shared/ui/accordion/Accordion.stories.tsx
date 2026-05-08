import type { Meta, StoryObj } from "@storybook/react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@shared/ui/accordion";
import { Typography } from "@shared/ui/typography";

const meta: Meta<typeof Accordion> = {
    title: "Navigation/Accordion",
    component: Accordion,
    tags: ["autodocs"],
    argTypes: {
        type: {
            control: "select",
            options: ["single", "multiple"],
            description: "단일/다중 열림 여부. multiple 선택 시 collapsible은 무시됨.",
        },
        collapsible: {
            control: "boolean",
            description: "type=single일 때 열린 항목을 다시 닫을 수 있는지 여부.",
            if: { arg: "type", eq: "single" },
        },
        defaultValue: {
            control: "select",
            options: [undefined, "item-1", "item-2", "item-3"],
            description: "초기 렌더 시 열린 항목 value (uncontrolled).",
        },
    },
    args: {
        type: "single",
        collapsible: true,
        defaultValue: undefined,
    },
    decorators: [
        (Story) => (
            <div className="w-full max-w-2xl">
                <Story />
            </div>
        ),
    ],
};

export default meta;
type Story = StoryObj<typeof Accordion>;

/**
 * 기본 사용 형태. Controls 패널에서 `type`(single/multiple), `collapsible`,
 * `defaultValue`를 바꿔가며 동작을 확인할 수 있다.
 */
export const Default: Story = {
    render: (args) => (
        <Accordion {...args}>
            <AccordionItem value="item-1">
                <AccordionTrigger>첫 번째 항목은 어떤 내용인가요?</AccordionTrigger>
                <AccordionContent>
                    첫 번째 패널 내용입니다. 아코디언을 열면 이 영역이 펼쳐집니다.
                </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
                <AccordionTrigger>두 번째 항목은 무엇인가요?</AccordionTrigger>
                <AccordionContent>
                    두 번째 패널 내용입니다. 여러 항목을 두고 단일/다중 열림을 선택할 수 있습니다.
                </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
                <AccordionTrigger>세 번째 항목도 있나요?</AccordionTrigger>
                <AccordionContent>
                    세 번째 패널 내용입니다. type=&quot;multiple&quot;이면 여러 패널을 동시에 열 수
                    있습니다.
                </AccordionContent>
            </AccordionItem>
        </Accordion>
    ),
};

const faqItems: ReadonlyArray<{ question: string; answer: string }> = [
    {
        question: "이용 가능 시간은 어떻게 되나요?",
        answer: "<p>24시간 연중무휴로 이용 가능합니다.</p>",
    },
    {
        question: "취소 정책은 어떻게 되나요?",
        answer:
            "<p>이용일 1일 전까지 무료 취소 가능합니다.</p><p>이후 취소 시 약관에 따라 수수료가 부과될 수 있습니다.</p>",
    },
    {
        question: "결제 수단은 어떤 것이 있나요?",
        answer: "<p>신용카드, 체크카드, 제주페이 등 다양한 결제 수단을 지원합니다.</p>",
    },
];

/**
 * cars-faq에서 쓰는 Q/A 컴포지션 패턴.
 * 트리거/콘텐츠의 타이포는 consumer가 Text로 직접 조합하고,
 * 래퍼는 패딩·hover 기본값만 제공한다.
 * lg 미만/이상에서 Q/A 라벨과 본문 variant를 반응형으로 분기.
 */
export const FaqComposition: Story = {
    render: () => (
        <Accordion type="multiple">
            {faqItems.map((item, i) => {
                const itemId = `faq-${i}`;
                const triggerId = `${itemId}-trigger`;
                const contentId = `${itemId}-content`;

                return (
                    <AccordionItem key={itemId} value={itemId}>
                        <AccordionTrigger id={triggerId} aria-controls={contentId}>
                            <div className="flex min-w-0 flex-1 items-start gap-2">
                                <Typography
                                    as="span"
                                    variant="body-sm-bold"
                                    tone="ds-accent"
                                    className="min-w-0 text-left lg:hidden"
                                >
                                    Q
                                </Typography>
                                <Typography
                                    as="span"
                                    variant="body-sm-regular"
                                    tone="ds-secondary"
                                    className="min-w-0 flex-1 text-left lg:hidden"
                                >
                                    {item.question}
                                </Typography>
                                <Typography
                                    as="span"
                                    variant="body-md-bold"
                                    tone="ds-accent"
                                    className="hidden min-w-0 text-left lg:inline"
                                >
                                    Q
                                </Typography>
                                <Typography
                                    as="span"
                                    variant="body-md-regular"
                                    tone="ds-secondary"
                                    className="hidden min-w-0 flex-1 text-left lg:inline"
                                >
                                    {item.question}
                                </Typography>
                            </div>
                        </AccordionTrigger>
                        <AccordionContent id={contentId} aria-labelledby={triggerId}>
                            <div className="flex gap-2">
                                <Typography
                                    as="span"
                                    variant="body-sm-bold"
                                    tone="ds-accent"
                                    className="pt-1 text-left lg:hidden"
                                >
                                    A
                                </Typography>
                                <Typography
                                    as="span"
                                    variant="body-md-bold"
                                    tone="ds-accent"
                                    className="pt-0.5 hidden min-w-0 text-left lg:inline"
                                >
                                    A
                                </Typography>
                                <Typography
                                    as="div"
                                    variant="body-sm-regular"
                                    tone="ds-tertiary"
                                    className="min-w-0 flex-1 leading-[1.6] [&_p]:mb-2 [&_p:last-child]:mb-0"
                                    dangerouslySetInnerHTML={{ __html: item.answer }}
                                />
                            </div>
                        </AccordionContent>
                    </AccordionItem>
                );
            })}
        </Accordion>
    ),
};
