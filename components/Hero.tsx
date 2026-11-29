import Image from "next/image";

export default function Hero() {
  return (
    <section id="top"
             className="max-w-7xl mx-auto px-6 py-32 md:px-16">
                
      <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">

        <div>
          <p className="text-[#7A5A3A] dark:text-[#C8B299] tracking-[0.3em] text-sm mb-8">
            WEB DESIGNER
          </p>

          <h1 className="text-3xl min-[375px]:text-4xl leading-tight sm:text-6xl mb-10 font-serif">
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
            className="inline-block bg-[#6F5039] text-white px-8 py-8 sm:px-16 hover:bg-[#76563D] hover:-translate-y-1 transition duration-300"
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
              sizes="(min-width: 1280px) 500px, (min-width: 768px) calc(50vw - 104px), calc(100vw - 48px)"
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