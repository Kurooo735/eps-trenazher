// EPS-Тренажёр — логика интерфейса. Экраны Э1–Э12 из PRD.
import { createApi, normalizePhone, PRICES } from "./data.js";
import { SEED } from "./seed.js";
import { mountAssistant, runAssistantTests } from "./assistant.js";

// ------------------------------------------------------------ тексты (ru / uz)
const T = {
  ru: {
    loading: "Загрузка…", demo: "Демо-режим: данные хранятся только в этом браузере. Чтобы включить настоящую базу, заполните firebase-config.js (см. инструкцию).",
    resetDemo: "Сбросить демо-данные",
    nav_cab: "Кабинет", nav_topics: "Тесты", nav_exam: "Пробный экзамен", nav_words: "Словарь", nav_plans: "Тарифы", nav_profile: "Профиль", nav_admin: "Админ",
    hero_t: "Каждый день — шаг к 합격", hero_p: "Онлайн-тренажёр для подготовки к экзамену EPS-TOPIK: тесты в формате экзамена, объяснения на узбекском и русском, словарь производства и статистика прогресса.",
    start_free: "Начать бесплатно", have_acc: "У меня есть аккаунт",
    fact: "сдали EPS-TOPIK в 2026 году — 1 878 из 6 468 пришедших на экзамен", fact_src: "Источник: Агентство по миграции РУз, gov.uz",
    b1t: "Тесты как на экзамене", b1p: "Чтение и аудирование, объяснение каждого ответа.",
    b2t: "Лексика производства", b2p: "Безопасность, инструменты, цех, общение с бригадиром.",
    b3t: "Видно, что подтянуть", b3p: "Статистика по темам и счётчик дней до экзамена.",
    honest: "Мы помогаем подготовиться, но не обещаем сдачу экзамена и трудоустройство.",
    plans_t: "Тарифы", free: "Бесплатный", month: "«Месяц»", exam: "«До экзамена»",
    free_d: "1 пробный экзамен, тесты первой темы, слова темы «Безопасность»", month_d: "Все тесты, пробные экзамены, словарь и статистика на 30 дней", exam_d: "То же на 90 дней + план подготовки к дате экзамена",
    per_month: "сум / мес.", per_3: "сум / 3 мес.", sum: "сум",
    login: "Вход", register: "Регистрация", phone: "Номер телефона", phone_ph: "90 123 45 67", pass: "Пароль (не меньше 6 символов)", name: "Имя", lang: "Язык интерфейса",
    do_login: "Войти", do_register: "Создать аккаунт",
    e_phone: "Введите номер Узбекистана: 9 цифр или 998XXXXXXXXX.", e_pass: "Пароль — не меньше 6 символов.", e_name: "Введите имя.",
    e_exists: "Аккаунт с этим номером уже есть. Войдите.", e_cred: "Неверный номер или пароль.", e_generic: "Не получилось. Попробуйте ещё раз.",
    hello: "Салом", days_left: "До экзамена", days: "дн.", set_date: "Укажите дату экзамена в профиле — появится счётчик дней.",
    daily_t: "Задание на сегодня", daily_p: "вопросов из ваших слабых тем", daily_go: "Начать тренировку",
    stat_t: "Ваш прогресс", tests_done: "Тестов пройдено", avg: "Средний результат", last_exams: "Последние пробные экзамены", no_data: "Пока нет результатов — пройдите первый тест.",
    topics_t: "Тесты по темам", reading: "Чтение", listening: "Аудирование", q_count: "вопр.", locked: "Доступно на платном тарифе", best: "Лучший результат",
    question: "Вопрос", of: "из", listen: "Прослушать", no_voice: "На этом устройстве нет корейского голоса. Текст аудио:", correct: "Верно!", wrong: "Неверно.", answer_is: "Правильный ответ:",
    next: "Следующий вопрос", finish: "Завершить", prev: "Назад",
    result_t: "Результат", right_n: "Верно", wrong_n: "Ошибок", retry_err: "Повторить ошибки", to_cab: "В кабинет", again: "Пройти ещё раз",
    exam_t: "Пробный экзамен", exam_p: "Чтение и аудирование, без подсказок во время теста. Когда время выйдет, тест завершится сам.", exam_q: "вопросов", exam_min: "минут", exam_go: "Начать экзамен",
    exam_free_used: "Бесплатный пробный экзамен уже пройден. Оформите тариф, чтобы проходить экзамены без ограничений.", exam_free_note: "На бесплатном тарифе — 1 пробный экзамен из бесплатных вопросов.",
    time_left: "Осталось", time_up: "Время вышло — тест завершён.",
    words_t: "Словарь производства", know: "Знаю", repeat: "Повторить", show: "Показать перевод", known_n: "Выучено", words_done: "Все слова на сегодня пройдены!", words_lock: "Остальные темы словаря доступны на платном тарифе.",
    plans_cur: "Ваш тариф", until: "до", order: "Оформить", order_pending: "Заявка отправлена. Тариф включится после оплаты — администратор свяжется с вами по телефону.", order_active: "Тариф активен",
    pay_note: "Онлайн-оплата картой появится позже. Сейчас после заявки администратор подтвердит оплату и включит тариф.",
    profile_t: "Профиль", exam_date: "Дата экзамена", save: "Сохранить", saved: "Сохранено", logout: "Выйти",
    admin_t: "Администрирование", orders_t: "Заявки на тариф", activate: "Активировать", no_orders: "Заявок пока нет.", status_pending: "ожидает оплаты", status_active: "активна",
    content_t: "Контент", import: "Импортировать стартовый контент", imported: "Контент импортирован", add_q: "Добавить вопрос", add_w: "Добавить слово",
    f_topic: "Тема", f_ko: "Текст вопроса (корейский)", f_audio: "Текст для аудио (если аудирование)", f_opt: "Вариант", f_correct: "Правильный вариант (1–4)", f_ex_ru: "Объяснение (рус.)", f_ex_uz: "Объяснение (узб.)", f_free: "Бесплатный",
    f_word: "Слово (корейский)", f_tr_ru: "Перевод (рус.)", f_tr_uz: "Перевод (узб.)", added: "Добавлено",
    ai_t: "Проверка ИИ-ассистента", ai_p: "Отправляет 10 проверочных вопросов (каждый в новом разговоре) и показывает ответы для журнала Этапа 3. В демо-режиме отвечает справочник, а не ИИ.", ai_run: "Запустить 10 вопросов", ai_copy: "Скопировать таблицу", ai_copied: "Скопировано", ai_q: "Вопрос", ai_exp: "Ожидаем", ai_ans: "Ответ ассистента",
    not_admin: "Этот раздел только для администратора.", empty: "Контента пока нет. Администратору: откройте «Админ» → «Импортировать стартовый контент».",
    chat_t: "Ассистент EPS-Тренажёра", chat_p: "Здесь появится чат с ИИ-ассистентом: он ответит про тарифы и подготовку (Этап 3 проекта).",
    min_s: "мин", sec_s: "сек",
  },
  uz: {
    loading: "Yuklanmoqda…", demo: "Demo rejim: ma’lumotlar faqat shu brauzerda saqlanadi. Haqiqiy bazani yoqish uchun firebase-config.js faylini to‘ldiring (yo‘riqnomaga qarang).",
    resetDemo: "Demo ma’lumotlarini tozalash",
    nav_cab: "Kabinet", nav_topics: "Testlar", nav_exam: "Sinov imtihoni", nav_words: "Lug‘at", nav_plans: "Tariflar", nav_profile: "Profil", nav_admin: "Admin",
    hero_t: "Har kuni — 합격 sari bir qadam", hero_p: "EPS-TOPIK imtihoniga tayyorlanish uchun onlayn trenajyor: imtihon formatidagi testlar, o‘zbek va rus tillarida izohlar, ishlab chiqarish lug‘ati va natijalar statistikasi.",
    start_free: "Bepul boshlash", have_acc: "Menda akkaunt bor",
    fact: "2026-yilda EPS-TOPIKdan o‘tdi — imtihonga kelgan 6 468 kishidan 1 878 nafari", fact_src: "Manba: O‘zbekiston Migratsiya agentligi, gov.uz",
    b1t: "Imtihondagidek testlar", b1p: "O‘qish va tinglash, har bir javobga izoh.",
    b2t: "Ishlab chiqarish lug‘ati", b2p: "Xavfsizlik, asboblar, sex, brigadir bilan muloqot.",
    b3t: "Nimani kuchaytirish kerakligi ko‘rinadi", b3p: "Mavzular bo‘yicha statistika va imtihongacha kunlar hisoblagichi.",
    honest: "Biz tayyorlanishga yordam beramiz, lekin imtihondan o‘tish va ishga joylashishni va’da qilmaymiz.",
    plans_t: "Tariflar", free: "Bepul", month: "«Oy»", exam: "«Imtihongacha»",
    free_d: "1 ta sinov imtihoni, birinchi mavzu testlari, «Xavfsizlik» mavzusi so‘zlari", month_d: "Barcha testlar, sinov imtihonlari, lug‘at va statistika 30 kunga", exam_d: "Xuddi shu 90 kunga + imtihon sanasiga tayyorgarlik rejasi",
    per_month: "so‘m / oy", per_3: "so‘m / 3 oy", sum: "so‘m",
    login: "Kirish", register: "Ro‘yxatdan o‘tish", phone: "Telefon raqami", phone_ph: "90 123 45 67", pass: "Parol (kamida 6 belgi)", name: "Ism", lang: "Interfeys tili",
    do_login: "Kirish", do_register: "Akkaunt yaratish",
    e_phone: "O‘zbekiston raqamini kiriting: 9 raqam yoki 998XXXXXXXXX.", e_pass: "Parol kamida 6 belgidan iborat bo‘lsin.", e_name: "Ismingizni kiriting.",
    e_exists: "Bu raqam bilan akkaunt bor. Kiring.", e_cred: "Raqam yoki parol noto‘g‘ri.", e_generic: "Bo‘lmadi. Yana urinib ko‘ring.",
    hello: "Salom", days_left: "Imtihongacha", days: "kun", set_date: "Profilda imtihon sanasini kiriting — kunlar hisoblagichi paydo bo‘ladi.",
    daily_t: "Bugungi topshiriq", daily_p: "ta savol zaif mavzularingizdan", daily_go: "Mashg‘ulotni boshlash",
    stat_t: "Sizning natijangiz", tests_done: "Topshirilgan testlar", avg: "O‘rtacha natija", last_exams: "Oxirgi sinov imtihonlari", no_data: "Hozircha natija yo‘q — birinchi testni topshiring.",
    topics_t: "Mavzular bo‘yicha testlar", reading: "O‘qish", listening: "Tinglash", q_count: "savol", locked: "Pullik tarifda ochiq", best: "Eng yaxshi natija",
    question: "Savol", of: "/", listen: "Tinglash", no_voice: "Bu qurilmada koreys ovozi yo‘q. Audio matni:", correct: "To‘g‘ri!", wrong: "Noto‘g‘ri.", answer_is: "To‘g‘ri javob:",
    next: "Keyingi savol", finish: "Yakunlash", prev: "Orqaga",
    result_t: "Natija", right_n: "To‘g‘ri", wrong_n: "Xato", retry_err: "Xatolarni takrorlash", to_cab: "Kabinetga", again: "Yana topshirish",
    exam_t: "Sinov imtihoni", exam_p: "O‘qish va tinglash, test davomida maslahatlarsiz. Vaqt tugasa, test o‘zi yakunlanadi.", exam_q: "ta savol", exam_min: "daqiqa", exam_go: "Imtihonni boshlash",
    exam_free_used: "Bepul sinov imtihoni allaqachon topshirilgan. Cheklovsiz topshirish uchun tarifni rasmiylashtiring.", exam_free_note: "Bepul tarifda — bepul savollardan 1 ta sinov imtihoni.",
    time_left: "Qoldi", time_up: "Vaqt tugadi — test yakunlandi.",
    words_t: "Ishlab chiqarish lug‘ati", know: "Bilaman", repeat: "Takrorlash", show: "Tarjimani ko‘rsatish", known_n: "O‘rganildi", words_done: "Bugungi barcha so‘zlar o‘tildi!", words_lock: "Lug‘atning boshqa mavzulari pullik tarifda ochiq.",
    plans_cur: "Sizning tarifingiz", until: "gacha", order: "Rasmiylashtirish", order_pending: "Ariza yuborildi. To‘lovdan keyin tarif yoqiladi — administrator siz bilan telefon orqali bog‘lanadi.", order_active: "Tarif faol",
    pay_note: "Karta orqali onlayn to‘lov keyinroq qo‘shiladi. Hozir arizadan so‘ng administrator to‘lovni tasdiqlab, tarifni yoqadi.",
    profile_t: "Profil", exam_date: "Imtihon sanasi", save: "Saqlash", saved: "Saqlandi", logout: "Chiqish",
    admin_t: "Boshqaruv", orders_t: "Tarif arizalari", activate: "Faollashtirish", no_orders: "Hozircha arizalar yo‘q.", status_pending: "to‘lov kutilmoqda", status_active: "faol",
    content_t: "Kontent", import: "Boshlang‘ich kontentni import qilish", imported: "Kontent import qilindi", add_q: "Savol qo‘shish", add_w: "So‘z qo‘shish",
    f_topic: "Mavzu", f_ko: "Savol matni (koreyscha)", f_audio: "Audio matni (tinglash uchun)", f_opt: "Variant", f_correct: "To‘g‘ri variant (1–4)", f_ex_ru: "Izoh (ruscha)", f_ex_uz: "Izoh (o‘zbekcha)", f_free: "Bepul",
    f_word: "So‘z (koreyscha)", f_tr_ru: "Tarjima (ruscha)", f_tr_uz: "Tarjima (o‘zbekcha)", added: "Qo‘shildi",
    ai_t: "Sun’iy intellekt yordamchisini tekshirish", ai_p: "10 ta tekshiruv savolini yuboradi (har biri yangi suhbatda) va 3-bosqich jurnali uchun javoblarni ko‘rsatadi. Demo rejimda sun’iy intellekt emas, ma’lumotnoma javob beradi.", ai_run: "10 ta savolni ishga tushirish", ai_copy: "Jadvalni nusxalash", ai_copied: "Nusxalandi", ai_q: "Savol", ai_exp: "Kutilgan", ai_ans: "Yordamchi javobi",
    not_admin: "Bu bo‘lim faqat administrator uchun.", empty: "Hozircha kontent yo‘q. Administratorga: «Admin» → «Boshlang‘ich kontentni import qilish».",
    chat_t: "EPS-Trenajyor yordamchisi", chat_p: "Bu yerda sun’iy intellekt yordamchisi bilan chat paydo bo‘ladi: u tariflar va tayyorgarlik haqida javob beradi (loyihaning 3-bosqichi).",
    min_s: "daq", sec_s: "son",
  },
};

// ------------------------------------------------------------ состояние
const S = { api: null, user: null, profile: null, plan: { plan: "free" }, admin: false, lang: "ru", topics: [], quiz: null, timer: null };
const $ = (s, r = document) => r.querySelector(s);
const app = $("#app");
const t = (k) => T[S.lang][k] ?? T.ru[k] ?? k;
const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const fmt = (n) => Number(n).toLocaleString("ru-RU").replace(/\s/g, " ");
const paid = () => S.plan.plan !== "free" && S.plan.until && S.plan.until > new Date();
const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const tl = (o, f) => o[`${f}_${S.lang}`] ?? o[`${f}_ru`];
const todayStr = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
const EXAM = { n: 20, minutes: 25 };
const DAILY = 10;

try { S.lang = localStorage.getItem("eps-lang") || "ru"; } catch {}

// ------------------------------------------------------------ навигация
const VIEWS = { home, auth, cabinet, topics, exam, words, plans, profile, admin };
function go(v) { if (location.hash !== "#" + v) location.hash = v; else render(); }
window.addEventListener("hashchange", render);

function render() {
  clearInterval(S.timer);
  document.documentElement.lang = S.lang;
  for (const b of document.querySelectorAll(".lang button")) b.setAttribute("aria-pressed", b.dataset.lang === S.lang);
  let v = (location.hash || "#home").slice(1);
  if (!S.user && !["home", "auth"].includes(v)) v = "home";
  if (S.user && ["home", "auth"].includes(v)) v = "cabinet";
  if (v === "quiz" && !S.quiz) v = "topics";
  if ("#" + v !== (location.hash || "#home")) history.replaceState(null, "", "#" + v);
  const nav = $("#nav");
  nav.hidden = !S.user;
  if (S.user) {
    const items = [["cabinet", "nav_cab"], ["topics", "nav_topics"], ["exam", "nav_exam"], ["words", "nav_words"], ["plans", "nav_plans"], ["profile", "nav_profile"]];
    if (S.admin) items.push(["admin", "nav_admin"]);
    nav.innerHTML = items.map(([k, l]) => `<a href="#${k}" ${k === v || (v === "quiz" && k === "topics") ? 'aria-current="page"' : ""}>${t(l)}</a>`).join("");
  }
  const banner = S.api?.mode === "demo" ? `<p class="note demo">${t("demo")} <button class="btn ghost" style="min-height:36px;margin-left:6px" id="reset-demo">${t("resetDemo")}</button></p>` : "";
  (v === "quiz" ? quizView : VIEWS[v] || home)().then((html) => {
    app.innerHTML = (banner ? `<div style="margin-bottom:16px">${banner}</div>` : "") + html;
    $("#reset-demo")?.addEventListener("click", () => S.api.resetDemo());
    bind[v === "quiz" ? "quiz" : v]?.();
    window.scrollTo(0, 0);
  });
}
const bind = {};

// ------------------------------------------------------------ Э1 Главная
const tariffCards = (withButtons) => [["free", 0, "free_d", ""], ["month", PRICES.month, "month_d", "per_month"], ["exam", PRICES.exam, "exam_d", "per_3"]]
  .map(([k, price, d, per], i) => `<div class="card" style="${i === 1 ? "background:var(--navy);color:#fff" : ""}">
    <h3 style="${i === 1 ? "color:#fff" : ""}">${t(k)}</h3>
    <p style="font:800 30px Montserrat,sans-serif;color:${i === 1 ? "#fff" : "var(--coral)"};margin:8px 0;white-space:nowrap">${fmt(price)} <span style="font:600 14px Inter">${price ? t(per) : t("sum")}</span></p>
    <p class="small" style="${i === 1 ? "color:#DCE4F2" : ""}">${t(d)}</p>
    ${withButtons && k !== "free" ? `<button class="btn ${i === 1 ? "coral" : ""} block" style="margin-top:14px" data-order="${k}">${t("order")}</button>` : ""}
  </div>`).join("");

async function home() {
  return `<section class="stack" style="gap:28px">
  <div class="grid2" style="align-items:center">
    <div class="stack">
      <h1>${t("hero_t").replace("합격", '<span class="ko">합격</span>')}</h1>
      <p style="font-size:18px">${t("hero_p")}</p>
      <div class="row"><a class="btn coral" href="#auth" data-mode="register">${t("start_free")}</a><a class="btn ghost" href="#auth" data-mode="login">${t("have_acc")}</a></div>
    </div>
    <div class="card" style="background:var(--navy);color:#fff;padding:28px">
      <p style="font:800 clamp(56px,12vw,84px)/1 Montserrat,sans-serif;color:#fff">29%</p>
      <p style="margin-top:8px">${t("fact")}</p>
      <p class="small" style="color:#9DB0D3;margin-top:10px">${t("fact_src")}</p>
    </div>
  </div>
  <div class="grid3">${[["b1t", "b1p"], ["b2t", "b2p"], ["b3t", "b3p"]].map(([a, b]) => `<div class="card"><h3>${t(a)}</h3><p class="muted" style="margin-top:6px">${t(b)}</p></div>`).join("")}</div>
  <div class="stack"><h2>${t("plans_t")}</h2><div class="grid3">${tariffCards(false)}</div><p class="small muted">${t("honest")}</p></div>
  </section>`;
}
bind.home = () => document.querySelectorAll("[data-mode]").forEach((a) => a.addEventListener("click", () => (S.authMode = a.dataset.mode)));

// ------------------------------------------------------------ Э2 Вход / регистрация
async function auth() {
  const reg = (S.authMode || "register") === "register";
  return `<section style="max-width:440px;margin:0 auto" class="card">
    <div class="row" role="tablist" style="margin-bottom:8px">
      <button class="btn ${reg ? "" : "ghost"}" id="tab-reg" style="flex:1">${t("register")}</button>
      <button class="btn ${reg ? "ghost" : ""}" id="tab-log" style="flex:1">${t("login")}</button></div>
    <form id="auth-form" novalidate>
      ${reg ? `<label for="f-name">${t("name")}</label><input id="f-name" autocomplete="given-name" required>` : ""}
      <label for="f-phone">${t("phone")}</label>
      <div style="display:flex;gap:8px;align-items:center"><span style="font-weight:600">+998</span><input id="f-phone" inputmode="tel" autocomplete="tel" placeholder="${t("phone_ph")}" required></div>
      <label for="f-pass">${t("pass")}</label><input id="f-pass" type="password" autocomplete="${reg ? "new-password" : "current-password"}" required>
      ${reg ? `<label for="f-lang">${t("lang")}</label><select id="f-lang"><option value="uz" ${S.lang === "uz" ? "selected" : ""}>O‘zbekcha</option><option value="ru" ${S.lang === "ru" ? "selected" : ""}>Русский</option></select>` : ""}
      <p class="err" id="f-err" role="alert"></p>
      <button class="btn coral block" id="f-submit">${reg ? t("do_register") : t("do_login")}</button>
    </form></section>`;
}
bind.auth = () => {
  $("#tab-reg").onclick = () => { S.authMode = "register"; render(); };
  $("#tab-log").onclick = () => { S.authMode = "login"; render(); };
  $("#auth-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const reg = (S.authMode || "register") === "register";
    const err = $("#f-err"); err.textContent = "";
    const phone = normalizePhone($("#f-phone").value), password = $("#f-pass").value;
    const name = reg ? $("#f-name").value.trim() : "";
    if (reg && !name) return (err.textContent = t("e_name"));
    if (!phone) return (err.textContent = t("e_phone"));
    if (password.length < 6) return (err.textContent = t("e_pass"));
    const btn = $("#f-submit"); btn.disabled = true;
    try {
      if (reg) { const lang = $("#f-lang").value; setLang(lang, false); await S.api.signUp({ phone, password, name, lang }); }
      else await S.api.signIn({ phone, password });
    } catch (x) {
      const c = x.code || "";
      err.textContent = c.includes("already-in-use") ? t("e_exists") : c.includes("weak-password") ? t("e_pass") : /invalid|wrong-password|user-not-found/.test(c) ? t("e_cred") : t("e_generic");
      btn.disabled = false;
    }
  });
};

// ------------------------------------------------------------ данные пользователя
async function stats() {
  const att = await S.api.listAttempts();
  const byTopic = {};
  for (const a of att.filter((a) => a.type === "topic")) (byTopic[a.topic] ||= []).push(a.percent);
  const avg = att.length ? Math.round(att.reduce((s, a) => s + a.percent, 0) / att.length) : 0;
  return { att, byTopic, avg, exams: att.filter((a) => a.type === "exam") };
}

// ------------------------------------------------------------ Э3 Кабинет
async function cabinet() {
  const st = await stats();
  const name = esc(S.profile?.name || "");
  let dleft = "";
  if (S.profile?.examDate) {
    const d = Math.ceil((new Date(S.profile.examDate + "T00:00") - new Date(todayStr() + "T00:00")) / 864e5);
    if (d >= 0) dleft = `<span class="tag coral" style="font-size:18px;padding:6px 14px">D-${d}</span>`;
  }
  const topicRows = S.topics.map((tp) => {
    const v = st.byTopic[tp.id]; const best = v ? Math.max(...v) : 0;
    return `<div><div class="row" style="justify-content:space-between"><span>${esc(tl(tp, "title"))}</span><b>${v ? best + "%" : "—"}</b></div><div class="bar ${best < 60 ? "low" : ""}"><i style="width:${best}%"></i></div></div>`;
  }).join("");
  return `<section class="stack">
    <div class="row" style="justify-content:space-between"><h1 style="font-size:30px">${t("hello")}, ${name}!</h1>${dleft}</div>
    ${dleft ? "" : `<p class="note ok">${t("set_date")}</p>`}
    <div class="grid2">
      <div class="card" style="background:var(--navy);color:#fff">
        <p class="small" style="color:#9DB0D3;font-weight:600">${t("daily_t").toUpperCase()}</p>
        <p style="font:700 22px Montserrat,sans-serif;margin:8px 0 16px">${DAILY} ${t("daily_p")}</p>
        <button class="btn coral block" id="daily">${t("daily_go")}</button>
      </div>
      <div class="card"><h3>${t("stat_t")}</h3>
        <div class="row" style="margin:12px 0 16px;gap:24px"><div><p style="font:800 32px Montserrat">${st.att.length}</p><p class="small muted">${t("tests_done")}</p></div>
        <div><p style="font:800 32px Montserrat;color:${st.avg >= 60 ? "var(--teal)" : "var(--coral)"}">${st.att.length ? st.avg + "%" : "—"}</p><p class="small muted">${t("avg")}</p></div></div>
        <div class="stack" style="gap:10px">${topicRows}</div></div>
    </div>
    <div class="card"><h3>${t("last_exams")}</h3>${st.exams.length ? `<div class="stack" style="gap:8px;margin-top:10px">${st.exams.slice(0, 5).map((a) => `<div class="row" style="justify-content:space-between"><span class="muted">${new Date(a.createdAt).toLocaleDateString("ru-RU")}</span><b>${a.score}/${a.total} · ${a.percent}%</b></div>`).join("")}</div>` : `<p class="muted" style="margin-top:8px">${t("no_data")}</p>`}</div>
  </section>`;
}
bind.cabinet = () => ($("#daily").onclick = async () => {
  const st = await stats();
  const pool = await S.api.listQuestions({ paid: paid() });
  const score = (q) => { const v = st.byTopic[q.topic]; return v ? v.reduce((a, b) => a + b, 0) / v.length : 0; };
  const qs = shuffle(pool).sort((a, b) => score(a) - score(b)).slice(0, DAILY);
  startQuiz({ type: "daily", qs, title: t("daily_t") });
});

// ------------------------------------------------------------ Э4 Темы
async function topics() {
  if (!S.topics.length) return `<p class="note demo">${t("empty")}</p>`;
  const st = await stats();
  const all = await S.api.listQuestions({ paid: paid() });
  return `<section class="stack"><h1 style="font-size:30px">${t("topics_t")}</h1><div class="grid2">${S.topics.map((tp) => {
    const n = all.filter((q) => q.topic === tp.id).length; const open = n > 0;
    const v = st.byTopic[tp.id]; const best = v ? Math.max(...v) : null;
    return `<div class="card stack" style="gap:10px">
      <div class="row" style="justify-content:space-between"><span class="tag ${tp.section === "listening" ? "coral" : "teal"}">${t(tp.section)}</span>${tp.free ? `<span class="tag gray">${t("free")}</span>` : ""}</div>
      <h3>${esc(tl(tp, "title"))}</h3>
      ${best !== null ? `<div><p class="small muted">${t("best")}: <b>${best}%</b></p><div class="bar ${best < 60 ? "low" : ""}"><i style="width:${best}%"></i></div></div>` : ""}
      ${open ? `<button class="btn block" data-topic="${esc(tp.id)}">${n} ${t("q_count")} →</button>` : `<button class="btn ghost block" data-locked="1">${t("locked")}</button>`}
    </div>`; }).join("")}</div></section>`;
}
bind.topics = () => {
  document.querySelectorAll("[data-topic]").forEach((b) => (b.onclick = async () => {
    const tp = S.topics.find((x) => x.id === b.dataset.topic);
    const qs = shuffle(await S.api.listQuestions({ topic: tp.id, paid: paid() })).slice(0, 10);
    startQuiz({ type: "topic", topic: tp.id, qs, title: tl(tp, "title") });
  }));
  document.querySelectorAll("[data-locked]").forEach((b) => (b.onclick = () => go("plans")));
};

// ------------------------------------------------------------ Э5–Э7 Тест, результат, экзамен
function startQuiz({ type, topic = null, qs, title }) {
  if (!qs.length) return;
  S.quiz = { type, topic, title, i: 0, qs: qs.map((q) => ({ ...q, order: shuffle([0, 1, 2, 3]) })), answers: {}, done: false,
    deadline: type === "exam" ? Date.now() + EXAM.minutes * 60e3 : null };
  go("quiz");
}
function speak(text) {
  const box = $("#voice-note");
  if (!("speechSynthesis" in window)) { box.hidden = false; return; }
  const v = speechSynthesis.getVoices().find((x) => x.lang?.toLowerCase().startsWith("ko"));
  const u = new SpeechSynthesisUtterance(text); u.lang = "ko-KR"; u.rate = 0.85; if (v) u.voice = v;
  speechSynthesis.cancel(); speechSynthesis.speak(u);
  setTimeout(() => { if (!v && !speechSynthesis.getVoices().some((x) => x.lang?.toLowerCase().startsWith("ko"))) box.hidden = false; }, 400);
}
async function quizView() {
  const Q = S.quiz;
  if (Q.done) return resultView();
  const q = Q.qs[Q.i]; const exam = Q.type === "exam"; const chosen = Q.answers[Q.i];
  const reveal = !exam && chosen !== undefined;
  const opts = q.order.map((oi) => {
    let style = "";
    if (reveal && oi === q.correct) style = "border-color:var(--teal);background:var(--tealbg)";
    else if (reveal && oi === chosen) style = "border-color:var(--coral);background:var(--coralbg)";
    else if (exam && oi === chosen) style = "border-color:var(--navy);background:#EEF2F9";
    return `<button class="opt ko" data-o="${oi}" ${reveal ? "disabled" : ""} style="${style}">${esc(q.opts[oi])}</button>`;
  }).join("");
  const last = Q.i === Q.qs.length - 1;
  return `<style>.opt{display:block;width:100%;text-align:left;min-height:52px;padding:12px 16px;margin:8px 0;border:2px solid var(--line);border-radius:12px;background:#fff;font-size:18px;cursor:pointer;color:var(--ink)}.opt:disabled{cursor:default}</style>
  <section style="max-width:640px;margin:0 auto" class="stack">
    <div class="row" style="justify-content:space-between"><span class="muted">${esc(Q.title)}</span>${exam ? `<span class="tag coral" id="timer" aria-live="polite">${t("time_left")} …</span>` : ""}</div>
    <div class="bar"><i style="width:${((Q.i + (chosen !== undefined ? 1 : 0)) / Q.qs.length) * 100}%;background:var(--navy)"></i></div>
    <div class="card">
      <p class="small muted">${t("question")} ${Q.i + 1} ${t("of")} ${Q.qs.length}</p>
      ${q.audio ? `<button class="btn ghost" id="play" style="margin:10px 0">▶ ${t("listen")}</button><p class="note demo small" id="voice-note" hidden>${t("no_voice")} <span class="ko">${esc(q.audio)}</span></p>` : ""}
      <p class="ko" style="font-size:20px;font-weight:500;margin:10px 0 6px">${esc(q.ko)}</p>
      ${opts}
      ${reveal ? `<div class="note ${chosen === q.correct ? "ok" : "demo"}" style="margin-top:10px"><b>${chosen === q.correct ? t("correct") : t("wrong") + " " + t("answer_is") + " " + esc(q.opts[q.correct])}</b><br>${esc(tl(q, "ex"))}</div>` : ""}
    </div>
    <div class="row" style="justify-content:space-between">
      ${exam && Q.i > 0 ? `<button class="btn ghost" id="prev">${t("prev")}</button>` : "<span></span>"}
      ${exam ? `<button class="btn ${last ? "coral" : ""}" id="next">${last ? t("finish") : t("next")}</button>` : reveal ? `<button class="btn ${last ? "coral" : ""}" id="next">${last ? t("finish") : t("next")}</button>` : ""}
    </div></section>`;
}
bind.quiz = () => {
  const Q = S.quiz; if (!Q) return;
  if (Q.done) return bindResult();
  const q = Q.qs[Q.i];
  $("#play")?.addEventListener("click", () => speak(q.audio));
  document.querySelectorAll(".opt").forEach((b) => (b.onclick = () => { Q.answers[Q.i] = Number(b.dataset.o); render(); }));
  $("#prev")?.addEventListener("click", () => { Q.i--; render(); });
  $("#next")?.addEventListener("click", () => { if (Q.i < Q.qs.length - 1) { Q.i++; render(); } else finishQuiz(); });
  if (Q.deadline) {
    const tick = () => {
      const ms = Q.deadline - Date.now();
      if (ms <= 0) { clearInterval(S.timer); Q.timeUp = true; finishQuiz(); return; }
      const el = $("#timer"); if (el) el.textContent = `${t("time_left")} ${Math.floor(ms / 60e3)}:${String(Math.floor((ms % 60e3) / 1e3)).padStart(2, "0")}`;
    };
    tick(); S.timer = setInterval(tick, 1000);
  }
};
async function finishQuiz() {
  const Q = S.quiz; if (Q.done) return;
  Q.done = true;
  const score = Q.qs.filter((q, i) => Q.answers[i] === q.correct).length;
  Q.score = score; Q.percent = Math.round((score / Q.qs.length) * 100);
  try {
    await S.api.saveAttempt({ type: Q.type, topic: Q.topic, score, total: Q.qs.length, percent: Q.percent,
      answers: Q.qs.map((q, i) => ({ q: q.id, chosen: Q.answers[i] ?? null, ok: Q.answers[i] === q.correct })) });
  } catch (e) { console.error(e); }
  render();
}
async function resultView() {
  const Q = S.quiz; const wrong = Q.qs.filter((q, i) => Q.answers[i] !== q.correct);
  return `<section style="max-width:640px;margin:0 auto" class="stack">
    ${Q.timeUp ? `<p class="note demo">${t("time_up")}</p>` : ""}
    <div class="card" style="text-align:center">
      <p class="muted">${t("result_t")} · ${esc(Q.title)}</p>
      <p style="font:800 72px/1.1 Montserrat,sans-serif;color:${Q.percent >= 60 ? "var(--teal)" : "var(--coral)"}">${Q.percent}%</p>
      <p>${t("right_n")}: <b>${Q.score}</b> · ${t("wrong_n")}: <b>${wrong.length}</b></p>
    </div>
    ${wrong.length ? `<div class="card stack" style="gap:12px">${wrong.map((q) => `<div><p class="ko"><b>${esc(q.ko)}</b></p><p class="small">${t("answer_is")} <span class="ko">${esc(q.opts[q.correct])}</span></p><p class="small muted">${esc(tl(q, "ex"))}</p></div>`).join("")}</div>` : ""}
    <div class="row">${wrong.length ? `<button class="btn coral" id="retry">${t("retry_err")}</button>` : ""}<button class="btn ghost" id="again">${t("again")}</button><a class="btn ghost" href="#cabinet">${t("to_cab")}</a></div>
  </section>`;
}
function bindResult() {
  const Q = S.quiz;
  $("#retry")?.addEventListener("click", () => startQuiz({ type: Q.type === "exam" ? "daily" : Q.type, topic: Q.topic, qs: Q.qs.filter((q, i) => Q.answers[i] !== q.correct), title: Q.title }));
  $("#again").onclick = () => startQuiz({ type: Q.type, topic: Q.topic, qs: shuffle(Q.qs), title: Q.title });
}

async function exam() {
  const st = await stats();
  const usedFree = !paid() && st.exams.length >= 1;
  const pool = await S.api.listQuestions({ paid: paid() });
  const n = Math.min(EXAM.n, pool.length);
  return `<section style="max-width:640px;margin:0 auto" class="card stack">
    <h1 style="font-size:30px">${t("exam_t")}</h1><p>${t("exam_p")}</p>
    <div class="row" style="gap:28px"><div><p style="font:800 36px Montserrat">${n}</p><p class="small muted">${t("exam_q")}</p></div><div><p style="font:800 36px Montserrat">${EXAM.minutes}</p><p class="small muted">${t("exam_min")}</p></div></div>
    ${paid() ? "" : `<p class="note ${usedFree ? "demo" : "ok"}">${usedFree ? t("exam_free_used") : t("exam_free_note")}</p>`}
    ${usedFree ? `<a class="btn coral" href="#plans">${t("nav_plans")}</a>` : `<button class="btn coral" id="exam-go" ${n ? "" : "disabled"}>${t("exam_go")}</button>`}
  </section>`;
}
bind.exam = () => $("#exam-go")?.addEventListener("click", async () => {
  const pool = await S.api.listQuestions({ paid: paid() });
  const reading = shuffle(pool.filter((q) => !q.audio)), listening = shuffle(pool.filter((q) => q.audio));
  const nl = Math.min(listening.length, Math.round(EXAM.n * 0.4));
  const qs = [...reading.slice(0, EXAM.n - nl), ...listening.slice(0, nl)].slice(0, EXAM.n);
  startQuiz({ type: "exam", qs, title: t("exam_t") });
});

// ------------------------------------------------------------ Э8 Словарь
async function words() {
  const list = await S.api.listWords({ paid: paid() });
  const prog = await S.api.getWordProgress();
  const known = list.filter((w) => prog[w.id] === "known").length;
  S.seen ||= new Set();
  let queue = list.filter((w) => prog[w.id] !== "known");
  if (queue.length && queue.every((w) => S.seen.has(w.id))) S.seen.clear();
  queue = [...queue.filter((w) => !S.seen.has(w.id)), ...queue.filter((w) => S.seen.has(w.id))];
  const w = queue[0];
  S.word = w;
  return `<section style="max-width:520px;margin:0 auto" class="stack">
    <h1 style="font-size:30px">${t("words_t")}</h1>
    <div><div class="row" style="justify-content:space-between"><span class="muted">${t("known_n")}</span><b>${known} / ${list.length}</b></div><div class="bar"><i style="width:${list.length ? (known / list.length) * 100 : 0}%"></i></div></div>
    ${w ? `<div class="card" style="text-align:center;padding:36px 20px;background:var(--navy);color:#fff">
      <p class="ko" style="font-size:48px;font-weight:700">${esc(w.ko)}</p>
      <p id="tr" style="font-size:22px;margin-top:10px;color:#DCE4F2" hidden>${esc(w[S.lang] || w.ru)}</p>
      <button class="btn ghost" id="show" style="margin-top:16px;color:#fff;border-color:#fff">${t("show")}</button>
    </div>
    <div class="row"><button class="btn ghost" id="rep" style="flex:1">${t("repeat")}</button><button class="btn" style="flex:1;background:var(--teal)" id="know">${t("know")}</button></div>`
    : `<p class="note ok">${t("words_done")}</p>`}
    ${paid() ? "" : `<p class="small muted">${t("words_lock")}</p>`}
  </section>`;
}
bind.words = () => {
  const w = S.word; if (!w) return;
  $("#show").onclick = () => { $("#tr").hidden = false; $("#show").hidden = true; };
  $("#know").onclick = async () => { await S.api.setWordStatus(w.id, "known"); render(); };
  $("#rep").onclick = async () => { await S.api.setWordStatus(w.id, "repeat"); S.seen.add(w.id); render(); };
};

// ------------------------------------------------------------ Э9 Тарифы
async function plans() {
  const order = await S.api.getOrder();
  const cur = paid() ? `${t(S.plan.plan)} · ${t("until")} ${S.plan.until.toLocaleDateString("ru-RU")}` : t("free");
  return `<section class="stack"><h1 style="font-size:30px">${t("plans_t")}</h1>
    <div class="card row" style="justify-content:space-between"><span>${t("plans_cur")}: <b>${cur}</b></span>${paid() ? `<span class="tag teal">${t("order_active")}</span>` : ""}</div>
    ${order && order.status === "pending" ? `<p class="note ok">${t("order_pending")}</p>` : ""}
    <div class="grid3">${tariffCards(true)}</div>
    <p class="small muted">${t("pay_note")} ${t("honest")}</p></section>`;
}
bind.plans = () => document.querySelectorAll("[data-order]").forEach((b) => (b.onclick = async () => {
  b.disabled = true;
  await S.api.createOrder({ plan: b.dataset.order, name: S.profile?.name || "", phone: S.profile?.phone || "" });
  render();
}));

// ------------------------------------------------------------ Э10 Профиль
async function profile() {
  const p = S.profile || {};
  return `<section style="max-width:480px;margin:0 auto" class="card"><h1 style="font-size:30px">${t("profile_t")}</h1>
    <form id="pf" novalidate>
      <label for="p-name">${t("name")}</label><input id="p-name" value="${esc(p.name)}">
      <label for="p-phone">${t("phone")}</label><input id="p-phone" value="+${esc(p.phone)}" disabled>
      <label for="p-lang">${t("lang")}</label><select id="p-lang"><option value="uz" ${S.lang === "uz" ? "selected" : ""}>O‘zbekcha</option><option value="ru" ${S.lang === "ru" ? "selected" : ""}>Русский</option></select>
      <label for="p-date">${t("exam_date")}</label><input id="p-date" type="date" value="${esc(p.examDate)}" min="${todayStr()}">
      <p class="small muted" style="margin-top:12px">${t("plans_cur")}: <b>${paid() ? t(S.plan.plan) + " · " + t("until") + " " + S.plan.until.toLocaleDateString("ru-RU") : t("free")}</b></p>
      <p class="err" id="p-msg" role="status" style="color:var(--teal)"></p>
      <div class="row"><button class="btn coral" id="p-save">${t("save")}</button><button type="button" class="btn ghost" id="logout">${t("logout")}</button></div>
    </form></section>`;
}
bind.profile = () => {
  $("#pf").addEventListener("submit", async (e) => {
    e.preventDefault();
    const patch = { name: $("#p-name").value.trim() || S.profile.name, lang: $("#p-lang").value, examDate: $("#p-date").value };
    await S.api.saveProfile(patch); S.profile = { ...S.profile, ...patch }; setLang(patch.lang, false);
    render(); setTimeout(() => { const m = $("#p-msg"); if (m) m.textContent = t("saved"); }, 50);
  });
  $("#logout").onclick = () => S.api.signOut();
};

// ------------------------------------------------------------ Э11–Э12 Админ
async function admin() {
  if (!S.admin) return `<p class="note demo">${t("not_admin")}</p>`;
  const orders = await S.api.listOrders();
  const topicOpts = S.topics.map((tp) => `<option value="${esc(tp.id)}">${esc(tl(tp, "title"))}</option>`).join("");
  return `<section class="stack"><h1 style="font-size:30px">${t("admin_t")}</h1>
    <div class="card"><h2>${t("orders_t")}</h2>
      ${orders.length ? `<div class="stack" style="gap:10px;margin-top:12px">${orders.map((o) => `<div class="row" style="justify-content:space-between;border-bottom:1px solid var(--line);padding-bottom:10px">
        <span><b>${esc(o.name)}</b> · +${esc(o.phone)}<br><span class="small muted">${t(o.plan)} · ${fmt(o.price)} ${t("sum")} · ${new Date(o.createdAt).toLocaleString("ru-RU")}</span></span>
        ${o.status === "pending" ? `<button class="btn" data-act="${esc(o.uid)}">${t("activate")}</button>` : `<span class="tag teal">${t("status_active")}</span>`}</div>`).join("")}</div>` : `<p class="muted" style="margin-top:8px">${t("no_orders")}</p>`}
    </div>
    <div class="card stack"><h2>${t("content_t")}</h2>
      <div class="row"><button class="btn ghost" id="seed">${t("import")}</button><span class="small" id="seed-msg" style="color:var(--teal)"></span></div>
      <details><summary style="cursor:pointer;font-weight:600">${t("add_q")}</summary><form id="qf" novalidate>
        <label for="q-topic">${t("f_topic")}</label><select id="q-topic">${topicOpts}</select>
        <label for="q-ko">${t("f_ko")}</label><input id="q-ko" class="ko" required>
        <label for="q-audio">${t("f_audio")}</label><input id="q-audio" class="ko">
        ${[1, 2, 3, 4].map((i) => `<label for="q-o${i}">${t("f_opt")} ${i}</label><input id="q-o${i}" class="ko" required>`).join("")}
        <label for="q-c">${t("f_correct")}</label><input id="q-c" type="number" min="1" max="4" value="1">
        <label for="q-exru">${t("f_ex_ru")}</label><input id="q-exru"><label for="q-exuz">${t("f_ex_uz")}</label><input id="q-exuz">
        <label><input type="checkbox" id="q-free" style="width:auto;min-height:0"> ${t("f_free")}</label>
        <p class="err" id="q-msg" role="status"></p><button class="btn">${t("add_q")}</button></form></details>
      <details><summary style="cursor:pointer;font-weight:600">${t("add_w")}</summary><form id="wf" novalidate>
        <label for="w-topic">${t("f_topic")}</label><select id="w-topic">${topicOpts}</select>
        <label for="w-ko">${t("f_word")}</label><input id="w-ko" class="ko" required>
        <label for="w-ru">${t("f_tr_ru")}</label><input id="w-ru" required><label for="w-uz">${t("f_tr_uz")}</label><input id="w-uz" required>
        <label><input type="checkbox" id="w-free" style="width:auto;min-height:0"> ${t("f_free")}</label>
        <p class="err" id="w-msg" role="status"></p><button class="btn">${t("add_w")}</button></form></details>
    </div>
    <div class="card stack"><h2>${t("ai_t")}</h2><p class="small muted">${t("ai_p")}</p>
      <div class="row"><button class="btn coral" id="ai-run">${t("ai_run")}</button><button class="btn ghost" id="ai-copy" hidden>${t("ai_copy")}</button><span class="small" id="ai-msg" style="color:var(--teal)"></span></div>
      <div class="scroll"><table class="stack-t" id="ai-tbl" hidden style="width:100%;border-collapse:collapse;font-size:14px"><thead><tr><th style="text-align:left">№</th><th style="text-align:left">${t("ai_q")}</th><th style="text-align:left">${t("ai_exp")}</th><th style="text-align:left">${t("ai_ans")}</th></tr></thead><tbody></tbody></table></div>
    </div></section>`;
}
bind.admin = () => {
  if (!S.admin) return;
  document.querySelectorAll("[data-act]").forEach((b) => (b.onclick = async () => {
    b.disabled = true; const o = (await S.api.listOrders()).find((x) => x.uid === b.dataset.act);
    await S.api.activateOrder(o); await refreshUser(); render();
  }));
  $("#ai-run").onclick = async () => {
    const b = $("#ai-run"); b.disabled = true; const tb = $("#ai-tbl tbody"); tb.innerHTML = ""; $("#ai-tbl").hidden = false;
    const rows = await runAssistantTests(S.api, S.lang, (r) => {
      const tr = document.createElement("tr");
      for (const v of [r.n, r.q, r.expect, r.answer]) { const td = document.createElement("td"); td.textContent = v; td.style.cssText = "border-top:1px solid var(--line);padding:8px;vertical-align:top"; tr.appendChild(td); }
      tb.appendChild(tr);
    });
    S.aiRows = rows; b.disabled = false; $("#ai-copy").hidden = false;
  };
  $("#ai-copy").onclick = async () => {
    const txt = (S.aiRows || []).map((r) => [r.n, r.q, r.expect, r.answer.replace(/\s+/g, " ")].join("\t")).join("\n");
    try { await navigator.clipboard.writeText(txt); $("#ai-msg").textContent = t("ai_copied"); } catch { $("#ai-msg").textContent = "—"; }
  };
  $("#seed").onclick = async () => { await S.api.importSeed(SEED); S.topics = await S.api.listTopics(); $("#seed-msg").textContent = t("imported"); };
  $("#qf").addEventListener("submit", async (e) => {
    e.preventDefault(); const v = (id) => $(id).value.trim();
    const opts = [1, 2, 3, 4].map((i) => v("#q-o" + i)); const c = Number(v("#q-c")) - 1;
    if (!v("#q-ko") || opts.some((o) => !o) || !(c >= 0 && c <= 3)) { $("#q-msg").textContent = t("e_generic"); return; }
    const q = { id: "q" + Date.now(), topic: v("#q-topic"), free: $("#q-free").checked, ko: v("#q-ko"), opts, correct: c, ex_ru: v("#q-exru"), ex_uz: v("#q-exuz") };
    if (v("#q-audio")) q.audio = v("#q-audio");
    await S.api.addQuestion(q); e.target.reset(); $("#q-msg").style.color = "var(--teal)"; $("#q-msg").textContent = t("added");
  });
  $("#wf").addEventListener("submit", async (e) => {
    e.preventDefault(); const v = (id) => $(id).value.trim();
    if (!v("#w-ko") || !v("#w-ru") || !v("#w-uz")) { $("#w-msg").textContent = t("e_generic"); return; }
    await S.api.addWord({ id: "w" + Date.now(), topic: v("#w-topic"), free: $("#w-free").checked, ko: v("#w-ko"), ru: v("#w-ru"), uz: v("#w-uz") });
    e.target.reset(); $("#w-msg").style.color = "var(--teal)"; $("#w-msg").textContent = t("added");
  });
};

// ------------------------------------------------------------ язык, чат, запуск
function setLang(l, rerender = true) { S.lang = l; try { localStorage.setItem("eps-lang", l); } catch {} if (rerender) render(); }
document.querySelectorAll(".lang button").forEach((b) => (b.onclick = async () => {
  setLang(b.dataset.lang);
  if (S.user) { try { await S.api.saveProfile({ lang: b.dataset.lang }); } catch {} }
}));
mountAssistant(() => ({ api: S.api, lang: S.lang, profile: S.profile, plan: S.plan }));

async function refreshUser() {
  S.profile = await S.api.getProfile();
  S.plan = await S.api.getPlan();
  S.admin = await S.api.isAdmin();
}

(async () => {
  try { S.api = await createApi(); }
  catch (e) { app.innerHTML = `<p class="note demo">Не удалось подключиться к Firebase. Проверьте firebase-config.js.</p>`; console.error(e); return; }
  S.topics = await S.api.listTopics().catch(() => []);
  S.api.onAuth(async (u) => {
    S.user = u;
    if (u) { await refreshUser(); if (S.profile?.lang && S.profile.lang !== S.lang) setLang(S.profile.lang, false); S.topics = await S.api.listTopics().catch(() => []); }
    else { S.profile = null; S.plan = { plan: "free" }; S.admin = false; S.quiz = null; }
    render();
  });
})();
