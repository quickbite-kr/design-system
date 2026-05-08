import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Shield } from "lucide-react";
import {
    Dialog,
    DialogContent,
    DialogContentFullscreen,
    DialogContentScroll,
    DialogDescription,
    DialogFooter,
    DialogFullscreenHeader,
    DialogHeader,
    DialogScrollBody,
    DialogTitle,
} from "./index";
import { Button } from "@shared/ui/button";

const meta: Meta<typeof Dialog> = {
    title: "Overlay/Dialog",
    component: Dialog,
    tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Dialog>;

const longContent = Array.from({ length: 20 }, (_, i) => (
    <p key={i} className="mb-4 text-sm text-ds-text-muted">
        스크롤 가능한 본문 영역입니다. 콘텐츠가 길어지면 이 영역만 스크롤되고, 헤더와 푸터는
        고정됩니다.
    </p>
));

const DefaultDemo = () => {
    const [open, setOpen] = React.useState(false);

    return (
        <>
            <Button onClick={() => setOpen(true)}>다이얼로그 열기</Button>
            <Dialog open={open} onOpenChange={setOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>기본 다이얼로그</DialogTitle>
                        <DialogDescription>짧은 내용에 적합합니다.</DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                        <Button shape="outline" tone="neutral" onClick={() => setOpen(false)}>
                            취소
                        </Button>
                        <Button onClick={() => setOpen(false)}>확인</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </>
    );
};

const ScrollableWithStickyFooterDemo = () => {
    const [open, setOpen] = React.useState(false);

    return (
        <>
            <Button onClick={() => setOpen(true)}>스크롤 다이얼로그 열기</Button>
            <Dialog open={open} onOpenChange={setOpen}>
                <DialogContentScroll
                    header={
                        <DialogHeader>
                            <DialogTitle>스크롤 + Sticky Footer</DialogTitle>
                            <DialogDescription>
                                본문만 스크롤되고 헤더/푸터는 고정됩니다.
                            </DialogDescription>
                        </DialogHeader>
                    }
                    footer={
                        <DialogFooter>
                            <Button shape="outline" tone="neutral" onClick={() => setOpen(false)}>
                                취소
                            </Button>
                            <Button onClick={() => setOpen(false)}>확인</Button>
                        </DialogFooter>
                    }
                >
                    {longContent}
                </DialogContentScroll>
            </Dialog>
        </>
    );
};

const FullscreenDemo = () => {
    const [open, setOpen] = React.useState(false);

    return (
        <>
            <Button onClick={() => setOpen(true)}>전체 화면 다이얼로그 열기</Button>
            <Dialog open={open} onOpenChange={setOpen}>
                <DialogContentFullscreen className="pt-14">
                    <div className="flex flex-1 flex-col px-4 pb-4">
                        <DialogHeader className="text-left">
                            <DialogTitle>전체 화면 다이얼로그</DialogTitle>
                            <DialogDescription>
                                모바일 시트처럼 화면 전체를 사용합니다. 닫기 버튼은 우측 상단에
                                있습니다.
                            </DialogDescription>
                        </DialogHeader>
                        <div className="mt-4 flex-1">
                            <p className="text-sm text-ds-text-muted">
                                스크롤이 필요한 긴 콘텐츠나 폼을 넣기에 적합합니다.
                            </p>
                        </div>
                        <DialogFooter className="mt-6">
                            <Button shape="outline" tone="neutral" onClick={() => setOpen(false)}>
                                취소
                            </Button>
                            <Button onClick={() => setOpen(false)}>확인</Button>
                        </DialogFooter>
                    </div>
                </DialogContentFullscreen>
            </Dialog>
        </>
    );
};

const FullscreenWithHeaderDemo = () => {
    const [open, setOpen] = React.useState(false);

    return (
        <>
            <Button onClick={() => setOpen(true)}>공통 헤더 + 우측 슬롯 열기</Button>
            <Dialog open={open} onOpenChange={setOpen}>
                <DialogContentFullscreen hideCloseButton className="p-0">
                    <DialogFullscreenHeader
                        title="간편로그인 ID"
                        rightSlot={<Shield className="h-5 w-5 text-ds-text-muted" />}
                    />
                    <div className="p-4 text-sm text-ds-text-muted">
                        DialogFullscreenHeader는 좌측 닫기·중앙 타이틀·우측 슬롯 구조의 공통
                        헤더입니다.
                    </div>
                </DialogContentFullscreen>
            </Dialog>
        </>
    );
};

/** 기본 센터 모달 — 짧은 알림·짧은 폼에 사용. */
export const Default: Story = {
    render: () => <DefaultDemo />,
};

/**
 * 슬롯 기반 sticky header + scroll body + sticky footer.
 * `header`/`footer` 슬롯에 컨텐츠를 넣으면 가운데가 자동 스크롤됩니다.
 */
export const ScrollableWithStickyFooter: Story = {
    render: () => <ScrollableWithStickyFooterDemo />,
};

/** 모바일 시트 / 데스크탑 모달 풀스크린. */
export const Fullscreen: Story = {
    render: () => <FullscreenDemo />,
};

/** Fullscreen + 공통 `DialogFullscreenHeader` 합성 — 결제·로그인 시트 패턴. */
export const FullscreenWithHeader: Story = {
    render: () => <FullscreenWithHeaderDemo />,
};
