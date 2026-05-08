import type { Meta, StoryObj } from "@storybook/react";
import { Calendar, Clock, MapPin, Star, Users } from "lucide-react";
import { IconMetaList, type IconMetaItem } from "@shared/ui/icon-meta-list";

const DEMO_ITEMS: IconMetaItem[] = [
    { icon: Star, label: "평점", value: "4.8" },
    { icon: MapPin, label: "위치", value: "제주시 노형동" },
    { icon: Users, label: "인원", value: "성인 2명" },
    { icon: Calendar, label: "기간", value: "2박 3일" },
    { icon: Clock, label: "체크인", value: "15:00" },
];

const meta: Meta<typeof IconMetaList> = {
    title: "Data Display/IconMetaList",
    component: IconMetaList,
    tags: ["autodocs"],
    argTypes: {
        size: {
            control: "radio",
            options: ["xs", "sm"],
            description: "타이포·아이콘 스케일 — xs(label-md, 12px icon) / sm(label-lg, 14px icon).",
        },
        items: { control: false },
    },
    args: {
        size: "sm",
        items: DEMO_ITEMS,
    },
};

export default meta;
type Story = StoryObj<typeof IconMetaList>;

export const Default: Story = {};
