// Чат-виджет ИИ-ассистента EPS-Тренажёра (Этап 3, уровень «Хорошо»).
import { buildSystemPrompt, TEST_QUESTIONS } from "./assistant-prompt.js";

const L = {
  ru: {
    title: "Ассистент EPS-Тренажёра", hello: "Здравствуйте! Я помогу выбрать тариф и отвечу на вопросы о подготовке к EPS-TOPIK.",
    ph: "Ваш вопрос…", send: "Отправить", close: "Закрыть", demo: "Демо-режим: отвечает простой справочник, не ИИ.",
    chips: ["Сколько стоит?", "Что входит в «Месяц»?", "С чего начать подготовку?"],
    err: "Ассистент сейчас недоступен. Попробуйте позже или оставьте заявку в разделе «Тарифы».",
    limit: "Лимит сообщений в этом разговоре исчерпан. Обновите страницу, чтобы начать заново.",
    ai_note: "Отвечает ИИ (Gemini). Ответы могут быть неточными — цены и условия смотрите в «Тарифах».",
  },
  uz: {
    title: "EPS-Trenajyor yordamchisi", hello: "Assalomu alaykum! Tarif tanlashga yordam beraman va EPS-TOPIKga tayyorgarlik haqidagi savollarga javob beraman.",
    ph: "Savolingiz…", send: "Yuborish", close: "Yopish", demo: "Demo rejim: oddiy ma’lumotnoma javob beradi, sun’iy intellekt emas.",
    chips: ["Narxi qancha?", "«Oy» tarifiga nima kiradi?", "Tayyorgarlikni nimadan boshlash kerak?"],
    err: "Yordamchi hozir ishlamayapti. Keyinroq urinib ko‘ring yoki «Tariflar» bo‘limida ariza qoldiring.",
    limit: "Bu suhbatdagi xabarlar limiti tugadi. Qaytadan boshlash uchun sahifani yangilang.",
    ai_note: "Sun’iy intellekt (Gemini) javob beradi. Javoblar noaniq bo‘lishi mumkin — narx va shartlarni «Tariflar»da ko‘ring.",
  },
};
const MAX_MSG = 20, MAX_LEN = 500;
const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
// Ответ модели — только текст: экранируем, затем разрешаем **жирный** и переносы строк.
const md = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/\n/g, "<br>");

export function mountAssistant(getCtx) {
  const fab = document.getElementById("fab"), box = document.getElementById("chat");
  let chat = null, chatKey = "", count = 0, busy = false;
  const ctxKey = (c) => [c.lang, c.profile?.name, c.plan?.plan].join("|");

  async function ensureChat() {
    const c = getCtx();
    if (chat && chatKey === ctxKey(c)) return chat;
    chatKey = ctxKey(c); count = 0;
    chat = await c.api.createChat(buildSystemPrompt({ lang: c.lang, name: c.profile?.name, plan: c.plan?.plan, until: c.plan?.until }));
    return chat;
  }
  function draw() {
    const c = getCtx(), t = L[c.lang] || L.ru;
    box.innerHTML = `<style>
      .chat{display:flex;flex-direction:column;max-height:min(560px,calc(100vh - 120px));padding:0;overflow:hidden}
      .ch-h{background:var(--navy);color:#fff;padding:14px 16px;display:flex;justify-content:space-between;align-items:center;gap:8px}
      .ch-h b{font-family:Montserrat,sans-serif}.ch-x{background:transparent;border:0;color:#fff;font-size:22px;min-width:44px;min-height:44px;cursor:pointer}
      .ch-log{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:10px;background:var(--sand)}
      .m{max-width:88%;padding:10px 12px;border-radius:14px;font-size:15px;line-height:1.45;overflow-wrap:anywhere}
      .m.bot{background:#fff;align-self:flex-start;border-bottom-left-radius:4px}.m.me{background:var(--navy);color:#fff;align-self:flex-end;border-bottom-right-radius:4px}
      .m.sys{background:var(--coralbg);font-size:13px;align-self:stretch;max-width:none}
      .chips{display:flex;gap:6px;flex-wrap:wrap;padding:0 14px 10px;background:var(--sand)}
      .chip{border:1.5px solid var(--navy);background:#fff;color:var(--navy);border-radius:99px;padding:6px 12px;font-size:14px;cursor:pointer;min-height:36px}
      .ch-f{display:flex;gap:8px;padding:10px;border-top:1px solid var(--line);background:#fff}.ch-f input{min-height:44px}
      .ch-n{font-size:12px;color:var(--gray);padding:0 14px 8px;background:var(--sand)}
    </style>
    <div class="ch-h"><b>${t.title}</b><button class="ch-x" id="ch-x" aria-label="${t.close}">×</button></div>
    <div class="ch-log" id="ch-log" aria-live="polite"><div class="m bot">${esc(t.hello)}</div></div>
    <div class="chips" id="ch-chips">${t.chips.map((x) => `<button class="chip">${esc(x)}</button>`).join("")}</div>
    <p class="ch-n" id="ch-n">${c.api?.mode === "demo" ? t.demo : t.ai_note}</p>
    <form class="ch-f" id="ch-f"><input id="ch-in" maxlength="${MAX_LEN}" placeholder="${t.ph}" aria-label="${t.ph}" autocomplete="off"><button class="btn" id="ch-send">${t.send}</button></form>`;
    box.querySelector("#ch-x").onclick = toggle;
    box.querySelectorAll(".chip").forEach((b) => (b.onclick = () => ask(b.textContent)));
    box.querySelector("#ch-f").addEventListener("submit", (e) => { e.preventDefault(); const i = box.querySelector("#ch-in"); const v = i.value.trim(); if (v) { i.value = ""; ask(v); } });
  }
  function add(cls, html) {
    const log = box.querySelector("#ch-log"); const d = document.createElement("div");
    d.className = "m " + cls; d.innerHTML = html; log.appendChild(d); log.scrollTop = log.scrollHeight; return d;
  }
  async function ask(text) {
    if (busy) return;
    const t = L[getCtx().lang] || L.ru;
    if (count >= MAX_MSG) { add("sys", esc(t.limit)); return; }
    busy = true; count++;
    box.querySelector("#ch-chips").hidden = true;
    add("me", esc(text.slice(0, MAX_LEN)));
    const out = add("bot", "…");
    try {
      const c = await ensureChat(); let acc = "";
      for await (const part of c.send(text.slice(0, MAX_LEN))) { acc += part; out.innerHTML = md(acc); box.querySelector("#ch-log").scrollTop = 1e9; }
      if (!acc) out.innerHTML = esc(t.err);
    } catch (e) { console.error(e); out.className = "m sys"; out.textContent = t.err; chat = null; }
    busy = false;
  }
  function toggle() {
    const open = box.hidden;
    box.hidden = !open; fab.setAttribute("aria-expanded", String(open));
    if (open) { draw(); chat = null; box.querySelector("#ch-in")?.focus(); }
  }
  fab.onclick = toggle;
}

// Прогон 10 проверочных вопросов (каждый — в новом разговоре), для журнала Этапа 3.
export async function runAssistantTests(api, lang, onRow) {
  const rows = [];
  for (const [i, item] of TEST_QUESTIONS.entries()) {
    let answer = "";
    for (let round = 0; round < 2; round++) {   // если все попытки не удались — ещё один заход через 10 секунд
      answer = "";
      try {
        const chat = await api.createChat(buildSystemPrompt({ lang, name: "Тест", plan: "free" }));
        for await (const p of chat.send(item.q)) answer += p;
        break;
      } catch (e) {
        answer = "ОШИБКА: " + (e.message || e);
        if (round === 0) await new Promise((r) => setTimeout(r, 10000));
      }
    }
    const row = { n: i + 1, q: item.q, expect: item.expect, answer: answer.trim() };
    rows.push(row); onRow?.(row);
    if (i < TEST_QUESTIONS.length - 1) await new Promise((r) => setTimeout(r, 4000)); // пауза, чтобы не перегружать бесплатный лимит
  }
  return rows;
}
export { TEST_QUESTIONS };
