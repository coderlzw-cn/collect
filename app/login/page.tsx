import { LoginForm } from "./login-form";
import backgroundImage from "./assets/login-background.png";

export default function LoginPage() {
  return (
    <main className="relative flex min-h-screen overflow-hidden px-6 py-12 text-[#e4e2e4] selection:bg-[#0f172a] selection:text-[#bec6e0] lg:px-8">
      <div
        className="absolute inset-0 -z-10 bg-cover bg-center"
        style={{ backgroundImage: `url(${backgroundImage.src})` }}
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-black/60" />
      </div>

      <section className="mx-auto flex min-h-full w-full max-w-7xl flex-col items-center justify-center pt-16">
        <div className="w-full max-w-md text-center">
          <h1 className="text-5xl font-bold tracking-normal text-[#bec6e0]">
            DevLib.io
          </h1>
          <p className="mt-2 text-base text-[#e4e2e4]">登录您的账户</p>
        </div>

        <div className="mt-10 w-full max-w-100">
          <LoginForm />
        </div>
      </section>
    </main>
  );
}
