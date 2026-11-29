import Image from "next/image";
import Link from "next/link";
import { pageMetadata, siteName } from "../../site-metadata";

const title = "夜カフェ Instagram投稿バナー";
const banner = {
  url: "/images/night_cafe_instagram_1080.png",
  width: 1080,
  height: 1080,
  alt: "ランプが灯る夜のカフェ店内を背景にしたInstagram投稿バナー",
};

export const metadata = pageMetadata(
  `${title} | ${siteName}`,
  "仕事帰りに立ち寄りたくなる夜カフェをテーマにしたInstagram投稿バナー。クラウドワークスのテスト制作として納品した1080×1080pxの作品です。",
  "/works/night-cafe-instagram",
  banner,
);

export default function NightCafeInstagramPage() {
  return (
    <main className="min-h-screen bg-[#F7F4F2] px-6 py-12 text-[#171717] md:px-16 md:py-24">
      <div className="mx-auto max-w-5xl">
        <Link href="/#works" className="inline-flex min-h-11 items-center text-[#7A5A3A] hover:underline focus-visible:underline">
          ← 制作実績へ戻る
        </Link>

        <p className="mb-4 mt-12 text-sm tracking-[0.3em] text-[#7A5A3A]">WORKS</p>
        <h1 className="mb-8 text-3xl leading-tight sm:text-5xl">{title}</h1>

        <figure className="mb-12 max-w-[640px]">
          <Image
            src={banner.url}
            alt={banner.alt}
            width={banner.width}
            height={banner.height}
            sizes="(min-width: 688px) 640px, calc(100vw - 48px)"
            className="h-auto w-full"
          />
          <figcaption className="mt-4 space-y-1 text-gray-700">
            <p>「帰る前に、ひとやすみ。」</p>
            <p>「忙しい毎日に、小さなご褒美を。」</p>
          </figcaption>
        </figure>

        <div className="max-w-2xl space-y-10 leading-8 text-gray-700">
          <section>
            <h2 className="mb-3 text-2xl text-[#7A5A3A]">制作概要</h2>
            <p>仕事帰りに立ち寄りたくなる夜カフェをテーマに、Instagram投稿の1枚目に使う正方形のバナーを制作しました。</p>
            <dl className="mt-4">
              <div className="flex flex-wrap gap-x-4">
                <dt className="font-semibold">制作区分</dt>
                <dd>クラウドワークスのテスト制作</dd>
              </div>
              <div className="flex flex-wrap gap-x-4">
                <dt className="font-semibold">サイズ</dt>
                <dd>1080×1080px</dd>
              </div>
            </dl>
          </section>

          <section>
            <h2 className="mb-3 text-2xl text-[#7A5A3A]">デザイン意図</h2>
            <p>暗い窓辺とランプの暖かな光を対比させ、仕事を終えたあとに一息つける、静かな夜カフェの雰囲気を表現しました。</p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl text-[#7A5A3A]">工夫したポイント</h2>
            <ul className="list-disc space-y-2 pl-6">
              <li>左のランプと右のコピーで画面のバランスを取り、明るい照明と文字が重ならないように配置。</li>
              <li>メインコピーを2行に分け、サブコピーとの文字サイズの差で読む順序をつけました。</li>
            </ul>
          </section>
        </div>
      </div>
    </main>
  );
}
