import type { Meta, StoryObj } from "@storybook/react";
import { Typography } from "@shared/ui/typography";
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableFooter,
    TableHead,
    TableHeader,
    TableRow,
} from "./index";

const meta: Meta<typeof Table> = {
    title: "Data Display/Table",
    component: Table,
    tags: ["autodocs"],
    decorators: [
        (Story) => (
            <div className="w-full max-w-2xl p-4">
                <Story />
            </div>
        ),
    ],
    argTypes: {
        variant: {
            control: "select",
            options: ["plain", "bordered"],
            description: "표 스타일 — plain(가로줄만) / bordered(전체 격자).",
        },
    },
    args: {
        variant: "plain",
    },
};

export default meta;
type Story = StoryObj<typeof Table>;

/**
 * 컬럼 헤더(thead) + 본문(tbody) + 푸터(tfoot) 표준 구조.
 * Controls에서 `variant`를 바꿔가며 plain/bordered 시각 차이를 확인할 수 있다.
 */
export const Default: Story = {
    render: (args) => (
        <Table {...args}>
            <TableCaption>기본 테이블 예시</TableCaption>
            <TableBody>
                <TableRow>
                    <TableCell>
                        <Typography as="span" variant="label-md" tone="ds-muted">
                            이름
                        </Typography>
                    </TableCell>
                    <TableCell>
                        <Typography
                            as="span"
                            variant="body-sm-regular"
                            className="text-ds-text-secondary"
                        >
                            홍길동
                        </Typography>
                    </TableCell>
                </TableRow>
                <TableRow>
                    <TableCell>
                        <Typography as="span" variant="label-md" tone="ds-muted">
                            이메일
                        </Typography>
                    </TableCell>
                    <TableCell>
                        <Typography
                            as="span"
                            variant="body-sm-regular"
                            className="text-ds-text-secondary"
                        >
                            example@example.com
                        </Typography>
                    </TableCell>
                </TableRow>
            </TableBody>
        </Table>
    ),
};

/**
 * 약관/정책에서 쓰는 행 단위 라벨+값 표 (thead 없이 tbody만, `th scope="row"`).
 * 마지막 행은 `border-b-0`으로 trailing 구분선을 제거한다.
 */
export const TermsRowHeader: Story = {
    render: (args) => (
        <Table {...args}>
            <TableBody>
                <TableRow>
                    <TableHead scope="row">
                        <Typography as="span" variant="body-sm-regular" tone="ds-muted">
                            수집 항목
                        </Typography>
                    </TableHead>
                    <TableCell>
                        <Typography
                            as="span"
                            variant="body-sm-regular"
                            className="text-ds-text-secondary"
                        >
                            이름, 이메일, 핸드폰 번호
                        </Typography>
                    </TableCell>
                </TableRow>
                <TableRow>
                    <TableHead scope="row">
                        <Typography as="span" variant="body-sm-regular" tone="ds-muted">
                            수집 목적
                        </Typography>
                    </TableHead>
                    <TableCell>
                        <Typography
                            as="span"
                            variant="body-sm-regular"
                            className="text-ds-text-secondary"
                        >
                            서비스 제공, 통계, 이벤트 안내 등
                        </Typography>
                    </TableCell>
                </TableRow>
                <TableRow className="border-b-0">
                    <TableHead scope="row">
                        <Typography as="span" variant="body-sm-regular" tone="ds-muted">
                            보유 기간
                        </Typography>
                    </TableHead>
                    <TableCell>
                        <Typography
                            as="span"
                            variant="body-sm-regular"
                            className="text-ds-text-secondary"
                        >
                            회원탈퇴 또는 동의 철회 후 1년
                        </Typography>
                    </TableCell>
                </TableRow>
            </TableBody>
        </Table>
    ),
};
