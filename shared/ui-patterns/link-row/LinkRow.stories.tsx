import type { Meta, StoryObj } from "@storybook/react";
import { LogOut, Settings, User } from "lucide-react";
import { LinkRow, LinkRowStart, LinkRowEnd } from "@shared/ui-patterns/link-row";
import { Typography } from "@shared/ui/typography";

const meta: Meta<typeof LinkRow> = {
    title: "Patterns/LinkRow",
    component: LinkRow,
    tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof LinkRow>;

/**
 * 좌측 아이콘+라벨 / 우측 보조 텍스트 + chevron의 메뉴 행 패턴. Next Link 기반이라
 * SPA 라우팅이 자동 적용된다.
 */
export const Default: Story = {
    render: () => (
        <div className="w-[320px] divide-y divide-ds-border rounded-ds-lg border border-ds-border bg-ds-white">
            <LinkRow href="/profile" className="px-4 py-3">
                <LinkRowStart>
                    <User className="h-5 w-5 text-ds-text-tertiary" aria-hidden />
                    <Typography as="span" variant="body-sm">
                        프로필 설정
                    </Typography>
                </LinkRowStart>
                <LinkRowEnd>
                    <Typography as="span" variant="label-md" tone="ds-muted">
                        변경됨
                    </Typography>
                </LinkRowEnd>
            </LinkRow>
            <LinkRow href="/settings" className="px-4 py-3">
                <LinkRowStart>
                    <Settings className="h-5 w-5 text-ds-text-tertiary" aria-hidden />
                    <Typography as="span" variant="body-sm">
                        환경설정
                    </Typography>
                </LinkRowStart>
                <LinkRowEnd />
            </LinkRow>
            <LinkRow href="/logout" className="px-4 py-3">
                <LinkRowStart>
                    <LogOut className="h-5 w-5 text-ds-text-tertiary" aria-hidden />
                    <Typography as="span" variant="body-sm">
                        로그아웃
                    </Typography>
                </LinkRowStart>
                <LinkRowEnd />
            </LinkRow>
        </div>
    ),
};
