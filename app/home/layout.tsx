import { Suspense, type ReactNode } from "react";
import { Sidebar } from "./components/sidebar";
import { UserMenu } from "./components/user-menu";

type HomeLayoutProps = {
  children: ReactNode;
};

export default function HomeLayout({ children }: HomeLayoutProps) {
  return (
    <div className="min-h-screen overflow-hidden bg-[#131315] text-[#e4e2e4]">
      <Suspense fallback={null}>
        <Sidebar />
      </Suspense>

      <main className="ml-0 h-screen overflow-y-auto bg-[#131315] md:ml-64">
        <header className="sticky top-0 z-50 flex h-16 items-center justify-end border-b border-[#45464d] bg-[#131315]/80 px-4 backdrop-blur-md sm:px-6">
          <UserMenu />
        </header>
        {children}
      </main>
    </div>
  );
}
