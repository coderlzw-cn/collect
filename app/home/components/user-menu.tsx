"use client";

import {
  RiArrowDownSLine,
  RiLogoutBoxRLine,
  RiShieldUserLine,
  RiUser3Line,
} from "@remixicon/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { DropdownMenu } from "@/app/components/ui/dropdown-menu";
import avatarImage from "../assets/avatar.png";
import { cn } from "@/app/lib/utils";

export function UserMenu() {
  const router = useRouter();

  return (
    <div className="flex items-center gap-3">
      <DropdownMenu
        contentClassName="w-64 rounded-2xl border border-[#45464d] bg-[#1b1b1d] p-2 shadow-2xl shadow-black/30"
        trigger={({ contentId, open, toggle }) => (
          <button
            aria-controls={contentId}
            aria-expanded={open}
            aria-haspopup="menu"
            className="flex h-10 cursor-pointer items-center gap-2 px-2.5 text-[#e4e2e4] outline-none transition hover:text-white"
            type="button"
            onClick={toggle}
          >
            <span
              aria-hidden="true"
              className="size-7 rounded-full border border-[#45464d] bg-cover bg-center"
              style={{ backgroundImage: `url(${avatarImage.src})` }}
            />
            <span className="hidden text-sm font-semibold sm:block">
              资源管理器
            </span>
            <RiArrowDownSLine
              aria-hidden="true"
              className={cn(
                "size-5 text-[#c6c6cd] transition-transform",
                open ? "rotate-180" : "",
              )}
            />
          </button>
        )}
      >
        {({ close }) => (
          <>
            <div className="flex items-center gap-3 border-b border-[#45464d] px-3 py-3">
              <span
                aria-hidden="true"
                className="size-10 rounded-full border border-[#45464d] bg-cover bg-center"
                style={{ backgroundImage: `url(${avatarImage.src})` }}
              />
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-[#e4e2e4]">
                  devlib_admin
                </p>
                <p className="truncate font-mono text-xs text-[#c6c6cd]">
                  user@devlib.io
                </p>
              </div>
            </div>

            <Link
              className="mt-2 flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-[#c6c6cd] transition hover:bg-[#2a2a2b] hover:text-[#e4e2e4]"
              href="/profile"
              role="menuitem"
              onClick={close}
            >
              <RiUser3Line aria-hidden="true" className="size-5" />
              个人中心
            </Link>
            <Link
              className="mt-2 flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-[#c6c6cd] transition hover:bg-[#2a2a2b] hover:text-[#e4e2e4]"
              href="/profile"
              role="menuitem"
              onClick={close}
            >
              <RiUser3Line aria-hidden="true" className="size-5" />
              系统配置
            </Link>
          </>
        )}
      </DropdownMenu>

      <button
        className="flex h-10 items-center gap-2 px-3 text-sm outline-none cursor-pointer"
        type="button"
        onClick={() => {
          router.push("/login");
        }}
      >
        <RiLogoutBoxRLine aria-hidden="true" className="size-5" />
        <span className="hidden sm:inline">退出</span>
      </button>
    </div>
  );
}
