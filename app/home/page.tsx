import { Suspense } from "react";
import { LibraryManager, type LibraryItem } from "./components/library-manager";
import { Sidebar } from "./components/sidebar";

const libraries: LibraryItem[] = [
  {
    id: "react",
    name: "React",
    category: "UI Framework",
    language: "JS",
    stars: "215k",
    favorite: true,
    section: "core",
    description:
      "用于构建用户界面的 JavaScript 库。通过组件化开发模式，实现声明式、高效且灵活的 UI 渲染。",
    installCommand: "npm install react",
    icon: "react",
    iconColor: "#61dafb",
  },
  {
    id: "vue",
    name: "Vue",
    category: "UI Framework",
    language: "JS",
    stars: "207k",
    favorite: false,
    section: "ui",
    description:
      "渐进式 JavaScript 框架，适合从局部交互到完整应用的多种前端开发场景。",
    installCommand: "npm install vue",
    icon: "vue",
    iconColor: "#42b883",
  },
  {
    id: "next",
    name: "Next.js",
    category: "Fullstack Framework",
    language: "JS",
    stars: "128k",
    favorite: true,
    section: "core",
    description:
      "基于 React 的全栈框架，提供路由、渲染、缓存与部署优化等工程能力。",
    installCommand: "npm install next",
    icon: "next",
    iconColor: "#e4e2e4",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen overflow-hidden bg-[#131315] text-[#e4e2e4]">
      <Suspense fallback={null}>
        <Sidebar />
      </Suspense>

      <main className="ml-0 h-screen overflow-y-auto bg-[#131315] md:ml-64">
        <header className="sticky top-0 z-50 h-16 border-b border-[#45464d] bg-[#131315]/80 backdrop-blur-md" />
        <LibraryManager initialLibraries={libraries} />
      </main>
    </div>
  );
}
