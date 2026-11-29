import Image from "next/image";
import Link from "next/link";
import { pageMetadata, siteName } from "../../site-metadata";

const title = "ネイルサロン Instagramバナー";
const description = "架空のネイルサロンの季節キャンペーンを想定したInstagram投稿バナー。";
const banner = {
  url: "/images/salon-nail.webp",
  width: 1080,
  height: 1350,
  alt: "アイボリーの布に置いたシアーピンクのネイルの手元",
};

export const metadata = pageMetadata(`${title} | ${siteName}`, description, "/works/salon-nail", banner);

export default function SalonNailPage() {
  return (
    <main className="min-h-screen bg-[#F7F4F2] px-6 py-12 text-[#171717] md:px-16 md:py-24">
      <div className="mx-auto max-w-5xl">
        <Link href="/#works" className="inline-flex min-h-11 items-center text-[#7A5A3A] hover:underline focus-visible:underline">
          ← 制作実績へ戻る
        </Link>
        <p className="mb-4 mt-12 text-sm tracking-[0.3em] text-[#7A5A3A]">WORKS</p>
        <h1 className="mb-8 text-3xl leading-tight sm:text-5xl">{title}</h1>
        <figure className="mb-12 max-w-[640px]">
          <Image src={banner.url} alt={banner.alt} width={banner.width} height={banner.height}
            sizes="(min-width: 688px) 640px, calc(100vw - 48px)" className="h-auto w-full" />
          <figcaption className="mt-4 space-y-1 text-gray-700">
            <p>「透ける艶、指先にひとさじ。」</p>
            <p>mellow nail studio、季節のシアーネイル</p>
          </figcaption>
        </figure>
        <div className="max-w-2xl space-y-10 leading-8 text-gray-700">
          <section>
            <h2 className="mb-3 text-2xl text-[#7A5A3A]">制作概要</h2>
            <p>{description}Figmaで制作した1080×1350pxの自主制作サンプルです。写真素材はFigma AIで生成しました。</p>
          </section>
          <section>
            <h2 className="mb-3 text-2xl text-[#7A5A3A]">デザイン意図</h2>
            <p>アイボリーにダスティローズを添え、明朝体のコピーからシアーネイルの手元写真へ視線が流れるように構成しました。</p>
          </section>
        </div>
      </div>
    </main>
  );
}
