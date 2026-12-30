import { useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import GlassFolder from "@/components/ui/glass-folder-cards";
import ScrollMorphHero from "@/components/ui/scroll-morph-hero";
import { SiteFooter } from "@/components/SiteFooter";
import { Reveal } from "@/components/Reveal";
import { useViewportWidth } from "@/hooks/useViewport";
import { categories, projectsOf, type Category } from "@/data/works";

const marqueeItems = [
  "Product Semantics",
  "AIGC Visual",
  "Photography",
  "Motion Graphics",
  "UE5 / VR",
  "Editorial Design",
  "New Media",
];

function FolderCard({ category, index }: { category: Category; index: number }) {
  const navigate = useNavigate();
  const viewport = useViewportWidth();
  const timer = useRef<number | undefined>(undefined);
  const items = projectsOf(category.slug);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const width =
    viewport < 640
      ? Math.min(330, viewport - 56)
      : viewport < 1024
        ? 300
        : viewport < 1280
          ? 322
          : 352;

  const goCategory = () => {
    window.clearTimeout(timer.current);
    navigate(`/work/${category.slug}`);
  };

  const files = items.slice(0, 3).map((project) => ({
    name: project.title,
    meta: `${project.year} · ${project.kind.split("/")[0].trim()}`,
    image: project.cover,
    href: `/project/${project.slug}`,
  }));

  return (
    <Reveal delay={index * 0.07} className="group flex flex-col items-center">
      <div className="relative">
        <GlassFolder
          label={category.title}
          meta={`${items.length} 件作品`}
          tone={category.tone}
          image={category.cover}
          seed={index * 17 + 5}
          files={files}
          action="more"
          menu={[{ label: "打开档案", onSelect: goCategory }]}
          onOpenChange={(open) => {
            window.clearTimeout(timer.current);
            if (!open) return;
            // Let the glass lean and the files rise before leaving the threshold.
            timer.current = window.setTimeout(goCategory, 480);
          }}
          onFileSelect={(file) => {
            if (!file.href) return;
            window.clearTimeout(timer.current);
            navigate(file.href);
          }}
          appear
          appearDelay={180 + index * 110}
          width={width}
        />
      </div>

      <div className="mt-4 w-full max-w-[352px] px-2">
        <div className="flex items-center justify-between border-b border-ink/10 pb-3 text-[9px] uppercase tracking-label text-muted">
          <span>
            {category.index} / 05
          </span>
          <span>{category.en}</span>
        </div>
        <p className="mt-4 min-h-[48px] text-[12px] leading-relaxed text-muted">{category.description}</p>
        <Link
          to={`/work/${category.slug}`}
          className="mt-4 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.16em] text-ink underline decoration-ink/20 underline-offset-[5px] transition-colors hover:text-copper hover:decoration-copper"
        >
          打开档案
          <ArrowUpRight className="size-3" />
        </Link>
      </div>
    </Reveal>
  );
}

export function Home() {
  const location = useLocation();

  useEffect(() => {
    if (!location.hash) return;
    const id = location.hash.replace("#", "");
    const timeout = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 260);
    return () => window.clearTimeout(timeout);
  }, [location.hash]);

  return (
    <>
      <section id="top" className="relative h-[100svh] min-h-[720px] w-full bg-[#F7F6F2]">
        <ScrollMorphHero />
        <div className="pointer-events-none absolute left-5 top-1/2 hidden -translate-y-1/2 -rotate-90 text-[9px] uppercase tracking-[0.35em] text-muted/70 xl:block">
          Zhang Ziteng · 2024—2026
        </div>
        <div className="pointer-events-none absolute bottom-8 left-5 hidden text-[9px] uppercase tracking-[0.22em] text-muted/60 md:block">
          Shanghai / 31.23° N
        </div>
      </section>

      <div className="overflow-hidden border-y border-ink/10 bg-paper py-4">
        <div className="flex w-max animate-marquee items-center gap-8 pr-8 text-[9px] uppercase tracking-[0.28em] text-muted">
          {[...marqueeItems, ...marqueeItems, ...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={`${item}-${i}`} className="inline-flex items-center gap-8">
              {item}
              <span className="size-1 rounded-full bg-copper/70" />
            </span>
          ))}
        </div>
      </div>

      <section id="work" className="scroll-mt-20 py-24 md:py-32">
        <div className="mx-auto max-w-shell px-5 md:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-8 border-b border-ink/10 pb-9 md:flex-row md:items-end">
              <div>
                <p className="mb-5 text-[10px] uppercase tracking-label text-muted">01 / Selected archive</p>
                <h2 className="max-w-[760px] font-serif-cn text-[42px] leading-[1.08] tracking-[-0.045em] md:text-[64px]">
                  五本档案，
                  <br />
                  十四件<span className="italic text-copper">作品。</span>
                </h2>
              </div>
              <p className="max-w-[285px] text-[12px] leading-relaxed text-muted">
                点击文件夹，打开一个分类。每一本里都装着从草图、结构到最终呈现的过程。
              </p>
            </div>
          </Reveal>

          <div className="mt-10 flex flex-wrap justify-center gap-x-7 gap-y-12 md:mt-14 lg:gap-x-10 xl:gap-x-12">
            {categories.map((category, index) => (
              <FolderCard key={category.slug} category={category} index={index} />
            ))}
          </div>

          <Reveal className="mt-16 flex flex-col items-center gap-4 text-center">
            <p className="text-[10px] uppercase tracking-label text-muted">
              Hover to lean · Click to open · More to browse
            </p>
            <a
              href="#about"
              className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-muted transition-colors hover:text-ink"
            >
              继续了解
              <ArrowDownRight className="size-3.5" />
            </a>
          </Reveal>
        </div>
      </section>

      <section id="about" className="scroll-mt-20 overflow-hidden bg-ink text-paper">
        <div className="mx-auto max-w-shell px-5 py-24 md:px-8 md:py-32">
          <div className="grid gap-16 md:grid-cols-12 md:gap-10">
            <Reveal className="md:col-span-6">
              <p className="mb-6 text-[10px] uppercase tracking-label text-paper/35">02 / About</p>
              <h2 className="max-w-[560px] font-serif-cn text-[44px] leading-[1.06] tracking-[-0.045em] md:text-[64px]">
                艺术是方法，
                <br />
                技术是<span className="italic text-[#d39a7a]">材料。</span>
              </h2>
              <p className="mt-9 max-w-[430px] text-sm leading-[1.75] text-paper/55">
                张子腾，上海建桥学院艺术与科技专业 2028 届。从绘画、书法与摄影出发，
                把平面、产品、三维场景与生成式影像放进同一条工作流；也持续在校园媒体里，
                练习如何让内容被更多人看见。
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-[10px] uppercase tracking-[0.16em] text-paper/40">
                <span>上海 / 中国</span>
                <span className="h-px w-7 bg-paper/20" />
                <span>可实习 / 欢迎合作</span>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="md:col-span-6 md:pl-8">
              <div className="grid grid-cols-2 gap-x-8 gap-y-10 border-t border-paper/10 pt-8">
                {[
                  { value: "370", label: "2026 年度推文", note: "公众号内容" },
                  { value: "64", label: "年度视频", note: "拍摄与剪辑" },
                  { value: "8.8", label: "万阅读量", note: "全年累计" },
                  { value: "4,517", label: "关注者", note: "持续增长" },
                ].map((stat) => (
                  <div key={stat.label}>
                    <div className="font-serif-display text-[54px] leading-none tracking-[-0.04em] text-paper md:text-[68px]">
                      {stat.value}
                    </div>
                    <p className="mt-3 text-[11px] text-paper/75">{stat.label}</p>
                    <p className="mt-1 text-[9px] uppercase tracking-[0.14em] text-paper/30">{stat.note}</p>
                  </div>
                ))}
              </div>

              <div className="mt-14 border-t border-paper/10 pt-7">
                <p className="mb-4 text-[10px] uppercase tracking-label text-paper/35">Capabilities</p>
                <div className="flex flex-wrap gap-2">
                  {["品牌与版式", "产品语义", "UE5 场景", "AIGC 工作流", "摄影", "新媒体运营"].map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-paper/15 px-3 py-1.5 text-[10px] tracking-[0.04em] text-paper/55"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <SiteFooter />
    </>
  );
}
