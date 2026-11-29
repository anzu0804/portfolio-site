import Image from "next/image";

export default function Hero() {
  return (
    <section id="top"
             className="max-w-7xl mx-auto px-5 pt-28 pb-16 md:px-16 md:py-32">

      <div className="grid lg:grid-cols-2 gap-10 lg:gap-20 items-center">

        <div>
          <p className="text-[#7A5A3A] dark:text-[#C8B299] tracking-[0.3em] text-sm mb-8">
            WEB DESIGNER
          </p>

          <h1 className="font-serif text-3xl leading-tight sm:text-4xl lg:text-5xl xl:text-6xl mb-8 md:mb-10">
            伝わるデザインで、
            <br />
            人と想いをつなぐ。
        </h1>

          <p className="text-gray-600 dark:text-gray-300 text-pretty leading-8 sm:leading-9 mb-12">
            見た目だけでなく、想いや価値が届くデザインを。
            <br className="hidden lg:block" />
            一つひとつのプロジェクトに向き合い、
            <br className="hidden lg:block" />
            あなたのビジョンをかたちにします。
          </p>

          <a
            href="#works"
            className="inline-block bg-[#6F5039] text-white px-8 py-4 hover:bg-[#76563D] hover:-translate-y-1 transition duration-300"
          >
            制作実績を見る →
          </a>
        </div>

        <div className="flex justify-center">
          <div className="relative aspect-[10/13] w-full max-w-[500px]">
            <Image
              src="/images/profile.jpg"
              alt="猫を抱くANZUのプロフィールイラスト"
              fill
              sizes="(min-width: 1280px) 500px, (min-width: 1024px) calc(50vw - 104px), (min-width: 540px) 500px, calc(100vw - 40px)"
              loading="eager"
              fetchPriority="high"
              className="object-cover"
            />
          </div>
        </div>

      </div>
    </section>
  );
}
