const CORS = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Methods": "POST, OPTIONS", "Access-Control-Allow-Headers": "Content-Type" };
export default async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: CORS });
  if (req.method !== "POST") return new Response("Method Not Allowed", { status: 405, headers: CORS });
  const key = process.env.OPENAI_API_KEY;
  if (!key) return Response.json({ error: "مفتاح الذكاء الاصطناعي غير مضبوط في إعدادات Netlify." }, { status: 500, headers: CORS });
  try {
    const { text } = await req.json();
    if (!text || typeof text !== "string") return Response.json({ error: "لم يصل نص صالح للتحليل." }, { status: 400, headers: CORS });
    const prompt = `حلّل النص التالي بالعربية بدقة. التزم بما يدعمه النص، وميّز بوضوح بين ما يقوله المؤلف واستنتاجك. لا تخترع اقتباسات أو أدلة. أعد JSON فقط وفق البنية:
{"summary":"ملخص مركز","central_thesis":"الأطروحة المركزية","ideas":[{"title":"عنوان الفكرة","explanation":"شرح واضح","example":"مثال توضيحي من الحياة دون نسبته للمؤلف","evidence":"تلخيص موضع داعم من النص دون اختلاق اقتباس"}],"critique":[{"title":"محور النقد","analysis":"تحليل متوازن","limits":"حدود الفكرة وأسئلة تحتاج بحثاً"}],"practical_steps":[{"title":"تطبيق","action":"خطوة عملية","first_step":"بداية صغيرة قابلة للتنفيذ"}],"connections":[{"title":"صلة مفاهيمية","connection":"ربط داخلي بين أفكار النص أو مفهوم ذي صلة","caveat":"بيّن إن كان الربط استنتاجاً لا تصريحاً من المؤلف"}]}
استخرج 5 إلى 10 أفكار بحسب كثافة النص، و3 إلى 5 عناصر نقد وتطبيق وربط. النص:
${text}`;
    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: { "Authorization": `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "gpt-4.1-mini",
        input: [{ role: "user", content: [{ type: "input_text", text: prompt }] }],
        max_output_tokens: 5000
      })
    });
    const data = await response.json();
    if (!response.ok) return Response.json({ error: data.error?.message || "فشل طلب التحليل." }, { status: response.status, headers: CORS });
    const output = (data.output || []).flatMap(x => x.content || []).filter(x => x.type === "output_text").map(x => x.text).join("\n");
    const cleaned = output.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "");
    return Response.json(JSON.parse(cleaned), { headers: CORS });
  } catch (e) {
    return Response.json({ error: "تعذّر إكمال التحليل. تحقق من الإعدادات أو جرّب نصاً أقصر." }, { status: 500, headers: CORS });
  }
};