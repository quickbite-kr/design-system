import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import {
    Drawer,
    DrawerTrigger,
    DrawerContent,
    DrawerHeader,
    DrawerFooter,
    DrawerTitle,
    DrawerDescription,
    DrawerClose,
} from "./index";
import { Button } from "@shared/ui/button";

const meta: Meta<typeof Drawer> = {
    title: "Overlay/Drawer",
    component: Drawer,
    tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Drawer>;

const DefaultDemo = () => (
    <Drawer>
        <DrawerTrigger asChild>
            <Button>드로어 열기</Button>
        </DrawerTrigger>
        <DrawerContent>
            <DrawerHeader>
                <DrawerTitle>드로어 제목</DrawerTitle>
                <DrawerDescription>
                    하단에서 올라오는 시트 형태입니다. 드래그 핸들로 닫을 수 있습니다.
                </DrawerDescription>
            </DrawerHeader>
            <div className="px-4 pb-4">
                <p className="text-sm text-muted-foreground">
                    본문 영역입니다. 스크롤이 필요한 긴 콘텐츠나 폼을 넣을 수 있습니다.
                </p>
            </div>
            <DrawerFooter>
                <div className="flex gap-2">
                    <DrawerClose asChild>
                        <Button shape="outline" tone="neutral" className="w-full">
                            취소
                        </Button>
                    </DrawerClose>
                    <DrawerClose asChild>
                        <Button className="w-full">확인</Button>
                    </DrawerClose>
                </div>
            </DrawerFooter>
        </DrawerContent>
    </Drawer>
);

export const Default: Story = {
    render: () => <DefaultDemo />,
};
