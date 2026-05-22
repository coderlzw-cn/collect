"use client";

import { RiDeleteBin6Line } from "@remixicon/react";
import { Button } from "./button";
import { Dialog } from "./dialog";

type DeleteConfirmDialogProps = {
  description?: string;
  open: boolean;
  title?: string;
  onCancel: () => void;
  onConfirm: () => void;
};

export function DeleteConfirmDialog({
  description = "删除后无法恢复，请确认是否继续。",
  open,
  title = "确认删除",
  onCancel,
  onConfirm,
}: DeleteConfirmDialogProps) {
  return (
    <Dialog open={open} title={title} onClose={onCancel}>
      <div className="mb-5 flex items-start gap-3">
        <div className="flex size-11 items-center justify-center rounded-xl bg-[#93000a] text-[#ffdad6]">
          <RiDeleteBin6Line aria-hidden="true" className="size-5" />
        </div>
        <div>
          <p className="text-sm leading-6 text-[#c6c6cd]">{description}</p>
        </div>
      </div>

      <div className="flex justify-end gap-3">
        <Button variant="secondary" onClick={onCancel}>
          取消
        </Button>
        <Button variant="danger" onClick={onConfirm}>
          删除
        </Button>
      </div>
    </Dialog>
  );
}
