const emailPattern = /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)+$/i;
const maxBodyBytes = 32 * 1024;

function error(message: string, status: number) {
  return Response.json({ message }, { status });
}

export async function POST(request: Request) {
  if (request.headers.get("sec-fetch-site") === "cross-site") {
    return error("このフォームから送信してください。", 403);
  }

  const contentType = request.headers.get("content-type")?.split(";")[0].trim();
  if (contentType !== "application/json" || !request.body) {
    return error("送信形式が正しくありません。", 415);
  }

  let data: Record<string, unknown>;
  try {
    const reader = request.body.getReader();
    const decoder = new TextDecoder("utf-8", { fatal: true });
    let bytes = 0;
    let body = "";
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > maxBodyBytes) {
        await reader.cancel();
        return error("送信内容が長すぎます。", 413);
      }
      body += decoder.decode(value, { stream: true });
    }
    const parsed: unknown = JSON.parse(body + decoder.decode());
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return error("送信形式が正しくありません。", 400);
    }
    data = parsed as Record<string, unknown>;
  } catch {
    return error("送信形式が正しくありません。", 400);
  }

  if (data.website !== "") {
    return error("フォームを再読み込みしてからお試しください。", 400);
  }

  const name = typeof data.name === "string" ? data.name.trim() : "";
  const email = typeof data.email === "string" ? data.email.trim() : "";
  const message = typeof data.message === "string" ? data.message.trim() : "";
  const submissionId = request.headers.get("idempotency-key") ?? "";
  if (!/^[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}$/i.test(submissionId)) {
    return error("送信形式が正しくありません。", 400);
  }
  if (!name || name.length > 100) {
    return error("お名前を100文字以内で入力してください。", 400);
  }
  if (email.length > 254 || !emailPattern.test(email)) {
    return error("メールアドレスを正しい形式で入力してください。", 400);
  }
  if (!message || message.length > 5000) {
    return error("メッセージを5000文字以内で入力してください。", 400);
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.CONTACT_FROM_EMAIL?.trim();
  const to = process.env.CONTACT_TO_EMAIL?.trim();
  if (!apiKey || !from || !to || !emailPattern.test(from) || !emailPattern.test(to)) {
    return error("現在、お問い合わせフォームはご利用いただけません。", 503);
  }

  const sendError = "送信を確認できませんでした。時間をおいて再度お試しください。";
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "Idempotency-Key": `contact/${submissionId}`,
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: "ANZU Portfolioへのお問い合わせ",
        text: `お名前: ${name}\nメールアドレス: ${email}\n\n${message}`,
      }),
      signal: AbortSignal.timeout(10_000),
    });

    if (response.ok) {
      const result = await response.json();
      if (typeof result?.id === "string" && result.id) {
        return Response.json({ ok: true });
      }
    }
  } catch {
    return error(sendError, 502);
  }
  return error(sendError, 502);
}
