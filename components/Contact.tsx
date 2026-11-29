"use client";

import { useRef, useState, type FormEvent } from "react";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [notice, setNotice] = useState("");
  const pending = useRef(false);
  const lastAttempt = useRef<{ body: string; id: string } | null>(null);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current) return;

    const form = event.currentTarget;
    const fields = new FormData(form);
    const body = JSON.stringify({
      name: String(fields.get("name") ?? "").trim(),
      email: String(fields.get("email") ?? "").trim(),
      message: String(fields.get("message") ?? "").trim(),
      website: fields.get("website"),
    });

    pending.current = true;
    setStatus("sending");
    setNotice("送信中です。");
    const fallback = "送信を確認できませんでした。時間をおいて再度お試しください。";

    try {
      if (lastAttempt.current?.body !== body) {
        lastAttempt.current = { body, id: crypto.randomUUID() };
      }
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Idempotency-Key": lastAttempt.current.id,
        },
        body,
      });
      const result = await response.json();

      if (!response.ok || result?.ok !== true) {
        setStatus("error");
        setNotice(typeof result?.message === "string" ? result.message : fallback);
        return;
      }

      form.reset();
      lastAttempt.current = null;
      setStatus("success");
      setNotice("お問い合わせを受け付けました。ありがとうございます。");
    } catch {
      setStatus("error");
      setNotice(fallback);
    } finally {
      pending.current = false;
    }
  }

  return (
    <section 
        id="contact"
        className="max-w-7xl mx-auto px-6 md:px-16 py-32">
      
      <div className="grid md:grid-cols-2 gap-20">

        <div>
          <p className="text-[#7A5A3A] dark:text-[#C8B299] tracking-[0.3em] text-sm mb-4">
            CONTACT
          </p>

          <h2 className="text-4xl sm:text-6xl mb-10">
            お問い合わせ
          </h2>

          <p className="text-gray-600 dark:text-gray-300 leading-10">
            お仕事のご依頼・ご相談は、
            以下のフォームよりお気軽にどうぞ。
            <br />
            2営業日以内にご返信いたします。
          </p>

          <div className="mt-12 space-y-4">
            <div className="flex gap-8 border-b pb-4">
              <span className="text-[#7A5A3A] dark:text-[#C8B299]">
                対応エリア
              </span>
              <span>
                全国（オンライン対応可）
              </span>
            </div>

            <div className="flex gap-8 border-b pb-4">
              <span className="text-[#7A5A3A] dark:text-[#C8B299]">
                稼働状況
              </span>
              <span>
                ご相談ください
              </span>
            </div>
          </div>
        </div>

        <form action="/api/contact" method="post" onSubmit={submit} className="space-y-4">
          <fieldset disabled={status === "sending"} className="min-w-0 space-y-8">
            <div>
              <label htmlFor="contact-name" className="block mb-2">
                お名前
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                maxLength={100}
                className="w-full border-b p-3 outline-none"
              />
            </div>

            <div>
              <label htmlFor="contact-email" className="block mb-2">
                メールアドレス
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                maxLength={254}
                className="w-full border-b p-3 outline-none"
              />
            </div>

            <div>
              <label htmlFor="contact-message" className="block mb-2">
                メッセージ
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                maxLength={5000}
                rows={5}
                className="w-full border-b p-3 outline-none resize-none"
              />
            </div>

            <div hidden>
              <label>
                この項目は空欄にしてください
                <input type="text" name="website" autoComplete="off" tabIndex={-1} />
              </label>
            </div>

            <button
              type="submit"
              className="bg-[#6F5039] text-white px-12 py-4 disabled:opacity-60"
            >
              {status === "sending" ? "送信中…" : "送信する"}
            </button>
          </fieldset>
          <p role="status" className={status === "error" ? "text-red-700 dark:text-red-300" : "text-gray-700 dark:text-gray-300"}>
            {notice}
          </p>
        </form>

      </div>
    </section>
  );
}