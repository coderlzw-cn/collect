import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-zinc-50 text-zinc-950">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-5">
        <span className="text-base font-semibold">Coder Collect</span>
        <Link
          href="/login"
          className="inline-flex h-10 items-center justify-center rounded-md bg-zinc-950 px-4 text-sm font-medium text-white transition hover:bg-zinc-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950"
        >
          登录
        </Link>
      </header>

      <section className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-6 py-16">
        <div className="max-w-2xl">
          <p className="mb-4 text-sm font-medium text-zinc-500">
            Personal collection workspace
          </p>
          <h1 className="text-4xl font-semibold tracking-normal text-zinc-950 sm:text-6xl">
            管理你的收藏内容，从登录开始。
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-zinc-600">
            登录入口已经接入独立页面。后续登录页 UI 到位后，可以在现有路由上直接替换视觉与交互细节。
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/login"
              className="inline-flex h-11 items-center justify-center rounded-md bg-zinc-950 px-5 text-sm font-medium text-white transition hover:bg-zinc-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950"
            >
              前往登录
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
