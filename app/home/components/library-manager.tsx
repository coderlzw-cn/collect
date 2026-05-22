"use client";

import { RiAddLine, RiSearchLine } from "@remixicon/react";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { z } from "zod";
import { Button } from "@/app/components/ui/button";
import { DeleteConfirmDialog } from "@/app/components/ui/delete-confirm-dialog";
import { Dialog } from "@/app/components/ui/dialog";
import { Select } from "@/app/components/ui/select";
import { LibraryCard, type LibraryCardProps } from "./library-card";
import { LibraryGrid } from "./library-grid";
import { Pagination } from "./pagination";

export type LibraryItem = Omit<
  LibraryCardProps,
  "onCopy" | "onDelete" | "onEdit" | "onToggleFavorite"
> & {
  id: string;
  section: LibrarySection;
};

type LibraryManagerProps = {
  initialLibraries: LibraryItem[];
};

const iconOptions = [
  { label: "React", value: "react" },
  { label: "Vue", value: "vue" },
  { label: "Next.js", value: "next" },
];

const sectionOptions = [
  { label: "核心框架", value: "core" },
  { label: "Python 库", value: "python" },
  { label: "C / C++ 库", value: "cpp" },
  { label: "系统实用程序", value: "tools" },
  { label: "UI 组件库", value: "ui" },
  { label: "基础设施", value: "infra" },
] as const;

const sortOptions = [
  { label: "默认排序", value: "default" },
  { label: "收藏优先", value: "favorite" },
  { label: "名称 A-Z", value: "name" },
  { label: "Stars 高到低", value: "stars" },
];

type LibrarySection = (typeof sectionOptions)[number]["value"];

const emptyForm = {
  category: "UI Framework",
  description: "",
  favorite: false,
  icon: "react" as LibraryItem["icon"],
  iconColor: "#61dafb",
  installCommand: "",
  language: "JS",
  name: "",
  section: "core" as LibrarySection,
  stars: "0",
};

const libraryFormSchema = z.object({
  category: z.string().trim().max(40, "分类不能超过 40 个字符"),
  description: z.string().trim().max(160, "描述不能超过 160 个字符"),
  favorite: z.boolean(),
  icon: z.enum(["react", "vue", "next"]),
  iconColor: z
    .string()
    .trim()
    .regex(/^#[0-9a-fA-F]{6}$/, "请输入 6 位十六进制颜色，例如 #61dafb"),
  installCommand: z.string().trim().max(80, "安装命令不能超过 80 个字符"),
  language: z.string().trim().max(12, "语言不能超过 12 个字符"),
  name: z
    .string()
    .trim()
      .min(1, "请输入名称")
      .max(32, "名称不能超过 32 个字符"),
  section: z.enum(["core", "python", "cpp", "tools", "ui", "infra"]),
  stars: z
    .string()
    .trim()
    .regex(/^\d+(\.\d+)?k?$|^0$/i, "Stars 格式示例：215k、12.5k 或 128"),
});

type LibraryForm = typeof emptyForm;
type LibraryFormErrors = Partial<Record<keyof LibraryForm, string>>;

const formInputClassName =
  "h-11 w-full rounded-xl border border-[#45464d] bg-[#0e0e10] px-4 text-sm text-[#e4e2e4] outline-none transition placeholder:text-[#c6c6cd]/35 focus:border-[#bec6e0] focus:ring-1 focus:ring-[#bec6e0]";
const libraryStorageKey = "coderlzw-collect:libraries";

function FieldLabel({
  children,
  required,
}: {
  children: string;
  required?: boolean;
}) {
  return (
    <span className="text-sm font-semibold text-[#c6c6cd]">
      {children}
      {required ? <span className="ml-1 text-[#ffb4ab]">*</span> : null}
    </span>
  );
}

export function LibraryManager({ initialLibraries }: LibraryManagerProps) {
  const searchParams = useSearchParams();
  const [libraries, setLibraries] = useState<LibraryItem[]>(() => {
    if (typeof window === "undefined") {
      return initialLibraries;
    }

    const savedLibraries = window.localStorage.getItem(libraryStorageKey);

    if (!savedLibraries) {
      return initialLibraries;
    }

    try {
      return JSON.parse(savedLibraries) as LibraryItem[];
    } catch {
      return initialLibraries;
    }
  });
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("default");
  const [favoriteOnly, setFavoriteOnly] = useState(false);
  const [pageSize, setPageSize] = useState(50);
  const [page, setPage] = useState(1);
  const [creating, setCreating] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [formErrors, setFormErrors] = useState<LibraryFormErrors>({});
  const [editingLibrary, setEditingLibrary] = useState<LibraryItem | null>(
    null,
  );
  const [pendingDelete, setPendingDelete] = useState<LibraryItem | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const activeSectionParam = searchParams.get("category") ?? "core";
  const activeSection = sectionOptions.some(
    (option) => option.value === activeSectionParam,
  )
    ? activeSectionParam
    : "core";
  const dialogOpen = creating || Boolean(editingLibrary);

  useEffect(() => {
    window.localStorage.setItem(libraryStorageKey, JSON.stringify(libraries));
  }, [libraries]);

  const filteredLibraries = useMemo(() => {
    const keyword = search.trim().toLowerCase();
    const sectionFilteredLibraries = libraries.filter(
      (library) => library.section === activeSection,
    );
    const favoriteFilteredLibraries = favoriteOnly
      ? sectionFilteredLibraries.filter((library) => library.favorite)
      : sectionFilteredLibraries;

    const keywordFilteredLibraries = keyword
      ? favoriteFilteredLibraries.filter((library) =>
          [
            library.name,
            library.category,
            library.language,
            library.description,
            library.installCommand,
          ]
            .join(" ")
            .toLowerCase()
            .includes(keyword),
        )
      : favoriteFilteredLibraries;

    return [...keywordFilteredLibraries].sort((firstLibrary, secondLibrary) => {
      if (sortBy === "favorite") {
        return Number(secondLibrary.favorite) - Number(firstLibrary.favorite);
      }

      if (sortBy === "name") {
        return firstLibrary.name.localeCompare(secondLibrary.name);
      }

      if (sortBy === "stars") {
        return parseStars(secondLibrary.stars) - parseStars(firstLibrary.stars);
      }

      return 0;
    });
  }, [activeSection, favoriteOnly, libraries, search, sortBy]);
  const totalPages = Math.max(1, Math.ceil(filteredLibraries.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const pagedLibraries = useMemo(
    () =>
      filteredLibraries.slice(
        (currentPage - 1) * pageSize,
        currentPage * pageSize,
      ),
    [currentPage, filteredLibraries, pageSize],
  );
  const activeSectionLabel =
    sectionOptions.find((option) => option.value === activeSection)?.label ??
    "核心框架";

  function parseStars(stars: string) {
    const normalizedStars = stars.trim().toLowerCase();
    const value = Number(normalizedStars.replace("k", ""));

    if (Number.isNaN(value)) {
      return 0;
    }

    return normalizedStars.endsWith("k") ? value * 1000 : value;
  }

  function closeEditor() {
    setCreating(false);
    setEditingLibrary(null);
    setForm(emptyForm);
    setFormErrors({});
  }

  function openCreate() {
    setForm({
      ...emptyForm,
      section: activeSection as LibrarySection,
    });
    setFormErrors({});
    setEditingLibrary(null);
    setCreating(true);
  }

  function openEdit(library: LibraryItem) {
    setForm({
      category: library.category,
      description: library.description,
      favorite: Boolean(library.favorite),
      icon: library.icon,
      iconColor: library.iconColor,
      installCommand: library.installCommand,
      language: library.language,
      name: library.name,
      section: library.section,
      stars: library.stars,
    });
    setFormErrors({});
    setCreating(false);
    setEditingLibrary(library);
  }

  function normalizeFormToLibrary(formData: LibraryForm): Omit<
    LibraryItem,
    "id"
  > {
    return {
      ...formData,
      category: formData.category || "UI Framework",
      description: formData.description || "暂无描述。",
      installCommand: formData.installCommand || `npm install ${formData.name}`,
      language: formData.language || "JS",
      stars: formData.stars || "0",
    };
  }

  function handleSave() {
    const result = libraryFormSchema.safeParse(form);

    if (!result.success) {
      const nextErrors: LibraryFormErrors = {};

      result.error.issues.forEach((issue) => {
        const field = issue.path[0] as keyof LibraryForm | undefined;

        if (field) {
          nextErrors[field] = issue.message;
        }
      });

      setFormErrors(nextErrors);
      return;
    }

    const validatedForm = result.data;
    const libraryFields = normalizeFormToLibrary(validatedForm);

    if (editingLibrary) {
      setLibraries((currentLibraries) =>
        currentLibraries.map((library) =>
          library.id === editingLibrary.id
            ? { ...library, ...libraryFields }
            : library,
        ),
      );
    } else {
      setLibraries((currentLibraries) => [
        {
          ...libraryFields,
          id: `${Date.now()}-${validatedForm.name
            .toLowerCase()
            .replace(/\s+/g, "-")}`,
        },
        ...currentLibraries,
      ]);
    }

    closeEditor();
  }

  function toggleFavorite(id: string) {
    setLibraries((currentLibraries) =>
      currentLibraries.map((library) =>
        library.id === id
          ? { ...library, favorite: !library.favorite }
          : library,
      ),
    );
  }

  function copyInstallCommand(library: LibraryItem) {
    void navigator.clipboard.writeText(library.installCommand);
    setCopiedId(library.id);
    window.setTimeout(() => setCopiedId(null), 1200);
  }

  function updateForm<Key extends keyof typeof form>(
    key: Key,
    value: (typeof form)[Key],
  ) {
    setForm((currentForm) => ({
      ...currentForm,
      [key]: value,
    }));
    setFormErrors((currentErrors) => {
      const nextErrors = { ...currentErrors };
      delete nextErrors[key];

      return nextErrors;
    });
  }

  function handleDelete() {
    if (!pendingDelete) {
      return;
    }

    setLibraries((currentLibraries) =>
      currentLibraries.filter((library) => library.id !== pendingDelete.id),
    );
    setPendingDelete(null);
  }

  return (
    <div className="space-y-8 p-6 lg:p-12">
      <div className="rounded-3xl border border-[#45464d] bg-[#18181a] p-5 shadow-[0_18px_60px_rgb(0_0_0/0.18)]">
        <div className="flex flex-col gap-5 xl:flex-row xl:items-end xl:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#bec6e0]">
              Library Vault
            </p>
            <h1 className="mt-2 text-2xl font-bold tracking-normal text-[#e4e2e4]">
              代码库卡片
            </h1>
            <p className="mt-1 text-sm text-[#c6c6cd]">
              {activeSectionLabel} · 共 {libraries.length} 张卡片，当前显示{" "}
              {filteredLibraries.length} 张
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Select
              ariaLabel="选择排序方式"
              options={sortOptions}
              value={sortBy}
              onChange={(value) => {
                setSortBy(value);
                setPage(1);
              }}
            />
            <Button
              aria-pressed={favoriteOnly}
              variant={favoriteOnly ? "primary" : "secondary"}
              onClick={() => {
                setFavoriteOnly((currentValue) => !currentValue);
                setPage(1);
              }}
            >
              只看收藏
            </Button>
            <label className="relative w-full sm:w-96">
              <RiSearchLine
                aria-hidden="true"
                className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-[#c6c6cd]/60"
              />
              <input
                className="h-11 w-full rounded-xl border border-[#45464d] bg-[#0e0e10] pl-12 pr-4 text-sm text-[#e4e2e4] outline-none transition placeholder:text-[#c6c6cd]/35 focus:border-[#bec6e0] focus:ring-1 focus:ring-[#bec6e0]"
                placeholder="搜索名称、分类、描述或命令"
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setPage(1);
                }}
              />
            </label>

            <Button onClick={openCreate}>
              <RiAddLine aria-hidden="true" className="size-5" />
              创建卡片
            </Button>
          </div>
        </div>
        {copiedId ? (
          <p className="mt-4 text-sm font-semibold text-[#bec6e0]">
            安装命令已复制
          </p>
        ) : null}
      </div>

      <Dialog
        className="max-w-2xl"
        description={
          editingLibrary
            ? "更新代码库信息后保存，会同步到当前列表。"
            : "填写代码库信息后保存，会立即添加到当前卡片列表。"
        }
        open={dialogOpen}
        title={editingLibrary ? "编辑卡片" : "创建卡片"}
        onClose={closeEditor}
      >
        <div className="space-y-5">
          <div className="rounded-2xl border border-[#45464d]/80 bg-[#131315] p-4">
            <div className="mb-4">
              <p className="text-sm font-bold text-[#e4e2e4]">基础信息</p>
              <p className="mt-1 text-xs text-[#c6c6cd]">
                名称用于卡片标题，其余字段可后续继续完善。
              </p>
            </div>
            <div className="space-y-4">
              <div className="space-y-2">
                <FieldLabel required>所属导航</FieldLabel>
                <Select
                  ariaLabel="选择所属导航"
                  options={sectionOptions}
                  value={form.section}
                  onChange={(value) =>
                    updateForm("section", value as LibrarySection)
                  }
                />
                {formErrors.section ? (
                  <p className="text-xs text-[#ffb4ab]">
                    {formErrors.section}
                  </p>
                ) : null}
              </div>
              <label className="block space-y-2">
                <FieldLabel required>名称</FieldLabel>
                <input
                  className={formInputClassName}
                  placeholder="例如 React"
                  value={form.name}
                  onChange={(event) => updateForm("name", event.target.value)}
                />
                {formErrors.name ? (
                  <p className="text-xs text-[#ffb4ab]">{formErrors.name}</p>
                ) : null}
              </label>
              <label className="block space-y-2">
                <FieldLabel>描述</FieldLabel>
                <textarea
                  className="min-h-24 w-full rounded-xl border border-[#45464d] bg-[#0e0e10] px-4 py-3 text-sm text-[#e4e2e4] outline-none transition placeholder:text-[#c6c6cd]/35 focus:border-[#bec6e0] focus:ring-1 focus:ring-[#bec6e0]"
                  placeholder="用于构建用户界面的 JavaScript 库。"
                  value={form.description}
                  onChange={(event) =>
                    updateForm("description", event.target.value)
                  }
                />
                {formErrors.description ? (
                  <p className="text-xs text-[#ffb4ab]">
                    {formErrors.description}
                  </p>
                ) : null}
              </label>
            </div>
          </div>

          <div className="rounded-2xl border border-[#45464d]/80 bg-[#131315] p-4">
            <div className="mb-4">
              <p className="text-sm font-bold text-[#e4e2e4]">展示配置</p>
              <p className="mt-1 text-xs text-[#c6c6cd]">
                控制标签、图标、星标和安装命令。
              </p>
            </div>
            <div className="space-y-4">
              <label className="block space-y-2">
                <FieldLabel>分类</FieldLabel>
                <input
                  className={formInputClassName}
                  placeholder="UI Framework"
                  value={form.category}
                  onChange={(event) =>
                    updateForm("category", event.target.value)
                  }
                />
                {formErrors.category ? (
                  <p className="text-xs text-[#ffb4ab]">
                    {formErrors.category}
                  </p>
                ) : null}
              </label>
              <label className="block space-y-2">
                <FieldLabel>语言</FieldLabel>
                <input
                  className={formInputClassName}
                  placeholder="JS"
                  value={form.language}
                  onChange={(event) =>
                    updateForm("language", event.target.value)
                  }
                />
                {formErrors.language ? (
                  <p className="text-xs text-[#ffb4ab]">
                    {formErrors.language}
                  </p>
                ) : null}
              </label>
              <label className="block space-y-2">
                <FieldLabel>Stars</FieldLabel>
                <input
                  className={formInputClassName}
                  placeholder="215k"
                  value={form.stars}
                  onChange={(event) => updateForm("stars", event.target.value)}
                />
                {formErrors.stars ? (
                  <p className="text-xs text-[#ffb4ab]">{formErrors.stars}</p>
                ) : null}
              </label>
              <label className="block space-y-2">
                <FieldLabel>安装命令</FieldLabel>
                <input
                  className={formInputClassName}
                  placeholder="npm install react"
                  value={form.installCommand}
                  onChange={(event) =>
                    updateForm("installCommand", event.target.value)
                  }
                />
                {formErrors.installCommand ? (
                  <p className="text-xs text-[#ffb4ab]">
                    {formErrors.installCommand}
                  </p>
                ) : null}
              </label>
              <div className="space-y-2">
                <FieldLabel>图标</FieldLabel>
                <Select
                  ariaLabel="选择卡片图标"
                  options={iconOptions}
                  value={form.icon}
                  onChange={(value) =>
                    updateForm("icon", value as LibraryItem["icon"])
                  }
                />
              </div>
              <label className="flex items-center justify-between gap-4 rounded-xl border border-[#45464d] bg-[#0e0e10] px-4 py-3">
                <FieldLabel>加入收藏</FieldLabel>
                <input
                  checked={form.favorite}
                  className="size-4 accent-[#bec6e0]"
                  type="checkbox"
                  onChange={(event) =>
                    updateForm("favorite", event.target.checked)
                  }
                />
              </label>
              <label className="block space-y-2">
                <FieldLabel>图标颜色</FieldLabel>
                <input
                  className={formInputClassName}
                  placeholder="#61dafb"
                  value={form.iconColor}
                  onChange={(event) =>
                    updateForm("iconColor", event.target.value)
                  }
                />
                {formErrors.iconColor ? (
                  <p className="text-xs text-[#ffb4ab]">
                    {formErrors.iconColor}
                  </p>
                ) : null}
              </label>
            </div>
          </div>
        </div>
        <div className="mt-6 flex justify-end gap-3 border-t border-[#45464d]/70 pt-5">
          <Button
            variant="secondary"
            onClick={closeEditor}
          >
            取消
          </Button>
          <Button onClick={handleSave}>保存卡片</Button>
        </div>
      </Dialog>

      {filteredLibraries.length > 0 ? (
        <LibraryGrid className="grid gap-6 lg:grid-cols-2 2xl:grid-cols-4">
          {pagedLibraries.map((library) => (
            <LibraryCard
              key={library.id}
              {...library}
              onCopy={() => copyInstallCommand(library)}
              onDelete={() => setPendingDelete(library)}
              onEdit={() => openEdit(library)}
              onToggleFavorite={() => toggleFavorite(library.id)}
            />
          ))}
        </LibraryGrid>
      ) : (
        <div className="rounded-3xl border border-[#45464d] bg-[#1b1b1d] p-10 text-center text-[#c6c6cd]">
          当前导航下没有找到匹配的卡片。
        </div>
      )}

      <Pagination
        page={currentPage}
        pageSize={pageSize}
        total={filteredLibraries.length}
        onPageChange={setPage}
        onPageSizeChange={setPageSize}
      />
      <DeleteConfirmDialog
        description={
          pendingDelete
            ? `即将删除「${pendingDelete.name}」，删除后无法恢复。`
            : undefined
        }
        open={Boolean(pendingDelete)}
        onCancel={() => setPendingDelete(null)}
        onConfirm={handleDelete}
      />
    </div>
  );
}
