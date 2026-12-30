import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { SiteFooter } from "@/components/SiteFooter";

export function NotFound() {
  return (
    <>
      <main className="flex min-h-[78svh] flex-col items-center justify-center px-6 pt-24 text-center">
        <p className="text-[10px] uppercase tracking-label text-muted">404 / Not found</p>
        <h1 className="mt-6 font-serif-cn text-[64px] leading-[0.95] tracking-[-0.06em] md:text-[100px]">
          这一页，
          <br />
          还没被画出来。
        </h1>
        <Link
          to="/"
          className="mt-10 inline-flex items-center gap-2 rounded-full border border-ink/15 px-5 py-3 text-[10px] uppercase tracking-[0.16em] text-ink transition-colors hover:bg-ink hover:text-paper"
        >
          <ArrowLeft className="size-3.5" />
          回到首页
        </Link>
      </main>
      <SiteFooter />
    </>
  );
}
