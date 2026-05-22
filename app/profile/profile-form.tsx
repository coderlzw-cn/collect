"use client";

import {
  RiImageEditLine,
  RiLockPasswordLine,
  RiMailLine,
  RiShieldUserLine,
  RiUser3Line,
} from "@remixicon/react";
import Link from "next/link";
import { useEffect, useState, type ChangeEvent } from "react";

type ProfileFormProps = {
  initialAvatar: string;
};

const inputClassName =
  "h-11 w-full rounded-xl border border-[#45464d] bg-[#0e0e10] px-4 text-sm text-[#e4e2e4] outline-none transition placeholder:text-[#c6c6cd]/40 focus:border-[#bec6e0] focus:ring-1 focus:ring-[#bec6e0]";

export function ProfileForm({ initialAvatar }: ProfileFormProps) {
  const [avatar, setAvatar] = useState(initialAvatar);
  const [avatarObjectUrl, setAvatarObjectUrl] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    return () => {
      if (avatarObjectUrl) {
        URL.revokeObjectURL(avatarObjectUrl);
      }
    };
  }, [avatarObjectUrl]);

  function handleAvatarChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    const nextAvatarUrl = URL.createObjectURL(file);
    if (avatarObjectUrl) {
      URL.revokeObjectURL(avatarObjectUrl);
    }

    setAvatarObjectUrl(nextAvatarUrl);
    setAvatar(nextAvatarUrl);
    setSaved(false);
  }

  return (
    <section className="w-full max-w-3xl rounded-3xl border border-[#45464d] bg-[#1b1b1d] p-8 shadow-2xl">
      <div className="mb-8 flex items-start justify-between gap-6">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-[#bec6e0]">
            Personal Center
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-normal text-[#e4e2e4]">
            个人中心
          </h1>
        </div>
        <Link
          href="/home"
          className="rounded-xl border border-[#45464d] px-4 py-2 text-sm font-semibold text-[#c6c6cd] transition hover:border-[#bec6e0] hover:text-[#e4e2e4]"
        >
          返回首页
        </Link>
      </div>

      <form
        className="space-y-8"
        onSubmit={(event) => {
          event.preventDefault();
          setSaved(true);
        }}
      >
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
          <div
            className="size-24 rounded-full border border-[#45464d] bg-cover bg-center"
            style={{ backgroundImage: `url(${avatar})` }}
            aria-label="当前头像"
          />
          <div>
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#bec6e0] px-4 py-2.5 text-sm font-bold text-[#283044] transition hover:opacity-90">
              <RiImageEditLine aria-hidden="true" className="size-5" />
              更换头像
              <input
                accept="image/*"
                className="sr-only"
                type="file"
                onChange={handleAvatarChange}
              />
            </label>
            <p className="mt-2 text-sm text-[#c6c6cd]">
              支持本地图片预览，保存后可接入后端上传。
            </p>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <label className="space-y-2">
            <span className="flex items-center gap-2 text-sm font-semibold text-[#c6c6cd]">
              <RiUser3Line aria-hidden="true" className="size-4" />
              用户名
            </span>
            <input
              className={inputClassName}
              defaultValue="devlib_admin"
              name="username"
              placeholder="请输入用户名"
            />
          </label>

          <label className="space-y-2">
            <span className="flex items-center gap-2 text-sm font-semibold text-[#c6c6cd]">
              <RiShieldUserLine aria-hidden="true" className="size-4" />
              昵称
            </span>
            <input
              className={inputClassName}
              defaultValue="资源管理器"
              name="nickname"
              placeholder="请输入昵称"
            />
          </label>

          <label className="space-y-2">
            <span className="flex items-center gap-2 text-sm font-semibold text-[#c6c6cd]">
              <RiMailLine aria-hidden="true" className="size-4" />
              邮箱
            </span>
            <input
              className={inputClassName}
              defaultValue="user@devlib.io"
              name="email"
              placeholder="请输入邮箱"
              type="email"
            />
          </label>

          <label className="space-y-2">
            <span className="flex items-center gap-2 text-sm font-semibold text-[#c6c6cd]">
              <RiLockPasswordLine aria-hidden="true" className="size-4" />
              新密码
            </span>
            <input
              className={inputClassName}
              name="password"
              placeholder="留空表示不修改"
              type="password"
            />
          </label>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#45464d] pt-6">
          <p className="text-sm text-[#c6c6cd]" role="status">
            {saved ? "个人信息已在本地更新。" : "修改后点击保存个人信息。"}
          </p>
          <button
            className="rounded-xl bg-[#bec6e0] px-5 py-2.5 text-sm font-bold text-[#283044] transition hover:opacity-90"
            type="submit"
          >
            保存个人信息
          </button>
        </div>
      </form>
    </section>
  );
}
