import Image from "next/image";
import Link from "next/link";

export default function Works() {
  return (
    <section
      aria-labelledby="works"
      className="max-w-7xl mx-auto px-6 py-32 md:px-16"
    >

<p className="text-[#7A5A3A] dark:text-[#C8B299] tracking-[0.3em] text-sm mb-4">
  WORKS
</p>


      <h2 id="works" tabIndex={-1} className="text-4xl sm:text-6xl mb-16">
        制作実績
      </h2>

      <div className="grid md:grid-cols-2 gap-8">

        <Link
  href="/works/exchange-banner"
  className="block bg-white text-[#171717] border border-[#E8DED4] rounded-xl overflow-hidden hover:-translate-y-2 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 transition duration-300 cursor-pointer"
>
          <div className="relative h-64">
            <Image
            src="/images/thumbnail-exchange.png"
            alt=""
            fill
            sizes="(min-width: 1280px) 560px, (min-width: 768px) calc(50vw - 80px), calc(100vw - 48px)"
            className="object-cover"
          />
</div>

          <div className="p-6">
            <p className="text-xs text-[#7A5A3A] mb-2">
              バナーデザイン
            </p>

            <h3 className="text-2xl mb-4">
              Webデザイナー交流会バナー
            </h3>

            <p className="text-gray-600">
              女性Webデザイナー向け交流会の
              告知バナー制作。
            </p>
          </div>
        </Link>

<Link
  href="/works/portfolio-site"
  className="block bg-white text-[#171717] border border-[#E8DED4] rounded-xl overflow-hidden hover:-translate-y-2 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 transition duration-300 cursor-pointer"
>
   <div className="relative h-64">
            <Image
            src="/images/thumbnail-portfolio.png"
            alt=""
            fill
            sizes="(min-width: 1280px) 560px, (min-width: 768px) calc(50vw - 80px), calc(100vw - 48px)"
            className="object-cover"
          />
</div>

  <div className="p-6">
    <p className="text-xs text-[#7A5A3A] mb-2">Webサイト制作</p>
    <h3 className="text-2xl mb-4">ポートフォリオサイト</h3>
    <p className="text-gray-600">
      Next.jsで制作した自身のポートフォリオサイト。
    </p>
  </div>
</Link>

        <div className="bg-white text-[#171717]">

<div className="h-64 bg-[#F0E5D8] flex flex-col items-center justify-center gap-3">
  <span className="text-4xl text-[#9A7654]" aria-hidden="true">
    ✦
  </span>
  <p className="text-sm tracking-widest text-[#7A5A3A]">
    IN DEVELOPMENT
  </p>
  <p className="text-xs text-[#7A5A3A]">
    制作画像は準備中
  </p>
</div>


          <div className="p-6">
            <p className="text-xs text-[#7A5A3A] mb-2">
              UIデザイン
            </p>

            <h3 className="text-2xl mb-4">
              シフト作成システム
            </h3>


<span className="inline-block mb-4 rounded-full bg-[#F0E5D8] px-3 py-1 text-xs font-medium text-[#7A5A3A]">
  開発中
</span>


<p className="text-gray-600 leading-7">
  病棟の勤務表作成を効率化するためのWebアプリ。<br />
  スタッフ管理や勤務条件の設定などを備えた
  シフト自動作成システムを開発中です。
</p>

          </div>
        </div>


<Link
  href="/works/anzu-knit-studio"
  className="block bg-white text-[#171717] border border-[#E8DED4] rounded-xl overflow-hidden hover:-translate-y-2 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 transition duration-300"
>
  <div className="relative h-64">
    <Image
      src="/images/thumbnail-anzu-knit.png"
      alt=""
      fill
      sizes="(min-width: 1280px) 560px, (min-width: 768px) calc(50vw - 80px), calc(100vw - 48px)"
      className="object-cover"
    />
  </div>

  <div className="p-6">
    <p className="text-xs text-[#7A5A3A] mb-2">
      LPデザイン・自主制作
    </p>

    <h3 className="text-2xl mb-4">
      ANZU KNIT STUDIO
    </h3>

    <p className="text-gray-600 leading-7">
      架空の猫用品ブランドを想定した
      ハンドメイドショップのLPデザイン。
      FigmaでPC・スマホ版を制作しました。
    </p>
  </div>
</Link>


        <Link
          href="/works/night-cafe-instagram"
          className="block overflow-hidden rounded-xl border border-[#E8DED4] bg-white text-[#171717] transition duration-300 hover:-translate-y-2 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          <div className="relative h-64 bg-[#F7F4F2]">
            <Image
              src="/images/thumbnail-night-cafe-works.webp"
              alt=""
              loading="eager"
              fill
              sizes="(min-width: 1280px) 560px, (min-width: 768px) calc(50vw - 80px), calc(100vw - 48px)"
              className="object-contain"
            />
          </div>
          <div className="p-6">
            <p className="mb-2 text-xs text-[#7A5A3A]">バナーデザイン</p>
            <h3 className="mb-4 text-2xl">夜カフェ Instagram投稿バナー</h3>
            <p className="leading-7 text-gray-600">仕事帰りに立ち寄りたくなる夜カフェのInstagram投稿バナー。クラウドワークスのテスト制作です。</p>
          </div>
        </Link>

        <Link
          href="/works/salon-nail"
          className="block overflow-hidden rounded-xl border border-[#E8DED4] bg-white text-[#171717] transition duration-300 hover:-translate-y-2 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          <div className="relative h-64 bg-[#F7F4F2]">
            <Image src="/images/salon-nail.webp" alt="" fill sizes="205px" className="object-contain" />
          </div>
          <div className="p-6">
            <p className="mb-2 text-xs text-[#7A5A3A]">バナーデザイン・自主制作</p>
            <h3 className="mb-4 text-2xl">ネイルサロン Instagramバナー</h3>
            <p className="leading-7 text-gray-600">架空のネイルサロンの季節キャンペーンを想定したInstagram投稿バナー。</p>
          </div>
        </Link>

        <Link
          href="/works/salon-lash"
          className="block overflow-hidden rounded-xl border border-[#E8DED4] bg-white text-[#171717] transition duration-300 hover:-translate-y-2 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          <div className="relative h-64 bg-[#F7F4F2]">
            <Image src="/images/salon-lash.webp" alt="" fill sizes="205px" className="object-contain" />
          </div>
          <div className="p-6">
            <p className="mb-2 text-xs text-[#7A5A3A]">バナーデザイン・自主制作</p>
            <h3 className="mb-4 text-2xl">まつ毛サロン Instagramバナー</h3>
            <p className="leading-7 text-gray-600">架空のまつ毛サロンの新メニューを想定したInstagram投稿バナー。</p>
          </div>
        </Link>

      </div>
    </section>

  );
}
