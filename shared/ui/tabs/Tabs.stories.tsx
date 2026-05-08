import type { Meta, StoryObj } from "@storybook/react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@shared/ui/tabs";

type TabItem = { value: string; label: string; body: string };

const NUMERIC_ITEMS: TabItem[] = [
    { value: "tab1", label: "탭 1", body: "탭 1 내용입니다." },
    { value: "tab2", label: "탭 2", body: "탭 2 내용입니다." },
    { value: "tab3", label: "탭 3", body: "탭 3 내용입니다." },
];

const NAMED_ITEMS: TabItem[] = [
    { value: "overview", label: "개요", body: "개요 탭 내용" },
    { value: "details", label: "상세", body: "상세 탭 내용" },
    { value: "settings", label: "설정", body: "설정 탭 내용" },
];

const CONTENT_CLASS = "mt-3 rounded-lg border border-border/50 bg-muted/30 p-4";

const meta: Meta<typeof Tabs> = {
    title: "Navigation/Tabs",
    component: Tabs,
    tags: ["autodocs"],
    argTypes: {
        defaultValue: { control: "text" },
        size: { control: "select", options: ["sm", "md", "lg"] },
        variant: { control: "select", options: ["default", "underline"] },
        fullWidth: {
            control: "boolean",
            description: "트리거를 균등 분할(flex-1)로 표시",
        },
    },
    args: {
        defaultValue: "tab1",
        size: "md",
        variant: "default",
        fullWidth: false,
    },
    decorators: [
        (Story) => (
            <div className="w-full max-w-md p-4">
                <Story />
            </div>
        ),
    ],
};

export default meta;
type Story = StoryObj<typeof Tabs>;

const renderItems =
    (items: TabItem[]): Story["render"] =>
    (args) => (
        <Tabs {...args}>
            <TabsList>
                {items.map(({ value, label }) => (
                    <TabsTrigger key={value} value={value}>
                        {label}
                    </TabsTrigger>
                ))}
            </TabsList>
            {items.map(({ value, body }) => (
                <TabsContent key={value} value={value} className={CONTENT_CLASS}>
                    {body}
                </TabsContent>
            ))}
        </Tabs>
    );

export const Default: Story = {
    render: renderItems(NUMERIC_ITEMS),
};

export const Underline: Story = {
    render: renderItems(NAMED_ITEMS),
    args: { variant: "underline", defaultValue: "details" },
};
