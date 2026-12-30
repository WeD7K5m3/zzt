import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

export function SiteNav() {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const isHome = location.pathname === "/";
  const isProject = location.pathname.startsWith("/project/");
  const darkTop = isProject && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const goTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-500 ${
        scrolled
          ? "border-ink/[0.08] bg-paper/85 backdrop-blur-xl"
          : isProject
            ? "border-transparent bg-ink/45 backdrop-blur-md"
            : "border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[68px] max-w-shell items-center justify-between px-5 md:px-8">
        <Link to="/" onClick={() => isHome && goTop()} className="group flex items-baseline gap-3">
          <span
            className={`font-serif-display text-[26px] leading-none tracking-[-0.04em] transition-colors ${
              darkTop ? "text-paper" : "text-ink"
            }`}
          >
            ZZT
          </span>
          <span
            className={`text-[10px] uppercase tracking-label transition-colors group-hover:text-copper ${
              darkTop ? "text-paper/60" : "text-muted"
            }`}
          >
            张子腾
          </span>
        </Link>

        <nav
          className={`hidden items-center gap-8 text-[11px] uppercase tracking-[0.16em] md:flex ${
            darkTop ? "text-paper/65" : "text-muted"
          }`}
        >
          <Link
            to="/"
            onClick={() => isHome && goTop()}
            className={`transition-colors ${darkTop ? "hover:text-paper" : "hover:text-ink"}`}
          >
            首页
          </Link>
          {isHome ? (
            <a href="#work" className={`transition-colors ${darkTop ? "hover:text-paper" : "hover:text-ink"}`}>
              作品
            </a>
          ) : (
            <Link to="/#work" className={`transition-colors ${darkTop ? "hover:text-paper" : "hover:text-ink"}`}>
              作品
            </Link>
          )}
          {isHome ? (
            <a href="#about" className={`transition-colors ${darkTop ? "hover:text-paper" : "hover:text-ink"}`}>
              关于
            </a>
          ) : (
            <Link to="/#about" className={`transition-colors ${darkTop ? "hover:text-paper" : "hover:text-ink"}`}>
              关于
            </Link>
          )}
        </nav>

        <div className="flex items-center gap-5">
          <Link
            to="/#work"
            className={`text-[11px] uppercase tracking-[0.16em] transition-colors md:hidden ${
              darkTop ? "text-paper/65 hover:text-paper" : "text-muted hover:text-ink"
            }`}
          >
            作品
          </Link>
          <a
            href="mailto:zztfreddy@gmail.com"
            className={`inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] transition-colors hover:text-copper ${
              darkTop ? "text-paper" : "text-ink"
            }`}
          >
            联系
            <ArrowUpRight className="size-3.5" />
          </a>
        </div>
      </div>
    </header>
  );
}
