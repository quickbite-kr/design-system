import type { Meta, StoryObj } from "@storybook/react";
import * as React from "react";
import { Button } from "@shared/ui/button";
import { DialogTrigger } from "@shared/ui/dialog";
import { FilterDialog } from "@shared/ui-patterns/filter-dialog";
import { FilterControls } from "@shared/ui-patterns/filter-controls";
import { Typography } from "@shared/ui/typography";

const OPTIONS = [
    { value: "5stars", label: "5성급" },
    { value: "4stars", label: "4성급" },
    { value: "wifi", label: "무료 와이파이" },
    { value: "breakfast", label: "조식 포함" },
];

const meta: Meta = {
    title: "Patterns/FilterDialog",
    component: FilterDialog.Root,
    tags: ["autodocs"],
    parameters: { layout: "centered" },
};

export default meta;
type Story = StoryObj;

/**
 * 풀스크린 필터 다이얼로그 컴파운드 (Root/Content/Header/SearchBar/Body/Footer).
 * 도메인 widget이 이 빌딩블록 위에 자체 sticky 헤더와 ScrollSpy 섹션을 합성한다.
 */
export const Default: Story = {
    render: () => {
        const [search, setSearch] = React.useState("");
        const [selected, setSelected] = React.useState<string[]>(["5stars"]);
        return (
            <FilterDialog.Root>
                <DialogTrigger asChild>
                    <Button type="button">필터 열기</Button>
                </DialogTrigger>
                <FilterDialog.Content>
                    <FilterDialog.Header title="필터" />
                    <FilterDialog.SearchBar
                        value={search}
                        onValueChange={setSearch}
                        placeholder="태그 검색"
                    />
                    <FilterDialog.Body>
                        <div className="px-4 py-4 space-y-4">
                            <Typography as="h3" variant="title-md-soft">
                                숙소 옵션
                            </Typography>
                            <FilterControls.CheckboxGrid
                                options={OPTIONS}
                                selectedValues={selected}
                                onCheckedChange={(value, checked) =>
                                    setSelected((prev) =>
                                        checked ? [...prev, value] : prev.filter((v) => v !== value),
                                    )
                                }
                            />
                        </div>
                    </FilterDialog.Body>
                    <FilterDialog.Footer>
                        <Button type="button" size="cta-48" className="w-full">
                            적용하기
                        </Button>
                    </FilterDialog.Footer>
                </FilterDialog.Content>
            </FilterDialog.Root>
        );
    },
};
