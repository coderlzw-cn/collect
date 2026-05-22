import {
  RiBookmarkFill,
  RiBookmarkLine,
  RiDeleteBin6Line,
  RiEditLine,
  RiFileCopyLine,
  RiJavascriptFill,
  RiNextjsFill,
  RiReactjsLine,
  RiStarFill,
  RiVuejsLine,
} from "@remixicon/react";

const libraryIcons = {
  next: RiNextjsFill,
  react: RiReactjsLine,
  vue: RiVuejsLine,
};

export type LibraryCardProps = {
  name: string;
  category: string;
  language: string;
  stars: string;
  description: string;
  favorite?: boolean;
  installCommand: string;
  icon: keyof typeof libraryIcons;
  iconColor: string;
  onCopy?: () => void;
  onDelete?: () => void;
  onEdit?: () => void;
  onToggleFavorite?: () => void;
};

export function LibraryCard({
  name,
  category,
  language,
  stars,
  description,
  favorite = false,
  installCommand,
  icon,
  iconColor,
  onCopy,
  onDelete,
  onEdit,
  onToggleFavorite,
}: LibraryCardProps) {
  const Icon = libraryIcons[icon];
  const FavoriteIcon = favorite ? RiBookmarkFill : RiBookmarkLine;

  return (
    <article
      className="relative h-full rounded-3xl p-px"
      data-library-card
      style={{
        background:
          "radial-gradient(420px circle at var(--card-glow-x, 50%) var(--card-glow-y, 50%), rgb(190 198 224 / var(--card-glow-opacity, 0)), rgb(98 164 255 / calc(var(--card-glow-opacity, 0) * 0.4)) 36%, transparent 70%), #45464d",
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-1 -z-10 rounded-3xl blur-xl"
        style={{
          background:
            "radial-gradient(360px circle at var(--card-glow-x, 50%) var(--card-glow-y, 50%), rgb(190 198 224 / calc(var(--card-glow-opacity, 0) * 0.26)), rgb(98 164 255 / calc(var(--card-glow-opacity, 0) * 0.14)) 42%, transparent 72%)",
        }}
      />
      <div className="relative flex h-full flex-col rounded-[calc(1.5rem-1px)] bg-[#18181a] p-5 shadow-[0_18px_60px_rgb(0_0_0/0.22)] md:p-6">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div className="flex min-w-0 items-center gap-4">
            <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-[#223034]">
              <div className="flex size-10 items-center justify-center rounded-xl bg-black">
                <Icon
                  aria-hidden="true"
                  className="size-6"
                  style={{ color: iconColor }}
                />
              </div>
            </div>

            <div className="min-w-0">
              <h2 className="truncate text-2xl font-bold tracking-normal text-[#e4e2e4]">
                {name}
              </h2>
              <div className="mt-2.5 flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-[#31507d] bg-[#183049] px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-[#62a4ff]">
                  {category}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#6b5b18] bg-[#2f2b12] px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-[#f7d416]">
                  <RiJavascriptFill aria-hidden="true" className="size-4" />
                  {language}
                </span>
              </div>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <div className="flex items-center gap-1.5 rounded-xl bg-[#0e0e10] px-2.5 py-2 text-sm font-semibold text-[#c6c6cd]">
              <RiStarFill aria-hidden="true" className="size-4" />
              <span>{stars}</span>
            </div>
            {onToggleFavorite ? (
              <button
                aria-label={favorite ? `取消收藏 ${name}` : `收藏 ${name}`}
                className="rounded-xl bg-[#0e0e10] p-2 text-[#c6c6cd] transition hover:bg-[#2a2a2b] hover:text-[#f7d416] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#bec6e0]"
                type="button"
                onClick={onToggleFavorite}
              >
                <FavoriteIcon
                  aria-hidden="true"
                  className="size-5"
                  style={favorite ? { color: "#f7d416" } : undefined}
                />
              </button>
            ) : null}
            {onEdit ? (
              <button
                aria-label={`编辑 ${name}`}
                className="rounded-xl bg-[#0e0e10] p-2 text-[#c6c6cd] transition hover:bg-[#2a2a2b] hover:text-[#e4e2e4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#bec6e0]"
                type="button"
                onClick={onEdit}
              >
                <RiEditLine aria-hidden="true" className="size-5" />
              </button>
            ) : null}
            {onDelete ? (
              <button
                aria-label={`删除 ${name}`}
                className="rounded-xl bg-[#0e0e10] p-2 text-[#c6c6cd] transition hover:bg-[#2a2a2b] hover:text-[#ffb4ab] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#bec6e0]"
                type="button"
                onClick={onDelete}
              >
                <RiDeleteBin6Line aria-hidden="true" className="size-5" />
              </button>
            ) : null}
          </div>
        </div>

        <p className="flex-1 text-sm leading-6 text-[#c6c6cd]">
          {description}
        </p>

        <div className="mt-7 flex items-center justify-between gap-4 rounded-2xl border border-[#45464d] bg-[#0e0e10] px-4 py-3">
          <code className="min-w-0 truncate font-mono text-sm tracking-normal text-[#c6c6cd]">
            {installCommand}
          </code>
          <button
            aria-label={`复制 ${name} 安装命令`}
            className="shrink-0 rounded-xl p-2 text-[#c6c6cd] transition hover:bg-[#2a2a2b] hover:text-[#e4e2e4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#bec6e0]"
            type="button"
            onClick={onCopy}
          >
            <RiFileCopyLine aria-hidden="true" className="size-5" />
          </button>
        </div>
      </div>
    </article>
  );
}
