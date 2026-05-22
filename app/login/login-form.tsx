"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import {
  RiLockPasswordLine,
  RiLoginCircleLine,
  RiQuestionLine,
  RiUser3Line,
} from "@remixicon/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

const loginSchema = z.object({
  account: z
    .string()
    .trim()
    .min(1, "请输入用户名或邮箱")
    .max(80, "用户名或邮箱不能超过 80 个字符"),
  password: z
    .string()
    .min(1, "请输入密码")
    .min(6, "密码至少需要 6 个字符")
    .max(128, "密码不能超过 128 个字符"),
});

type LoginFormValues = z.infer<typeof loginSchema>;

// Keep Chrome's autofill paint from replacing the dark input surface.
const inputClassName =
  "block w-full rounded-xl border border-[#45464d] bg-[#0e0e10] py-3 pl-12 pr-4 text-sm text-[#e4e2e4] shadow-sm outline-none transition placeholder:text-[#c6c6cd]/40 focus:border-[#bec6e0] focus:ring-1 focus:ring-[#bec6e0] autofill:shadow-[inset_0_0_0_1000px_#0e0e10] autofill:[-webkit-text-fill-color:#e4e2e4] autofill:caret-[#e4e2e4]";

export function LoginForm() {
  const router = useRouter();
  const [message, setMessage] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      account: "",
      password: "",
    },
  });

  const onSubmit = handleSubmit(() => {
    setMessage("");
    router.push("/home");
  });

  return (
    <div className="rounded-3xl border border-[#45464d] bg-[#1b1b1d] p-8 shadow-xl">
      <form className="space-y-6" onSubmit={onSubmit} noValidate>
        <div>
          <label
            className="mb-4 block text-xs font-semibold uppercase tracking-normal text-[#c6c6cd]"
            htmlFor="account"
          >
            用户名或邮箱
          </label>
          <div className="relative">
            <RiUser3Line
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-[#c6c6cd]/60"
            />
            <input
              autoComplete="username"
              className={inputClassName}
              id="account"
              placeholder="请输入您的用户名或邮箱"
              type="text"
              aria-invalid={errors.account ? "true" : "false"}
              {...register("account")}
            />
          </div>
          {errors.account ? (
            <p className="mt-2 text-sm text-[#ffb4ab]" role="alert">
              {errors.account.message}
            </p>
          ) : null}
        </div>

        <div>
          <label
            className="mb-4 block text-xs font-semibold uppercase tracking-normal text-[#c6c6cd]"
            htmlFor="password"
          >
            密码
          </label>
          <div className="relative">
            <RiLockPasswordLine
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-[#c6c6cd]/60"
            />
            <input
              autoComplete="current-password"
              className={inputClassName}
              id="password"
              placeholder="请输入密码"
              type="password"
              aria-invalid={errors.password ? "true" : "false"}
              {...register("password")}
            />
          </div>
          {errors.password ? (
            <p className="mt-2 text-sm text-[#ffb4ab]" role="alert">
              {errors.password.message}
            </p>
          ) : null}
        </div>

        <button
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#bec6e0] px-3 py-3 text-sm font-bold leading-6 text-[#283044] shadow-sm transition hover:opacity-90 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#bec6e0] disabled:cursor-not-allowed disabled:opacity-60"
          disabled={isSubmitting}
          type="submit"
        >
          <RiLoginCircleLine aria-hidden="true" className="size-5" />
          {isSubmitting ? "登录中..." : "登录"}
        </button>
      </form>

      {message ? (
        <p className="mt-4 text-center text-sm text-[#bec6e0]" role="status">
          {message}
        </p>
      ) : null}

      <div className="mt-6 text-center">
        <a
          className="inline-flex items-center justify-center gap-1.5 text-sm text-[#bec6e0] hover:underline"
          href="#"
        >
          <RiQuestionLine aria-hidden="true" className="size-4" />
          忘记密码？
        </a>
      </div>
    </div>
  );
}
