"use client";

import * as React from "react";

import { cn } from "@shared/lib";

import * as Base from "@shared/ui/shadcn/table";

export type TableVariant = "plain" | "bordered";

const TableVariantContext = React.createContext<TableVariant>("plain");

/** 모바일 최소 가독 폭 280px 가정 — 그 이하에서는 가로 스크롤 발생. */
const TABLE_PLAIN = "min-w-[280px] table-fixed border-collapse";
const TABLE_BORDERED = "border border-ds-border";

/** 행 구분선은 Row가 책임진다 (Cell의 border-b와 중복 방지). */
const TABLE_ROW_DEFAULT = "border-b border-ds-border";

/** 라벨/값 2컬럼 표 가정 — 다컬럼이 필요하면 호출부에서 className으로 width 재정의. */
const TABLE_HEAD_PLAIN = "w-[30%] px-3 py-2 text-left wrap-break-word h-auto";
const TABLE_HEAD_BORDERED =
    "w-[30%] border-r border-ds-border px-3 py-2 text-left wrap-break-word h-auto ";

const TABLE_CELL_DEFAULT = "wrap-break-word px-3 py-3 align-top";
const TABLE_CELL_BORDERED = "border-r border-ds-border";

export type TableProps = React.HTMLAttributes<HTMLTableElement> & {
    variant?: TableVariant;
};

const Table = React.forwardRef<HTMLTableElement, TableProps>(
    ({ className, variant = "plain", ...props }, ref) => (
        <TableVariantContext.Provider value={variant}>
            <Base.Table
                ref={ref}
                data-table-variant={variant}
                className={cn(TABLE_PLAIN, variant === "bordered" && TABLE_BORDERED, className)}
                {...props}
            />
        </TableVariantContext.Provider>
    ),
);
Table.displayName = "Table";

const TableHeader = React.forwardRef<
    HTMLTableSectionElement,
    React.HTMLAttributes<HTMLTableSectionElement>
>(({ className, ...props }, ref) => (
    <Base.TableHeader ref={ref} className={className} {...props} />
));
TableHeader.displayName = "TableHeader";

const TableBody = React.forwardRef<
    HTMLTableSectionElement,
    React.HTMLAttributes<HTMLTableSectionElement>
>(({ className, ...props }, ref) => <Base.TableBody ref={ref} className={className} {...props} />);
TableBody.displayName = "TableBody";

const TableFooter = React.forwardRef<
    HTMLTableSectionElement,
    React.HTMLAttributes<HTMLTableSectionElement>
>(({ className, ...props }, ref) => (
    <Base.TableFooter ref={ref} className={cn(className, "bg-white")} {...props} />
));
TableFooter.displayName = "TableFooter";

const TableRow = React.forwardRef<HTMLTableRowElement, React.HTMLAttributes<HTMLTableRowElement>>(
    ({ className, ...props }, ref) => (
        // 정적 표시용 표라서 Shadcn 기본 hover 효과를 끈다.
        <Base.TableRow
            ref={ref}
            className={cn(TABLE_ROW_DEFAULT, "hover:bg-transparent", className)}
            {...props}
        />
    ),
);
TableRow.displayName = "TableRow";

const TableHead = React.forwardRef<
    HTMLTableCellElement,
    React.ThHTMLAttributes<HTMLTableCellElement>
>(({ className, ...props }, ref) => {
    const variant = React.useContext(TableVariantContext);
    return (
        <Base.TableHead
            ref={ref}
            className={cn(
                variant === "bordered" ? TABLE_HEAD_BORDERED : TABLE_HEAD_PLAIN,
                className,
            )}
            {...props}
        />
    );
});
TableHead.displayName = "TableHead";

const TableCell = React.forwardRef<
    HTMLTableCellElement,
    React.TdHTMLAttributes<HTMLTableCellElement>
>(({ className, ...props }, ref) => {
    const variant = React.useContext(TableVariantContext);
    return (
        <Base.TableCell
            ref={ref}
            className={cn(
                TABLE_CELL_DEFAULT,
                variant === "bordered" && TABLE_CELL_BORDERED,
                className,
            )}
            {...props}
        />
    );
});
TableCell.displayName = "TableCell";

const TableCaption = React.forwardRef<
    HTMLTableCaptionElement,
    React.HTMLAttributes<HTMLTableCaptionElement>
>(({ className, ...props }, ref) => (
    <Base.TableCaption ref={ref} className={className} {...props} />
));
TableCaption.displayName = "TableCaption";

export { Table, TableHeader, TableBody, TableFooter, TableHead, TableRow, TableCell, TableCaption };
