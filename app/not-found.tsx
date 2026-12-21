import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="container py-24 md:py-32">
      <div className="max-w-xl border-2 border-[#0e0e0e] bg-white p-8 sm:p-10">
        <div className="flex items-center gap-3">
          <span className="swiss-index">404</span>
          <span className="swiss-kicker">PAGE NOT FOUND</span>
        </div>
        <h1 className="font-display mt-4 text-3xl font-bold tracking-[-0.03em] text-[#0e0e0e] sm:text-4xl">
          お探しのページが見つかりませんでした
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-[var(--ink-muted)]">
          URL が変更されたか、ページが削除された可能性があります。トップページまたは Works 一覧からご覧ください。
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className="btn-primary min-h-[44px]">
            <ArrowLeft className="h-4 w-4" />
            <span>トップページへ戻る</span>
          </Link>
          <Link href="/works" className="btn-secondary min-h-[44px]">
            <span>作品一覧を見る</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
