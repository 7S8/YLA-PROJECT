/* YLA PROJECT — ИИ-помощник на собственном ключе посетителя.

   Сайт статический, общего ключа у него нет и быть не может: он лежал бы в
   открытом коде. Поэтому каждый подключает свой бесплатный ключ Google AI
   Studio. Ключ хранится только в браузере того, кто его ввёл, и уходит
   только на серверы Google. YLA его не видит и ни за что не платит.

   Получить ключ: https://aistudio.google.com/apikey — бесплатно, за минуту.
*/
(function () {
'use strict';

var KEY = 'yla-ai-key';
var MODEL = 'gemini-2.0-flash';
var ENDPOINT = 'https://generativelanguage.googleapis.com/v1beta/models/';

var SYSTEM = [
  'Ты — ИИ-помощник платформы YLA PROJECT (Youth Leadership & Advancement).',
  'Помогаешь молодым людям: учебные планы, подготовка к университету и стипендиям,',
  'IELTS и SAT, стартап-идеи, лидерство, публичные выступления, дебаты, резюме,',
  'исследования и навигация по сайту YLA.',
  'Отвечай на языке собеседника: английском, русском или узбекском.',
  'Будь конкретным и кратким. Если чего-то не знаешь про YLA — скажи прямо,',
  'не выдумывай события, даты и имена.'
].join(' ');

function getKey() { try { return localStorage.getItem(KEY) || ''; } catch (e) { return ''; } }
function setKey(v) { try { v ? localStorage.setItem(KEY, v) : localStorage.removeItem(KEY); } catch (e) {} }

/* messages: [{role:'user'|'assistant', content:'...'}] -> текст ответа */
function send(messages) {
  var key = getKey();
  if (!key) return Promise.reject(new Error('no-key'));

  var contents = (messages || [])
    .filter(function (m) { return m && m.content && m.content !== '…'; })
    .slice(-16)
    .map(function (m) {
      return {
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: String(m.content).slice(0, 4000) }]
      };
    });
  if (!contents.length) return Promise.reject(new Error('empty'));

  return fetch(ENDPOINT + MODEL + ':generateContent?key=' + encodeURIComponent(key), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      system_instruction: { parts: [{ text: SYSTEM }] },
      contents: contents,
      generationConfig: { maxOutputTokens: 1024, temperature: 0.7 }
    })
  }).then(function (r) {
    return r.json().then(function (j) {
      if (!r.ok) {
        var msg = (j && j.error && j.error.message) || ('ошибка ' + r.status);
        if (r.status === 400 && /API key not valid/i.test(msg)) msg = 'bad-key';
        if (r.status === 403) msg = 'bad-key';
        if (r.status === 429) msg = 'rate';
        throw new Error(msg);
      }
      var c = j && j.candidates && j.candidates[0];
      var parts = (c && c.content && c.content.parts) || [];
      var text = parts.map(function (p) { return p.text || ''; }).join('').trim();
      if (!text) throw new Error('empty-answer');
      return text;
    });
  });
}

/* быстрая проверка ключа при подключении */
function check() {
  return send([{ role: 'user', content: 'Ответь одним словом: привет' }])
    .then(function () { return { ok: true }; })
    .catch(function (e) { return { ok: false, why: e.message }; });
}

window.YLA_AI = {
  hasKey: function () { return !!getKey(); },
  setKey: setKey,
  clearKey: function () { setKey(''); },
  send: send,
  check: check,
  keyUrl: 'https://aistudio.google.com/apikey'
};

})();
