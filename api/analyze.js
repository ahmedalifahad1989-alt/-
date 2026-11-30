// Vercel Serverless Function — نفس منطق وظيفة Netlify
// المفتاح يُضبط في Vercel: Settings > Environment Variables > OPENAI_API_KEY
export const config = { maxDuration: 60 };

const PROMPT = (text) => `حلّل النص التالي بالعربية بدقة. التزم بما يدعمه النص، وميّز بوضوح بين ما يقوله المؤلف واستنتاجك. لا تخترع اقتباسات أو أدلة. أعد JSON فقط وفق البنية:
{"summary":"ملخص مركز","central_thesis":"الأطروحة المركزية","ideas":[{"title":"عنوان الفكرة","explanation":"شرح واضح","example":"مثال توضيحي من الحياة دون نسبته للمؤلف","evidence":"تلخيص موضع داعم من النص دون اختلاق اقتباس"}],"critique":[{"title":"محور النقد","analysis":"تحليل متوازن","limits":"حدود الفكرة وأسئلة تحتاج بحثاً"}],"practical_steps":[{"title":"تطبيق","action":"خطوة عملية","first_step":"بداية صغيرة قابلة للتنفيذ"}],"connections":[{"title":"صلة مفاهيمية","connection":"ربط داخلي بين أفكار النص أو مفهوم ذي صلة","caveat":"بيّن إن كان الربط استنتاجاً لا تصريحاً من المؤلف"}]}
استخرج 5 إلى 10 أفكار بحسب كثافة النص، و3 إلى 5 عناصر نقد وتطبيق وربط. النص:
${text}`;

function cors(res) {
  // يسمح لتطبيق الهاتف/نسخة GitHub Pages باستدعاء الواجهة. قيّد ALLOWED_ORIGIN لاحقاً إن أردت.
  res.setHeader("Access-Control-Allow-Origin", process.env.ALLOWED_ORIGIN || "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
}

export default async function handler(req, res) {
  cors(res);
  if (req.method === "OPTIONS") return res.status(204).end();
  if (req.method !== "POST") return res.status(405).json({ error: "Method Not Allowed" });

  const key = process.env.OPENAI_API_KEY;
  if (!key) return res.status(500).json({ error: "مفتاح الذكاء الاصطناعي غير مضبوط في إعدادات الاستضافة." });

  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body) : req.body;
    const text = body && body.text;
    if (!text || typeof text !== "string") return res.status(400).json({ error: "لم يصل نص صالح للتحليل." });

    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
        input: [{ role: "user", content: [{ type: "input_text", text: PROMPT(text.slice(0, 90000)) }] }],
        max_output_tokens: 5000,
      }),
    });
    const data = await response.json();
    if (!response.ok) return res.status(response.status).json({ error: data.error?.message || "فشل طلب التحليل." });

    const output = (data.output || [])
      .flatMap((x) => x.content || [])
      .filter((x) => x.type === "output_text")
      .map((x) => x.text)
      .join("\n");
    const cleaned = output.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "");
    return res.status(200).json(JSON.parse(cleaned));
  } catch (e) {
    return res.status(500).json({ error: "تعذّر إكمال التحليل. تحقق من الإعدادات أو جرّب نصاً أقصر." });
  }
}
