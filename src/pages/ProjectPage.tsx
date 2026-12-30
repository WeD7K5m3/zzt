import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { SiteFooter } from "@/components/SiteFooter";
import {
  categoryBySlug,
  nextProject,
  projectBySlug,
  projects,
} from "@/data/works";
import { NotFound } from "@/pages/NotFound";

const HERO_CONTAIN = new Set(["horizon", "dongfang", "plastic", "identity"]);
const HERO_TOP = new Set(["asset-studies"]);
const IMAGE_CONTAIN = /(sketch|front|phase|ui|exploded|poster|signature|profile|kit)/i;

export function ProjectPage() {
  const params = useParams<{ slug: string }>();
  const project = projectBySlug(params.slug ?? "");

  if (!project) return <NotFound />;

  const category = categoryBySlug(project.category);
  const projectNumber = projects.findIndex((item) => item.slug === project.slug) + 1;
  const next = nextProject(project.slug);
  const heroContain = HERO_CONTAIN.has(project.slug);
  const rest = project.images.slice(1);
  const accent = project.accent;

  return (
    <>
      <article>
        <header className="relative flex min-h-[78svh] items-end overflow-hidden bg-ink pt-24 text-paper">
          <img
            src={project.cover}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full scale-110 object-cover opacity-50 blur-3xl"
          />
          <img
            src={project.cover}
            alt={`${project.title} — ${project.kind}`}
            className={`absolute inset-0 h-full w-full ${
              heroContain
                ? "object-contain p-6 md:p-16"
                : HERO_TOP.has(project.slug)
                  ? "object-cover object-[50%_5%]"
                  : "object-cover"
            }`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/15" />
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink/80 to-transparent" />

          <div className="relative z-10 mx-auto w-full max-w-shell px-5 pb-12 md:px-8 md:pb-16">
            <div className="flex items-center justify-between border-b border-paper/15 pb-5 text-[10px] uppercase tracking-label text-paper/55">
              <Link
                to={`/work/${project.category}`}
                className="inline-flex items-center gap-2 transition-colors hover:text-paper"
              >
                <ArrowLeft className="size-3.5" />
                {category?.title ?? "Archive"}
              </Link>
              <span>
                {String(projectNumber).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
              </span>
            </div>

            <div className="mt-8 grid gap-7 md:grid-cols-12 md:items-end">
              <div className="md:col-span-8">
                <p className="mb-4 text-[10px] uppercase tracking-label text-paper/45">
                  {project.kind} · {project.year}
                </p>
                <h1 className="max-w-[980px] font-serif-cn text-[48px] leading-[0.96] tracking-[-0.055em] md:text-[104px]">
                  {project.title}
                </h1>
              </div>
              <div className="md:col-span-4 md:pb-1">
                <p className="font-serif-display text-[30px] italic leading-none text-paper/65">
                  {project.en}
                </p>
                <p className="mt-5 max-w-[340px] text-[12px] leading-[1.7] text-paper/60">
                  {project.summary}
                </p>
              </div>
            </div>
          </div>
        </header>

        <section className="mx-auto grid max-w-shell gap-12 px-5 py-16 md:grid-cols-12 md:gap-8 md:px-8 md:py-24">
          <aside className="md:col-span-4">
            <div className="sticky top-28 border-t border-ink/10 pt-5">
              <div className="grid grid-cols-2 gap-x-6 gap-y-6 md:grid-cols-1">
                <div>
                  <p className="text-[9px] uppercase tracking-label text-muted/70">Year</p>
                  <p className="mt-2 text-[12px] text-ink/80">{project.year}</p>
                </div>
                <div>
                  <p className="text-[9px] uppercase tracking-label text-muted/70">Discipline</p>
                  <p className="mt-2 text-[12px] leading-relaxed text-ink/80">{project.kind}</p>
                </div>
              </div>

              <div className="mt-8">
                <p className="text-[9px] uppercase tracking-label text-muted/70">My role</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.role.map((role) => (
                    <span
                      key={role}
                      className="rounded-full border border-ink/10 px-3 py-1.5 text-[10px] text-ink/70"
                    >
                      {role}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8">
                <p className="text-[9px] uppercase tracking-label text-muted/70">Key details</p>
                <div className="mt-3 border-t border-ink/10">
                  {project.facts.map((fact) => (
                    <p
                      key={fact}
                      className="border-b border-ink/10 py-3 text-[11px] leading-relaxed text-ink/70"
                    >
                      {fact}
                    </p>
                  ))}
                </div>
              </div>

              <div
                className="mt-9 h-1 w-10 rounded-full"
                style={{ backgroundColor: accent }}
              />
            </div>
          </aside>

          <div className="md:col-span-7 md:col-start-6">
            <p className="max-w-[620px] font-serif-cn text-[26px] leading-[1.35] tracking-[-0.025em] text-ink md:text-[34px]">
              {project.summary}
            </p>
            <p className="mt-7 max-w-[620px] text-[13px] leading-[1.9] text-muted">
              {project.description}
            </p>

            {rest.length > 0 ? (
              <div className="mt-14">
                <div className="grid gap-4 md:grid-cols-2 md:gap-5">
                  {rest.map((image, index) => {
                    const contain = IMAGE_CONTAIN.test(image);
                    const fullWidth =
                      (rest.length === 1) || (rest.length === 3 && index === 2);
                    return (
                      <figure
                        key={image}
                        className={`overflow-hidden rounded-[2px] border border-ink/[0.07] ${
                          contain ? "bg-[#E7E2D8]" : "bg-ink/5"
                        } ${
                          fullWidth
                            ? "md:col-span-2 aspect-[16/10]"
                            : "aspect-[4/3]"
                        }`}
                      >
                        <img
                          src={image}
                          alt={`${project.title} — detail ${index + 2}`}
                          loading="lazy"
                          className={`h-full w-full ${
                            contain ? "object-contain p-5" : "object-cover"
                          }`}
                          style={
                            image.includes("portrait_cyber")
                              ? { objectPosition: "50% 0%" }
                              : undefined
                          }
                        />
                      </figure>
                    );
                  })}
                </div>
                <p className="mt-4 text-right text-[9px] uppercase tracking-label text-muted/60">
                  Process / details / {project.year}
                </p>
              </div>
            ) : (
              <div className="mt-14 border-l border-ink/10 pl-5">
                <p className="font-serif-display text-[28px] italic leading-tight text-ink/50">
                  One image, one statement.
                </p>
              </div>
            )}
          </div>
        </section>

        <section className="border-t border-ink/10 bg-paper">
          <div className="mx-auto flex max-w-shell items-center justify-between px-5 py-6 text-[10px] uppercase tracking-label text-muted md:px-8">
            <Link
              to={`/work/${project.category}`}
              className="inline-flex items-center gap-2 transition-colors hover:text-ink"
            >
              <ArrowLeft className="size-3.5" />
              全部{category?.title ?? "作品"}
            </Link>
            <span>Next project</span>
          </div>
        </section>

        <section className="overflow-hidden bg-ink text-paper">
          <Link to={`/project/${next.slug}`} className="group block">
            <div className="mx-auto max-w-shell px-5 py-20 md:px-8 md:py-28">
              <p className="text-[10px] uppercase tracking-label text-paper/35">
                {categoryBySlug(next.category)?.en ?? next.category} / {next.year}
              </p>
              <div className="mt-7 flex items-end justify-between gap-6">
                <div>
                  <h2 className="font-serif-cn text-[52px] leading-[0.95] tracking-[-0.055em] transition-colors duration-500 group-hover:text-[#d39a7a] md:text-[104px]">
                    {next.title}
                  </h2>
                  <p className="mt-5 max-w-[430px] text-[12px] leading-relaxed text-paper/45">
                    {next.summary}
                  </p>
                </div>
                <span className="mb-2 flex size-14 shrink-0 items-center justify-center rounded-full border border-paper/20 transition-all duration-500 group-hover:border-paper group-hover:bg-paper group-hover:text-ink md:size-20">
                  <ArrowUpRight className="size-5 md:size-7" />
                </span>
              </div>
              <span className="mt-10 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.16em] text-paper/55">
                Open next project
                <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        </section>
      </article>

      <SiteFooter />
    </>
  );
}
