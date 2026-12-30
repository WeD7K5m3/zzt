import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-ink text-paper">
      <div className="pointer-events-none absolute -right-32 -top-48 size-[520px] rounded-full bg-copper/20 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-52 left-1/4 size-[420px] rounded-full bg-[#58708a]/15 blur-[120px]" />

      <div className="relative mx-auto max-w-shell px-5 py-20 md:px-8 md:py-28">
        <div className="grid gap-14 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-7">
            <p className="text-[10px] uppercase tracking-label text-paper/40">Open to a conversation</p>
            <h2 className="mt-6 max-w-[620px] font-serif-cn text-[40px] leading-[1.08] tracking-[-0.04em] md:text-[64px]">
              下一件作品，
              <br />
              从一次<span className="italic text-[#d39a7a]">对话</span>开始。
            </h2>
            <p className="mt-8 max-w-[430px] text-sm leading-relaxed text-paper/55">
              视觉设计、AIGC 内容、新媒体运营或一次跨领域的合作——欢迎把想法发来。
            </p>
          </div>

          <div className="md:col-span-5 md:justify-self-end md:pt-9">
            <a
              href="mailto:zztfreddy@gmail.com"
              className="group inline-flex flex-col items-start border-b border-paper/25 pb-2 font-serif-display text-2xl italic tracking-[-0.01em] text-paper transition-colors hover:border-paper md:text-[32px]"
            >
              zztfreddy@gmail.com
              <span className="mt-2 inline-flex items-center gap-2 font-sans text-[10px] not-italic uppercase tracking-label text-paper/40 transition-colors group-hover:text-paper/70">
                Write a letter
                <ArrowUpRight className="size-3.5" />
              </span>
            </a>

            <div className="mt-10 flex flex-wrap gap-x-10 gap-y-4 text-[11px] leading-loose tracking-[0.04em] text-paper/50">
              <div>
                <p className="text-paper/30">Phone</p>
                <a href="tel:+8613661584327" className="transition-colors hover:text-paper">
                  136 6158 4327
                </a>
              </div>
              <div>
                <p className="text-paper/30">Location</p>
                <p>上海 / 中国</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-4 border-t border-paper/10 pt-7 text-[10px] uppercase tracking-[0.16em] text-paper/30 md:flex-row md:items-center md:justify-between">
          <p>© 2026 张子腾</p>
          <p>Portfolio 2024—2026 · Shanghai</p>
          <Link to="/" className="transition-colors hover:text-paper/65">
            Back to top ↑
          </Link>
        </div>
      </div>
    </footer>
  );
}
