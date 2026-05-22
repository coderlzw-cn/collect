"use client";

import { RiArrowLeftSLine, RiArrowRightSLine } from "@remixicon/react";
import { useState } from "react";
import { Button } from "@/app/components/ui/button";
import { Select } from "@/app/components/ui/select";

const pageSizeOptions = [10, 20, 50, 100];
const pageSizeSelectOptions = pageSizeOptions.map((option) => ({
  label: String(option),
  value: String(option),
}));

type PaginationProps = {
  page: number;
  pageSize: number;
  total: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (pageSize: number) => void;
};

export function Pagination({
  page,
  pageSize,
  total,
  onPageChange,
  onPageSizeChange,
}: PaginationProps) {
  const [jumpPage, setJumpPage] = useState("");
  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  function handleJump() {
    const nextPage = Number(jumpPage);

    if (Number.isInteger(nextPage) && nextPage > 0) {
      onPageChange(Math.min(nextPage, totalPages));
      setJumpPage("");
    }
  }

  return (
    <nav
      aria-label="分页"
      className="flex flex-wrap items-center justify-end gap-4 text-sm font-semibold text-[#e4e2e4]"
    >
      <label className="flex items-center gap-3">
        <span>每页行数</span>
        <Select
          ariaLabel="选择每页行数"
          options={pageSizeSelectOptions}
          value={String(pageSize)}
          onChange={(value) => {
            onPageSizeChange(Number(value));
            onPageChange(1);
          }}
        />
      </label>

      <label className="flex items-center gap-3">
        <span>前往</span>
        <input
          className="h-11 w-24 rounded-xl border border-[#45464d] bg-[#1b1b1d] px-3 text-center text-[#e4e2e4] outline-none transition focus:border-[#bec6e0] focus:ring-1 focus:ring-[#bec6e0]"
          inputMode="numeric"
          min={1}
          type="number"
          value={jumpPage}
          onChange={(event) => setJumpPage(event.target.value)}
          onBlur={handleJump}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              handleJump();
            }
          }}
        />
        <span>页</span>
      </label>

      <div className="flex items-center gap-2">
        <Button
          aria-label="上一页"
          disabled={page <= 1}
          size="icon"
          variant="secondary"
          onClick={() => onPageChange(Math.max(1, page - 1))}
        >
          <RiArrowLeftSLine aria-hidden="true" className="size-5" />
        </Button>
        <span
          aria-current="page"
          className="flex size-11 items-center justify-center rounded-xl bg-[#bec6e0] text-sm font-bold text-[#283044]"
        >
          {page}
        </span>
        <Button
          aria-label="下一页"
          disabled={page >= totalPages}
          size="icon"
          variant="secondary"
          onClick={() => onPageChange(Math.min(totalPages, page + 1))}
        >
          <RiArrowRightSLine aria-hidden="true" className="size-5" />
        </Button>
      </div>
    </nav>
  );
}
