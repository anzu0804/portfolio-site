import Header from "../components/Header";
import Hero from "../components/Hero";
import About from "../components/About";
import Works from "../components/Works";
import Process from "../components/Process";
import Skills from "../components/Skills";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import { pageMetadata, siteName } from "./site-metadata";

export const metadata = pageMetadata(
  siteName,
  "Webデザイナー・インフラエンジニア ANZUのポートフォリオ。Webサイトやバナーの制作実績、使用ツール、制作の流れをご紹介します。",
  "/",
);

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Works />
        <Process />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}