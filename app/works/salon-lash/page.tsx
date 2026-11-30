import Image from "next/image";
import WorkDetail from "../../../components/WorkDetail";
import { pageMetadata, siteName } from "../../site-metadata";

const title = "まつ毛サロン Instagramバナー";
const description = "架空のまつ毛サロンの新メニューを想定したInstagram投稿バナー。";
const banner = {
  url: "/images/salon-lash.webp",
  width: 1080,
  height: 1350,
  alt: "自然なまつ毛の流れが見える片目のクローズアップ",
};

export const metadata = pageMetadata(`${title} | ${siteName}`, description, "/works/salon-lash", banner);

export default function SalonLashPage() {
  return (
    <WorkDetail title={title} category="架空のまつ毛サロンの自主制作" tools="Figma" imageCredit="写真素材はFigma AIで生成">
        <figure className="mb-12 max-w-[640px]">
          <Image src={banner.url} alt={banner.alt} width={banner.width} height={banner.height}
            sizes="(min-width: 688px) 640px, calc(100vw - 48px)" className="h-auto w-full" />
          <figcaption className="mt-4 space-y-1 text-gray-700">
            <p>「まつ毛に、静かな余韻。」</p>
            <p>lune lash room、新メニュー「ナチュラルラッシュ」</p>
          </figcaption>
        </figure>
        <div className="max-w-2xl space-y-10 leading-8 text-gray-700">
          <section>
            <h2 className="mb-3 text-2xl text-[#7A5A3A]">制作概要</h2>
            <p>{description}1080×1350pxの自主制作サンプルです。</p>
          </section>
          <section>
            <h2 className="mb-3 text-2xl text-[#7A5A3A]">デザイン意図</h2>
            <p>グレージュとミュートラベンダーを使い、左のコピーと右の縦長写真を分けて、メニューとまつ毛の質感がそれぞれ伝わるように構成しました。</p>
          </section>
        </div>
    </WorkDetail>
  );
}
