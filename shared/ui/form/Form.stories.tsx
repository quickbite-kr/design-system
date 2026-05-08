import type { Meta, StoryObj } from "@storybook/react";

import { Button } from "@shared/ui/button";
import { Input } from "@shared/ui/input";
import { Typography } from "@shared/ui/typography";

import { Form, FormField, FormSection } from "./index";

const meta: Meta<typeof FormSection> = {
    title: "Form Controls/Form",
    component: FormSection,
    tags: ["autodocs"],
    decorators: [
        (Story) => (
            <div className="w-full max-w-[520px]">
                <Story />
            </div>
        ),
    ],
};

export default meta;
type Story = StoryObj<typeof FormSection>;

export const Section: Story = {
    render: () => (
        <div className="divide-y divide-ds-border">
            <FormSection
                title="예약자 정보"
                subtitle="필수 입력"
                isRequired
                headerAction={
                    <Button
                        type="button"
                        size="unstyled"
                        shape="plain"
                        tone="primary"
                        className="text-sm"
                    >
                        초기화
                    </Button>
                }
            >
                <Typography as="p" variant="body-sm-regular" tone="ds-secondary">
                    제목, 보조 문구, 필수 표시, 우측 액션이 있는 섹션입니다.
                </Typography>
            </FormSection>
        </div>
    ),
};

export const Field: Story = {
    render: () => (
        <FormSection title="필드 상태">
            <FormField label="이름" htmlFor="form-name" isRequired>
                <Input id="form-name" placeholder="이름을 입력해 주세요" />
            </FormField>

            <FormField
                label="휴대폰"
                htmlFor="form-phone"
                error="휴대폰 번호를 다시 확인해 주세요."
            >
                <Input id="form-phone" defaultValue="0101234" />
            </FormField>

            <FormField label="이메일" htmlFor="form-email">
                <Input id="form-email" type="email" placeholder="example@email.com" clearable />
            </FormField>
        </FormSection>
    ),
};

export const HorizontalField: Story = {
    render: () => (
        <FormSection title="가로 배치">
            <FormField label="수량" htmlFor="form-quantity" layout="horizontal">
                <Input id="form-quantity" defaultValue="2" />
            </FormField>

            <FormField
                label="쿠폰"
                htmlFor="form-coupon"
                layout="horizontal"
                error="사용할 수 없는 쿠폰입니다."
            >
                <Input id="form-coupon" defaultValue="WELCOME" />
            </FormField>
        </FormSection>
    ),
};
