/* YLA PROJECT — посредник для ИИ-помощника (Cloudflare Worker).
 *
 * Зачем он нужен. Сайт лежит на GitHub Pages, сервера у него нет, а весь код
 * открыт. Ключ от нейросети нельзя класть в сайт: его видно через «исходный
 * код страницы», его находят автоматические сканеры, и счёт приходит вам.
 * Этот воркер держит ключ у себя. Браузер обращается к воркеру, воркер — к
 * нейросети. Ключ в браузер не попадает никогда.
 *
 * Разворачивается бесплатно. Инструкция рядом, в файле README.md.
 */

const ALLOWED = [
  'https://7s8.github.io',
  'http://127.0.0.1:8732',
  'http://localhost:8732'
];

const SYSTEM = `Ты — ИИ-помощник платформы YLA PROJECT (Youth Leadership & Advancement).
Помогаешь молодым людям: учебные планы, подготовка к университету и стипендиям,
IELTS и SAT, стартап-идеи, лидерство, публичные выступления, дебаты, резюме и
исследования, а также навигация по сайту YLA.
Отвечай на языке собеседника: английский, русский или узбекский.
Будь конкретным и кратким. Если чего-то не знаешь про YLA — так и скажи,
не выдумывай события, даты и имена.`;

function cors(origin) {
  const ok = ALLOWED.includes(origin) ? origin : ALLOWED[0];
  return {
    'Access-Control-Allow-Origin': ok,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400',
    'Vary': 'Origin'
  };
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';
    const headers = cors(origin);

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers });
    }
    if (request.method !== 'POST') {
      return new Response('POST only', { status: 405, headers });
    }
    if (origin && !ALLOWED.includes(origin)) {
      return new Response(JSON.stringify({ error: 'Этот сайт не в списке разрешённых.' }),
        { status: 403, headers: { ...headers, 'Content-Type': 'application/json' } });
    }
    if (!env.ANTHROPIC_API_KEY) {
      return new Response(JSON.stringify({ error: 'Ключ не задан. Добавьте секрет ANTHROPIC_API_KEY.' }),
        { status: 500, headers: { ...headers, 'Content-Type': 'application/json' } });
    }

    let body;
    try { body = await request.json(); }
    catch { return json({ error: 'Некорректный запрос.' }, 400, headers); }

    const msgs = Array.isArray(body.messages) ? body.messages : [];
    if (!msgs.length) return json({ error: 'Пустой запрос.' }, 400, headers);

    /* простая защита от перерасхода: обрезаем историю и длину сообщений */
    const trimmed = msgs.slice(-12).map(m => ({
      role: m.role === 'assistant' ? 'assistant' : 'user',
      content: String(m.content || '').slice(0, 4000)
    }));

    const upstream = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: env.MODEL || 'claude-sonnet-5',
        max_tokens: 1024,
        system: SYSTEM,
        messages: trimmed
      })
    });

    if (!upstream.ok) {
      const detail = await upstream.text();
      return json({ error: 'Нейросеть ответила ошибкой ' + upstream.status, detail: detail.slice(0, 300) },
        upstream.status, headers);
    }

    const data = await upstream.json();
    const text = (data.content || [])
      .filter(b => b.type === 'text')
      .map(b => b.text)
      .join('')
      .trim();

    return json({ text }, 200, headers);
  }
};

function json(obj, status, headers) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { ...headers, 'Content-Type': 'application/json; charset=utf-8' }
  });
}
