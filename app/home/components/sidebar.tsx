"use client";

import {
  RiBookOpenLine,
  RiCloudLine,
  RiCodeSSlashLine,
  RiCpuLine,
  RiSettings3Line,
  RiTerminalBoxLine,
  RiToolsLine,
} from "@remixicon/react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useMemo } from "react";
import avatarImage from "../assets/avatar.png";

const categoryItems = [
  { label: "核心框架", value: "core", icon: RiCodeSSlashLine },
  { label: "Python 库", value: "python", icon: RiTerminalBoxLine },
  { label: "C / C++ 库", value: "cpp", icon: RiCpuLine },
  { label: "系统实用程序", value: "tools", icon: RiToolsLine },
  { label: "UI 组件库", value: "ui", icon: RiToolsLine },
  { label: "基础设施", value: "infra", icon: RiCloudLine },
];

export function Sidebar() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const activeCategory = searchParams.get("category") ?? categoryItems[0].value;
  const activeIndex = Math.max(
    0,
    categoryItems.findIndex((item) => item.value === activeCategory),
  );
  const activeIndicatorStyle = useMemo(
    () => ({
      transform: `translateY(${activeIndex * 2.75}rem)`,
    }),
    [activeIndex],
  );

  function updateQuery(name: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());
    params.set(name, value);
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  }

  return (
    <aside className="fixed left-0 top-0 z-40 hidden h-screen w-64 flex-col space-y-2 border-r border-[#45464d] bg-[#1b1b1d] p-4 md:flex">
      <div className="mb-8 px-2 pt-4">
        <div className="mb-2 flex items-center gap-3">
          <Link
            className="contents"
            href="/profile"
            aria-label="进入个人中心"
          >
            <div
              aria-hidden="true"
              className="size-10 shrink-0 rounded-full border border-[#45464d] bg-cover bg-center"
              style={{ backgroundImage: `url(${avatarImage.src})` }}
            />
            <div className="min-w-0">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#e4e2e4]">
                资源管理器
              </h3>
              <p className="font-mono text-[10px] text-[#c6c6cd]">
                个人专业版 V2.4.0
              </p>
            </div>
          </Link>
        </div>
      </div>

      <nav className="flex flex-1 flex-col overflow-y-auto pr-1">
        <div className="relative flex flex-col gap-1 [&_button]:cursor-pointer">
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-10 rounded-2xl bg-[#464a4b] transition-transform duration-300 ease-out"
            style={activeIndicatorStyle}
          />
          {categoryItems.map((item) => {
            const Icon = item.icon;
            const active = item.value === activeCategory;

            return (
              <button
                aria-current={active ? "page" : undefined}
                className={`relative z-10 flex h-10 items-center gap-3 rounded-2xl px-3 text-left transition-colors duration-300 ${
                  active
                    ? "font-bold text-[#b6b9bb]"
                    : "text-[#c6c6cd] hover:text-[#e4e2e4]"
                }`}
                key={item.value}
                type="button"
                onClick={() => updateQuery("category", item.value)}
              >
                <Icon aria-hidden="true" className="size-5" />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      <div className="mt-auto space-y-1 border-t border-[#45464d] pt-4">
        <button
          className="mb-4 w-full rounded-2xl bg-[#bec6e0] px-4 py-2.5 text-sm font-bold text-[#283044] transition-all hover:opacity-90 active:scale-95"
          type="button"
          onClick={() => updateQuery("action", "create")}
        >
          新建代码库
        </button>
        <button
          className="flex w-full items-center gap-3 rounded-2xl px-3 py-2 text-[#c6c6cd] transition-all hover:bg-[#2a2a2b]"
          type="button"
          onClick={() => updateQuery("panel", "docs")}
        >
          <RiBookOpenLine aria-hidden="true" className="size-5" />
          <span className="text-xs font-semibold uppercase tracking-wider">
            内部文档
          </span>
        </button>
        <button
          className="flex w-full items-center gap-3 rounded-2xl px-3 py-2 text-[#c6c6cd] transition-all hover:bg-[#2a2a2b]"
          type="button"
          onClick={() => updateQuery("panel", "settings")}
        >
          <RiSettings3Line aria-hidden="true" className="size-5" />
          <span className="text-xs font-semibold uppercase tracking-wider">
            系统设置
          </span>
        </button>
      </div>
    </aside>
  );
}
