
import Link from "next/link";
import Image from "next/image";

import { pageMetadata, siteName } from "../../site-metadata";

export const metadata = pageMetadata(
  `ANZU KNIT STUDIO | ${siteName}`,
  "架空の猫用品ブランドのLP制作事例。Figmaで制作したPC版・スマホ版のデザインと企画意図を紹介します。",
  "/works/anzu-knit-studio",
  {
    url: "/images/thumbnail-anzu-knit.png",
    width: 1200,
    height: 750,
    alt: "ANZU KNIT STUDIOのランディングページのサムネイル",
  },
);

export default function AnzuKnitStudioPage() {
  return (
    <main className="min-h-screen bg-[#F7F4F2] text-[#171717] px-6 py-16 md:px-16 md:py-24">
      <div className="mx-auto max-w-5xl">
        <Link href="/#works" className="text-[#7A5A3A] hover:underline">
          ← 制作実績へ戻る
        </Link>

        <p className="mt-12 mb-4 text-sm tracking-[0.3em] text-[#7A5A3A]">
          WORKS
        </p>

        <h1 className="mb-6 text-3xl md:text-5xl">
          ANZU KNIT STUDIO
        </h1>

        <p className="mb-12 text-gray-600">
          猫用品ショップのLPデザイン｜自主制作
        </p>

<section className="mb-20">
  <h2 className="mb-6 text-2xl text-[#554338]">
    完成デザイン
  </h2>

  <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
    {/* PC版 */}
    <div>
      <h3 className="mb-4 text-lg text-[#7A5A3A]">
        Desktop｜1440px
      </h3>

      <Image
        src="/images/anzu-knit-desktop.png"
        alt="ANZU KNIT STUDIOのPC版LPデザイン全体"
        width={1440}
        height={3000}
        loading="eager"
        fetchPriority="high"
        sizes="(min-width: 1152px) 661px, (min-width: 768px) calc((100vw - 160px) * 0.667), calc(100vw - 48px)"
        className="h-auto w-full rounded-lg border border-[#E8DED4]"
      />
    </div>

    {/* スマホ版 */}
    <div>
      <h3 className="mb-4 text-lg text-[#7A5A3A]">
        Mobile｜375px
      </h3>

      <Image
        src="/images/anzu-knit-mobile.png"
        alt="ANZU KNIT STUDIOのスマホ版LPデザイン全体"
        width={375}
        height={3280}
        sizes="(min-width: 1152px) 331px, (min-width: 768px) calc((100vw - 160px) * 0.333), calc(100vw - 48px)"
        className="h-auto w-full rounded-lg border border-[#E8DED4]"
      />
    </div>
  </div>
</section>


<section className="space-y-12 text-gray-700 leading-8">

  <div>
    <h2 className="mb-4 text-2xl text-[#554338]">
      制作概要
    </h2>
    <p>
      架空の猫用品ブランド「ANZU KNIT STUDIO」を
      想定したEC向けランディングページのデザインです。
      猫用の手編み帽子や首輪などを扱うショップとして、
      商品の魅力とブランドの世界観が伝わる
      デザインを目指しました。
    </p>
  </div>

  <div>
    <h2 className="mb-4 text-2xl text-[#554338]">
      ターゲット
    </h2>
    <p>
      猫との暮らしを楽しむ20〜40代の方や、
      ナチュラルで上品なハンドメイド用品を
      好む方を想定しています。
    </p>
  </div>

  <div>
    <h2 className="mb-4 text-2xl text-[#554338]">
      デザイン意図
    </h2>
    <p>
      アイボリー・クリーム・ブラウンを基調に、
      手編みのぬくもりや優しい雰囲気を表現しました。
      明朝体の見出しと余白を活かしたレイアウトで、
      ナチュラルかつ上品な印象を目指しています。
    </p>
    <p className="mt-4">
      商品写真を大きく配置し、
      猫用品の素材感や着用イメージが伝わるように
      工夫しました。
      また、商品紹介から購入ボタンへ自然に
      読み進められる構成を意識しました。
    </p>
  </div>

  <div>
    <h2 className="mb-4 text-2xl text-[#554338]">
      担当範囲・使用ツール
    </h2>
    <p>
      担当範囲：ブランド企画 / LP構成 /
      ワイヤーフレーム / PC・スマホデザイン
    </p>
    <p>
      使用ツール：Figma / AI画像生成
    </p>
    <p className="mt-3 text-sm text-gray-600">
      ※ 架空ブランドの自主制作です。
      商品写真にはAI生成画像を使用しています。
    </p>
  </div>

</section>

      </div>
    </main>
  );
}
