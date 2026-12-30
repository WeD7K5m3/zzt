import { Link, useParams, useSearchParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { CardStack } from "@/components/ui/card-stack";
import { SiteFooter } from "@/components/SiteFooter";
import { Reveal } from "@/components/Reveal";
import { useViewportWidth } from "@/hooks/useViewport";
import { categories, categoryBySlug, projectsOf } from "@/data/works";
import { NotFound } from "@/pages/NotFound";

export function CategoryPage() {
  const params = useParams<{ category: string }>();
  const [searchParams] = useSearchParams();
  const viewport = useViewportWidth();
  const category = categoryBySlug(params.category ?? "");

  if (!category) return <NotFound />;

  const items = projectsOf(category.slug);
  const initialProject = searchParams.get("project");
  const initialIndex = Math.max(
    0,
    items.findIndex((project) => project.slug === initialProject),
  );
  const categoryIndex = categories.findIndex((item) => item.slug === category.slug);
  const nextCategory = categories[(categoryIndex + 1) % categories.length]!;
  const accent = items[0]?.accent ?? "#b05b3b";

  const cardWidth =
    viewport < 390 ? 268 : viewport < 640 ? 306 : viewport < 1024 ? 450 : 556;
  const cardHeight = viewport < 640 ? 382 : 420;

  const stackItems = items.map((project) => ({
    id: project.slug,
    title: project.title,
    description: project.summary,
    imageSrc: project.cover,
    imagePosition: project.slug === "asset-studies" ? "50% 8%" : undefined,
    href: `/project/${project.slug}`,
    tag: `${project.kind} · ${project.year}`,
  }));

  return (
    <>
      <main className="bg-paper">
        <section className="mx-auto max-w-shell px-5 pb-10 pt-28 md:px-8 md:pb-14 md:pt-36">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-muted transition-colors hover:text-ink"
          >
            <ArrowLeft className="size-3.5" />
            返回首页
          </Link>

          <div className="mt-10 flex items-center justify-between border-b border-ink/10 pb-5 text-[10px] uppercase tracking-label text-muted">
            <span>
              Archive {category.index} / 05
            </span>
            <span>
              {items.length} {items.length === 1 ? "Project" : "Projects"}
            </span>
          </div>

          <div className="relative grid gap-8 py-9 md:grid-cols-12 md:items-end md:py-12">
            <div className="pointer-events-none absolute -left-3 top-16 -z-0 select-none font-serif-display text-[28vw] leading-none text-ink/[0.035] md:text-[18vw]">
              {category.index}
            </div>
            <div className="relative z-10 md:col-span-8">
              <h1 className="font-serif-cn text-[62px] leading-[0.92] tracking-[-0.06em] md:text-[116px]">
                {category.title}
              </h1>
            </div>
            <div className="relative z-10 md:col-span-4 md:pb-1">
              <p className="font-serif-display text-[32px] italic leading-none text-copper">
                {category.en}
              </p>
              <p className="mt-5 max-w-[330px] text-[12px] leading-[1.75] text-muted">
                {category.description}
              </p>
            </div>
          </div>
        </section>

        <section
          className="card-stack-stage relative overflow-hidden border-y border-ink/10 py-8 md:py-12"
          style={{
            background: `radial-gradient(60% 85% at 50% 0%, ${accent}18, transparent 68%)`,
          }}
        >
          <div className="mx-auto mb-2 flex max-w-shell flex-col gap-1 px-5 text-[8px] uppercase tracking-label text-muted md:flex-row md:items-center md:justify-between md:px-8 md:text-[9px]">
            <span>Selected work / drag to rotate</span>
            <span>Swipe to browse · tap to open</span>
          </div>
          <div className="mx-auto max-w-shell overflow-hidden px-2 md:px-8">
            <CardStack
              key={category.slug}
              items={stackItems}
              initialIndex={initialIndex}
              maxVisible={viewport < 768 ? 3 : 5}
              cardWidth={cardWidth}
              cardHeight={cardHeight}
              overlap={0.42}
              spreadDeg={viewport < 640 ? 25 : 34}
              activeLiftPx={viewport < 640 ? 12 : 22}
              activeScale={1.02}
              inactiveScale={0.94}
              depthPx={viewport < 640 ? 80 : 140}
              autoAdvance={false}
              pauseOnHover
              showDots
              className="mt-4"
            />
          </div>
          <div className="mx-auto mt-1 flex max-w-shell items-center justify-between px-5 text-[9px] uppercase tracking-[0.16em] text-muted/70 md:px-8">
            <span>← / →</span>
            <span>Drag or swipe</span>
          </div>
        </section>

        <section className="mx-auto max-w-shell px-5 pb-20 pt-16 md:px-8 md:pb-28 md:pt-20">
          <div className="flex items-end justify-between gap-6 border-b border-ink/10 pb-5">
            <p className="text-[10px] uppercase tracking-label text-muted">
              Project index
            </p>
            <p className="text-[10px] uppercase tracking-label text-muted">
              {category.en}
            </p>
          </div>

          <div>
            {items.map((project, index) => (
              <Link
                key={project.slug}
                to={`/project/${project.slug}`}
                className="group grid grid-cols-12 items-center gap-3 border-b border-ink/10 py-6 transition-colors hover:bg-ink/[0.025] md:gap-5 md:py-7"
              >
                <span className="col-span-1 pl-1 text-[10px] tabular-nums text-muted/60">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="col-span-7 font-serif-cn text-[24px] leading-tight tracking-[-0.03em] transition-transform duration-500 group-hover:translate-x-1 md:col-span-5 md:text-[32px]">
                  {project.title}
                </span>
                <span className="hidden md:col-span-4 md:block text-[10px] uppercase tracking-[0.12em] text-muted">
                  {project.kind}
                </span>
                <span className="col-span-4 flex items-center justify-end gap-3 text-[10px] uppercase tracking-[0.14em] text-muted">
                  {project.year}
                  <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-copper" />
                </span>
              </Link>
            ))}
          </div>

          <Reveal className="mt-16">
            <Link
              to={`/work/${nextCategory.slug}`}
              className="group flex items-center justify-between gap-6 border-t border-ink/10 pt-8"
            >
              <div>
                <p className="mb-2 text-[10px] uppercase tracking-label text-muted">
                  Next archive
                </p>
                <p className="font-serif-cn text-[32px] leading-tight tracking-[-0.04em] transition-colors group-hover:text-copper md:text-[44px]">
                  {nextCategory.title}
                </p>
              </div>
              <span className="flex size-12 shrink-0 items-center justify-center rounded-full border border-ink/15 transition-all duration-300 group-hover:border-ink group-hover:bg-ink group-hover:text-paper">
                <ArrowRight className="size-4" />
              </span>
            </Link>
          </Reveal>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
