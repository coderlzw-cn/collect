import { LibraryManager, type LibraryItem } from "./components/library-manager";

const libraries: LibraryItem[] = [
  {
    id: "react",
    name: "React",
    category: "UI Framework",
    language: "JS",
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
    section: "core",
    description:
      "基于 React 的全栈框架，提供路由、渲染、缓存与部署优化等工程能力。",
    installCommand: "npm install next",
    icon: "next",
    iconColor: "#e4e2e4",
  },
];

export default function HomePage() {
  return <LibraryManager initialLibraries={libraries} />;
}
