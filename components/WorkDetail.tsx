import type { ReactNode } from "react";

type WorkDetailProps = {
  title: string;
  category: string;
  tools?: string;
  imageCredit?: string;
  children: ReactNode;
};

export default function WorkDetail({ title, category, tools, imageCredit, children }: WorkDetailProps) {
  return (
    <main className="min-h-screen bg-[#F7F4F2] px-6 py-12 text-[#171717] md:px-16 md:py-24">
      <div className="mx-auto max-w-5xl">
        {/* Native navigation keeps the fragment out of Next.js's route cache. */}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a
          href="/#works"
          className="inline-flex min-h-11 items-center rounded-sm text-[#7A5A3A] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7A5A3A]"
        >
          ← 制作実績へ戻る
        </a>

        <header className="mb-10 mt-12">
          <p className="mb-4 text-sm tracking-[0.3em] text-[#7A5A3A]">WORKS</p>
          <h1 className="mb-5 text-3xl leading-tight sm:text-5xl">{title}</h1>
          <dl className="grid gap-1 text-sm leading-6 text-gray-700">
            <div className="flex flex-wrap gap-x-3">
              <dt className="font-semibold">制作区分</dt>
              <dd>{category}</dd>
            </div>
            {tools && (
              <div className="flex flex-wrap gap-x-3">
                <dt className="font-semibold">使用ツール・技術</dt>
                <dd>{tools}</dd>
              </div>
            )}
            {imageCredit && (
              <div className="flex flex-wrap gap-x-3">
                <dt className="font-semibold">画像クレジット</dt>
                <dd>{imageCredit}</dd>
              </div>
            )}
          </dl>
        </header>
        {children}
      </div>
    </main>
  );
}
