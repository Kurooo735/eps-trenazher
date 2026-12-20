// EPS-Тренажёр — логика интерфейса. Экраны Э1–Э12 из PRD.
import { createApi, normalizePhone, PRICES, TR_MAX } from "./data.js";
import { SEED } from "./seed.js";
import { GRAMMAR } from "./grammar.js";
import { mountAssistant, runAssistantTests } from "./assistant.js";

// ------------------------------------------------------------ тексты (ru / uz)
const T = {
  ru: {
    loading: "Загрузка…", demo: "Демо-режим: данные хранятся только в этом браузере. Чтобы включить настоящую базу, заполните firebase-config.js (см. инструкцию).",
    resetDemo: "Сбросить демо-данные",
    gram_k: "Корейский язык", gram_t: "Грамматика", gram_p: "Уровни 1A и 1B: правило, примеры и мини-тест из 3 вопросов", gram_rule: "Правило", gram_ex: "Примеры", gram_test: "Мини-тест · 3 вопроса", gram_back: "Все темы", gram_best: "лучший результат", gram_link: "Грамматика: уровни 1A–1B", gram_note: "Авторские объяснения, не копия учебника.",
    track_t: "Куда вы едете работать?", track_f: "Завод", track_o: "Офис",
    nav_cab: "Кабинет", nav_topics: "Тесты", nav_exam: "Пробный экзамен", nav_exam_s: "Экзамен", nav_tr: "Переводчик", nav_tr_s: "Перевод", nav_words: "Словарь", nav_plans: "Тарифы", nav_profile: "Профиль", nav_admin: "Админ",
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
    tr_t: "Переводчик", tr_p: "Корейский ↔ русский и узбекский. С произношением и озвучкой корейских фраз.", L_ko: "Корейский", L_ru: "Русский", L_uz: "Узбекский",
    tr_ph: "Введите слово или фразу…", tr_go: "Перевести", tr_swap: "Поменять языки", tr_pron: "Произношение", tr_copy: "Копировать", tr_copied: "Скопировано", tr_listen: "Озвучить",
    tr_hist: "Недавние переводы", tr_ex: "Примеры", tr_err: "Перевод сейчас недоступен. Попробуйте ещё раз через минуту.", tr_same: "Выберите разные языки.", tr_empty: "Введите текст для перевода.",
    tr_demo: "Демо-режим: переводятся только слова из словаря тренажёра (например: 안전모, каска, kaska).", tr_miss: "В демо-режиме этого слова нет. Полный перевод заработает после подключения Firebase AI Logic.",
    tr_ai: "Переводит ИИ (Gemini). Важные фразы проверяйте с преподавателем.", speaking: "Звучит…", loading_voice: "Загружаю голос…",
    no_ko_voice: "На устройстве не найден корейский голос. Как добавить: Windows — Параметры → Время и язык → Речь → Добавить голоса → Корейский; Android — Настройки → Синтез речи → Google → Установить голосовые данные → Корейский; iPhone — Настройки → Универсальный доступ → Устный контент → Голоса → Корейский. Затем перезапустите браузер. В Google Chrome на компьютере корейский голос обычно уже есть.", tr_wait: "Перевожу…",
    lvl: "Уровень", xp: "опыта", xp_to: "до уровня", streak: "дн. подряд", streak0: "Начните серию сегодня", road_t: "Дорога к 합격", road_p: "Тема пройдена, когда лучший результат — 80% и выше.",
    badges_t: "Достижения", b_first: "Первый шаг", b_first_d: "Пройти первый тест", b_five: "Пять тестов", b_five_d: "Пройти 5 тестов", b_sharp: "Снайпер", b_sharp_d: "Результат 80% и выше",
    b_exam: "Экзаменатор", b_exam_d: "Пройти пробный экзамен", b_streak3: "Три дня подряд", b_streak3_d: "Заниматься 3 дня подряд", b_words20: "Знаток слов", b_words20_d: "Выучить 20 слов",
    res_great: "Отличный результат! Так держать.", res_good: "Хорошо! Ещё немного — и будет 80%.", res_low: "Ничего страшного — разберите ошибки и попробуйте снова.", xp_gain: "опыта получено",
    game_t: "Учиться — как играть", game_p: "Опыт за каждый верный ответ, серия дней подряд и значки за достижения. Видно, как вы приближаетесь к 합격.",
    not_admin: "Этот раздел только для администратора.", empty: "Контента пока нет. Администратору: откройте «Админ» → «Импортировать стартовый контент».",
    chat_t: "Ассистент EPS-Тренажёра", chat_p: "Здесь появится чат с ИИ-ассистентом: он ответит про тарифы и подготовку (Этап 3 проекта).",
    min_s: "мин", sec_s: "сек",
  },
  uz: {
    loading: "Yuklanmoqda…", demo: "Demo rejim: ma’lumotlar faqat shu brauzerda saqlanadi. Haqiqiy bazani yoqish uchun firebase-config.js faylini to‘ldiring (yo‘riqnomaga qarang).",
    resetDemo: "Demo ma’lumotlarini tozalash",
    gram_k: "Koreys tili", gram_t: "Grammatika", gram_p: "1A va 1B darajalar: qoida, misollar va 3 savollik mini-test", gram_rule: "Qoida", gram_ex: "Misollar", gram_test: "Mini-test · 3 savol", gram_back: "Barcha mavzular", gram_best: "eng yaxshi natija", gram_link: "Grammatika: 1A–1B darajalar", gram_note: "Muallifning tushuntirishlari, darslikdan ko‘chirma emas.",
    track_t: "Qayerda ishlamoqchisiz?", track_f: "Zavod", track_o: "Ofis",
    nav_cab: "Kabinet", nav_topics: "Testlar", nav_exam: "Sinov imtihoni", nav_exam_s: "Imtihon", nav_tr: "Tarjimon", nav_tr_s: "Tarjima", nav_words: "Lug‘at", nav_plans: "Tariflar", nav_profile: "Profil", nav_admin: "Admin",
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
    tr_t: "Tarjimon", tr_p: "Koreyscha ↔ ruscha va o‘zbekcha. Koreyscha iboralarning talaffuzi va ovozi bilan.", L_ko: "Koreyscha", L_ru: "Ruscha", L_uz: "O‘zbekcha",
    tr_ph: "So‘z yoki ibora kiriting…", tr_go: "Tarjima qilish", tr_swap: "Tillarni almashtirish", tr_pron: "Talaffuz", tr_copy: "Nusxalash", tr_copied: "Nusxalandi", tr_listen: "Tinglash",
    tr_hist: "Oxirgi tarjimalar", tr_ex: "Misollar", tr_err: "Tarjima hozir ishlamayapti. Bir daqiqadan keyin qayta urinib ko‘ring.", tr_same: "Turli tillarni tanlang.", tr_empty: "Tarjima uchun matn kiriting.",
    tr_demo: "Demo rejim: faqat trenajyor lug‘atidagi so‘zlar tarjima qilinadi (masalan: 안전모, каска, kaska).", tr_miss: "Demo rejimda bu so‘z yo‘q. To‘liq tarjima Firebase AI Logic ulangandan keyin ishlaydi.",
    tr_ai: "Sun’iy intellekt (Gemini) tarjima qiladi. Muhim iboralarni o‘qituvchi bilan tekshiring.", speaking: "Eshitilmoqda…", loading_voice: "Ovoz yuklanmoqda…",
    no_ko_voice: "Qurilmada koreys ovozi topilmadi. Qo‘shish: Windows — Sozlamalar → Vaqt va til → Nutq → Ovoz qo‘shish → Koreys; Android — Sozlamalar → Nutq sintezi → Google → Ovoz ma’lumotlarini o‘rnatish → Koreys; iPhone — Sozlamalar → Universal kirish → Og‘zaki kontent → Ovozlar → Koreys. Keyin brauzerni qayta ishga tushiring. Kompyuterdagi Google Chrome’da koreys ovozi odatda bor.", tr_wait: "Tarjima qilinmoqda…",
    lvl: "Daraja", xp: "tajriba", xp_to: "keyingi daraja", streak: "kun ketma-ket", streak0: "Bugun seriyani boshlang", road_t: "합격 sari yo‘l", road_p: "Eng yaxshi natija 80% va undan yuqori bo‘lsa, mavzu o‘tilgan hisoblanadi.",
    badges_t: "Yutuqlar", b_first: "Birinchi qadam", b_first_d: "Birinchi testni topshirish", b_five: "Beshta test", b_five_d: "5 ta testni topshirish", b_sharp: "Mergan", b_sharp_d: "80% va undan yuqori natija",
    b_exam: "Imtihonchi", b_exam_d: "Sinov imtihonini topshirish", b_streak3: "Uch kun ketma-ket", b_streak3_d: "3 kun ketma-ket shug‘ullanish", b_words20: "So‘z bilimdoni", b_words20_d: "20 ta so‘z o‘rganish",
    res_great: "Ajoyib natija! Shunday davom eting.", res_good: "Yaxshi! Yana ozgina — va 80% bo‘ladi.", res_low: "Hechqisi yo‘q — xatolarni ko‘rib chiqing va yana urinib ko‘ring.", xp_gain: "tajriba olindi",
    game_t: "O‘qish — o‘yindek", game_p: "Har bir to‘g‘ri javob uchun tajriba, ketma-ket kunlar seriyasi va yutuqlar uchun nishonlar. 합격ga qanchalik yaqinlashayotganingiz ko‘rinadi.",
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

// ---- иконки (контурные, 24×24) и кольцо прогресса
const IC = {
  cabinet: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
  topics: '<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2"/>',
  exam: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M9 2h6"/>',
  words: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/><path d="M9 8h7"/>',
  plans: '<rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M2.5 10h19M6.5 15h4"/>',
  profile: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
  admin: '<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
  t1: '<path d="M4 15a8 8 0 0 1 16 0"/><path d="M2.5 15h19v3h-19zM10 7.2V11M14 7.2V11"/>',
  t2: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.2L3.5 17.3a1.8 1.8 0 0 0 2.6 2.6l5.8-5.8a4 4 0 0 0 5.2-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/>',
  t3: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1.1-4.6A8 8 0 1 1 21 12z"/><path d="M8.5 11h7M8.5 14h4"/>',
  t5: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5h6v2M3 13h18"/>',
  t4: '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  play: '<path d="M7 4.5v15l12-7.5z"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  cal: '<rect x="3" y="4" width="18" height="17" rx="3"/><path d="M3 9h18M8 2v4M16 2v4"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  flame: '<path d="M12 22c4.4 0 7-3 7-6.8 0-3.6-2.5-6-4.2-8.2-.4 2.2-1.5 3.6-2.8 4.3C12.4 8 11 5 8.5 2.5 8.6 6.6 5 9.5 5 15.2 5 19 7.6 22 12 22z"/><path d="M12 22c-1.8 0-3-1.3-3-3 0-2 1.6-3 3-4.8 1.4 1.8 3 2.8 3 4.8 0 1.7-1.2 3-3 3z"/>',
  star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
  flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
  translate: '<path d="M4 5h8M8 3v2M5.5 5c.8 3 3 5.5 5.5 6.5M10.5 5c-.8 3.5-3.2 6.5-6 8"/><path d="M13 21l4-10 4 10M14.5 17.5h5"/>',
  swap: '<path d="M7 4L3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7"/>',
  copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h8"/>',
  speaker: '<path d="M11 5L6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>',
};
const icon = (k, s = 22) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[k] || ""}</svg>`;
const LOOK = { t1: { c: "#E07A5F", bg: "#FCEDE8", ch: "안" }, t2: { c: "#3A5A98", bg: "#EAEFF8", ch: "공" }, t3: { c: "#2A9D8F", bg: "#E6F4F1", ch: "말" }, t4: { c: "#1F3864", bg: "#E4E9F3", ch: "듣" }, t5: { c: "#6B7280", bg: "#EEF0F3", ch: "사" } };
const look = (tp) => LOOK[tp?.id] || (tp?.section === "listening" ? LOOK.t4 : LOOK.t2);
const dayKey = (ms) => { const d = new Date(ms); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
// Игровые показатели считаются из уже сохранённых результатов — новых полей в базе не нужно.
function game(st, known) {
  const xp = st.att.reduce((s, a) => s + (a.score || 0) * 10, 0) + known * 5;
  const LV = 200, level = Math.floor(xp / LV) + 1, into = xp % LV;
  const days = new Set(st.att.map((a) => dayKey(a.createdAt)));
  let streak = 0; const d = new Date();
  if (!days.has(dayKey(d))) d.setDate(d.getDate() - 1);
  while (days.has(dayKey(d))) { streak++; d.setDate(d.getDate() - 1); }
  const best = st.att.reduce((m, a) => Math.max(m, a.percent || 0), 0);
  const badges = [["first", "check", st.att.length >= 1], ["five", "topics", st.att.length >= 5], ["sharp", "star", best >= 80],
    ["exam", "exam", st.exams.length >= 1], ["streak3", "flame", streak >= 3], ["words20", "words", known >= 20]];
  return { xp, level, into, LV, streak, badges };
}
function confetti() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const c = document.createElement("canvas"); c.width = innerWidth; c.height = innerHeight;
  c.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:60"; document.body.appendChild(c);
  const x = c.getContext("2d"), cols = ["#E07A5F", "#2A9D8F", "#1F3864", "#8FA8D6", "#F2C14E"];
  const P = Array.from({ length: 140 }, () => ({ x: innerWidth / 2 + (Math.random() - .5) * 120, y: innerHeight * .35, vx: (Math.random() - .5) * 14, vy: -Math.random() * 14 - 4, s: 5 + Math.random() * 6, r: Math.random() * 6, c: cols[Math.floor(Math.random() * cols.length)] }));
  let f = 0;
  (function step() {
    x.clearRect(0, 0, c.width, c.height);
    for (const p of P) { p.vy += .42; p.x += p.vx; p.y += p.vy; p.r += .15; x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.fillStyle = p.c; x.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); x.restore(); }
    if (++f < 110) requestAnimationFrame(step); else c.remove();
  })();
}
const ROAD_CSS = `<style>
.road{list-style:none;margin:0;padding:0;display:flex;position:relative;gap:4px}
.road::before{content:"";position:absolute;left:6%;right:6%;top:27px;border-top:3px dashed var(--sky)}
.road li{flex:1;display:grid;justify-items:center;text-align:center;gap:6px;position:relative;font-size:13px;font-weight:600;color:var(--gray)}
.road .dot{width:56px;height:56px;border-radius:50%;display:grid;place-items:center;background:#fff;border:3px solid var(--line);color:var(--gray);position:relative;z-index:1;transition:transform .2s}
.road li:hover .dot{transform:scale(1.08)}
.road .done .dot{background:var(--teal);border-color:var(--teal);color:#fff}
.road .cur .dot{border-color:var(--coral);color:var(--coral2);box-shadow:0 0 0 6px rgba(224,122,95,.18);animation:glow 1.8s ease-in-out infinite}
.road .goal .dot{background:var(--navy);border-color:var(--navy);color:#fff;font:900 22px "Noto Sans KR",sans-serif}
.road .done{color:var(--ink)}.road .pc{font:700 12px Montserrat,sans-serif;color:var(--teal)}.road .cur .pc{color:var(--coral2)}
@media (max-width:640px){.road{flex-direction:column;gap:12px}.road::before{left:27px;right:auto;top:20px;bottom:20px;border-top:0;border-left:3px dashed var(--sky)}
  .road li{grid-template-columns:auto 1fr auto;justify-items:start;text-align:left;align-items:center;gap:14px;font-size:15px}}
</style>`;
function road(st) {
  const nodes = trackTopics().map((tp) => {
    const v = st.byTopic[tp.id]; const best = v ? Math.max(...v) : null;
    return { label: tl(tp, "title"), ic: topicIcon(tp), state: best === null ? "" : best >= 80 ? "done" : "cur", pc: best };
  });
  const eb = st.exams.reduce((m, a) => Math.max(m, a.percent || 0), -1);
  nodes.push({ label: t("nav_exam"), ic: "exam", state: eb < 0 ? "" : eb >= 80 ? "done" : "cur", pc: eb < 0 ? null : eb });
  return `${ROAD_CSS}<ol class="road">${nodes.map((n) => `<li class="${n.state}"><span class="dot">${icon(n.state === "done" ? "check" : n.ic, 24)}</span><span>${esc(n.label)}</span><span class="pc">${n.pc === null ? "" : n.pc + "%"}</span></li>`).join("")}<li class="goal"><span class="dot">합</span><span style="color:var(--navy)">합격</span><span class="pc"></span></li></ol>`;
}
const topicIcon = (tp) => IC[tp.id] ? tp.id : tp.section === "listening" ? "t4" : "t1";
const ring = (pct, size = 64, color = "var(--teal)", label = "", track = "var(--sand2)", text = "var(--navy)") => {
  const r = 15.5, c = 2 * Math.PI * r, v = Math.max(0, Math.min(100, pct || 0));
  return `<svg width="${size}" height="${size}" viewBox="0 0 36 36" role="img" aria-label="${v}%"><circle cx="18" cy="18" r="${r}" fill="none" stroke="${track}" stroke-width="3.2"/><circle cx="18" cy="18" r="${r}" fill="none" stroke="${color}" stroke-width="3.2" stroke-linecap="round" stroke-dasharray="${(c * v) / 100} ${c}" transform="rotate(-90 18 18)"/><text x="18" y="${label ? 18.2 : 19.6}" text-anchor="middle" font-family="Montserrat" font-weight="800" font-size="${label ? 8 : 8.5}" fill="${text}">${label || v + "%"}</text></svg>`;
};

try { S.lang = localStorage.getItem("eps-lang") || "ru"; } catch {}
S.track = "factory";
try { S.track = localStorage.getItem("eps-track") === "office" ? "office" : "factory"; } catch {}
const trackOf = (id) => S.topics.find((x) => x.id === id)?.track || (id === "t5" ? "office" : "factory");
const trackTopics = () => S.topics.filter((tp) => trackOf(tp.id) === S.track);
const trackSwitch = () => `<div class="trsw" role="group" aria-label="${esc(t("track_t"))}"><span class="muted small">${t("track_t")}</span><div class="seg">${[["factory", "track_f"], ["office", "track_o"]].map(([k, l]) => `<button type="button" data-track="${k}" aria-pressed="${S.track === k}">${t(l)}</button>`).join("")}</div></div>
<style>.trsw{display:flex;align-items:center;gap:12px;flex-wrap:wrap}.trsw .seg{display:inline-flex;background:var(--sand2);border-radius:999px;padding:4px}.trsw .seg button{border:0;background:transparent;font:700 15px Inter,sans-serif;color:var(--navy);padding:9px 20px;border-radius:999px;cursor:pointer;min-height:40px}.trsw .seg button[aria-pressed=true]{background:var(--navy);color:#fff}</style>`;
document.addEventListener("click", (e) => { const b = e.target.closest?.("[data-track]"); if (!b || b.dataset.track === S.track) return; S.track = b.dataset.track; try { localStorage.setItem("eps-track", S.track); } catch {} render(); });

// ------------------------------------------------------------ навигация
const gname = (g) => g[S.lang] || g.ru;
async function grammar() {
  const st = await stats();
  const g = GRAMMAR.find((x) => x.id === S.gramId);
  const best = (id) => { const v = st.att.filter((a) => a.type === "grammar" && a.topic === "g:" + id).map((a) => a.percent); return v.length ? Math.max(...v) : null; };
  const css = `<style>.gcard{background:#fff;border:0;border-radius:20px;box-shadow:var(--sh);padding:18px;text-align:left;display:grid;gap:6px;cursor:pointer;font:inherit;color:var(--ink);min-height:104px}.gcard:hover{transform:translateY(-3px)}.gcard .f{font:800 22px "Noto Sans KR",sans-serif;color:var(--navy)}.gex{background:#fff;border-radius:16px;padding:14px 16px;box-shadow:var(--sh);display:grid;gap:2px}.gex .k{font:700 20px "Noto Sans KR",sans-serif;color:var(--navy)}</style>`;
  if (g) {
    const b = best(g.id);
    return `${css}<section class="stack" style="max-width:720px;margin:0 auto">
      <button class="btn ghost" data-gback type="button" style="justify-self:start"><span style="display:inline-flex;transform:scaleX(-1)">${icon("arrow", 16)}</span> ${t("gram_back")}</button>
      <div><span class="kicker">${g.level}</span><h1 class="ko" style="font-size:clamp(30px,6vw,44px)">${esc(g.form)}</h1><p class="muted">${esc(gname(g))}</p></div>
      <div class="card stack"><h3>${t("gram_rule")}</h3><p>${esc(S.lang === "uz" ? g.rule_uz : g.rule_ru)}</p></div>
      <div class="stack"><h3>${t("gram_ex")}</h3>${g.examples.map((e) => `<div class="gex"><span class="k">${esc(e.ko)}</span><span>${esc(e[S.lang] || e.ru)}</span></div>`).join("")}</div>
      <button class="btn coral block" data-gtest type="button">${icon("play", 16)} ${t("gram_test")}</button>
      ${b !== null ? `<p class="small muted">${t("gram_best")}: ${b}%</p>` : ""}
      <p class="small muted">${t("gram_note")}</p></section>`;
  }
  return `${css}<section class="stack"><div><span class="kicker">${t("gram_k")}</span><h1 style="font-size:clamp(28px,4vw,38px)">${t("gram_t")}</h1><p class="muted">${t("gram_p")}</p></div>
    ${["1A", "1B"].map((L) => `<h2 style="font-size:22px">${L}</h2><div class="grid2">${GRAMMAR.filter((x) => x.level === L).map((x) => { const b = best(x.id); return `<button class="gcard" data-gram="${x.id}" type="button"><span class="f">${esc(x.form)}</span><span>${esc(gname(x))}</span><span class="small muted">${b === null ? "" : t("gram_best") + ": " + b + "%"}</span></button>`; }).join("")}</div>`).join("")}
    <p class="small muted">${t("gram_note")}</p></section>`;
}
const VIEWS = { home, auth, cabinet, topics, exam, words, translate, plans, profile, admin, grammar };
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
    const items = [["cabinet", "nav_cab"], ["topics", "nav_topics"], ["exam", "nav_exam"], ["words", "nav_words"], ["translate", "nav_tr"], ["plans", "nav_plans"], ["profile", "nav_profile"]];
    if (S.admin) items.push(["admin", "nav_admin"]);
    nav.innerHTML = items.map(([k, l]) => `<a href="#${k}" ${k === v || (v === "quiz" && k === "topics") ? 'aria-current="page"' : ""}>${icon(k, 20)}<span class="l">${t(l)}</span><span class="s">${t(l + "_s") === l + "_s" ? t(l) : t(l + "_s")}</span></a>`).join("");
  }
  document.body.classList.toggle("tabs", !!S.user);
  const banner = S.api?.mode === "demo" ? `<div class="note demo row between" style="gap:8px"><span>${t("demo")}</span><button class="btn ghost" style="min-height:36px;padding:0 14px" id="reset-demo">${t("resetDemo")}</button></div>` : "";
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
  .map(([k, price, d, per], i) => `<div class="tariff ${i === 1 ? "hot" : ""}">
    ${i === 2 ? `<span class="ribbon">−${fmt(PRICES.month * 3 - PRICES.exam)} ${t("sum")}</span>` : ""}
    <h3>${t(k)}</h3>
    <p class="price">${fmt(price)} <small>${price ? t(per) : t("sum")}</small></p>
    <ul class="feat">${t(d).split(/, | \+ /).map((x) => `<li>${icon("check", 18)}<span>${esc(x[0].toUpperCase() + x.slice(1))}</span></li>`).join("")}</ul>
    ${withButtons && k !== "free" ? `<button class="btn ${i === 1 ? "coral" : ""} block" data-order="${k}">${t("order")}</button>` : ""}
  </div>`).join("");
const TARIFF_CSS = `<style>
.tariff{position:relative;background:#fff;border-radius:var(--r);padding:26px 22px;box-shadow:var(--sh);display:flex;flex-direction:column;gap:12px}
.tariff.hot{background:var(--navy);color:#fff;transform:translateY(-6px)}.tariff.hot h3,.tariff.hot .price{color:#fff}.tariff.hot .feat svg{color:var(--coral)}
.tariff .price{font:800 34px/1.1 Montserrat,sans-serif;color:var(--navy);white-space:nowrap}.tariff .price small{font:600 14px Inter,sans-serif;opacity:.75}
.feat{list-style:none;margin:0 0 6px;padding:0;display:grid;gap:8px;font-size:15px;flex:1}.feat li{display:flex;gap:8px;align-items:flex-start}.feat svg{color:var(--teal);flex:none;margin-top:2px}
.ribbon{position:absolute;top:-11px;right:18px;background:var(--coral);color:#fff;font:700 12px Inter,sans-serif;padding:5px 11px;border-radius:99px;white-space:nowrap}
</style>`;

async function home() {
  const tiles = "합격안전작업공장시험기계".split("");
  return `<style>
  .hero{background:var(--navy);color:#fff;margin-top:-22px;padding-block:clamp(36px,6vw,72px);position:relative;overflow:hidden}
  .hero::before{content:"합격 안전 작업 공장 시험";position:absolute;inset:auto -40px -60px auto;font:900 clamp(90px,16vw,200px)/1 "Noto Sans KR",sans-serif;color:rgba(255,255,255,.04);white-space:nowrap;pointer-events:none}
  .hero .in{display:grid;grid-template-columns:1.1fr .9fr;gap:40px;align-items:center;position:relative}
  .hero h1{color:#fff}.hero h1 .ko{color:var(--coral)}
  .hero p.lead{font-size:clamp(16px,2vw,19px);color:#D5DEEE;max-width:34em}
  .hero .trust{display:flex;align-items:center;gap:14px;margin-top:6px;color:#C9D6EE;font-size:14px}
  .hero .trust b{font:800 28px Montserrat,sans-serif;color:#fff}
  .mock{justify-self:center;position:relative;width:min(300px,100%)}
  .mock .ph{background:#0F1A30;border-radius:34px;padding:10px;box-shadow:0 30px 60px -20px rgba(0,0,0,.6);transform:rotate(-3deg)}
  .mock .sc{background:var(--sand);border-radius:26px;padding:16px;color:var(--ink);display:grid;gap:9px;font-size:13px}
  .mock .o{background:#fff;border:1.5px solid var(--line);border-radius:10px;padding:8px 10px;display:flex;gap:8px;align-items:center}
  .mock .o i{font:700 11px Montserrat;font-style:normal;width:20px;height:20px;border-radius:6px;background:var(--sand2);display:grid;place-items:center;color:var(--navy)}
  .mock .o.ok{border-color:var(--teal);background:var(--tealbg)}.mock .o.ok i{background:var(--teal);color:#fff}
  .float{position:absolute;background:#fff;color:var(--ink);border-radius:14px;padding:8px 12px;box-shadow:0 12px 28px -10px rgba(0,0,0,.5);font-size:13px;font-weight:600;display:flex;gap:8px;align-items:center}
  .float.a{left:-30px;bottom:14%}.float.b{right:-16px;top:-16px;background:var(--coral);color:#fff}
  .why .card{display:grid;gap:12px;transition:transform .2s}.why .card:hover{transform:translateY(-4px)}
  .tiles span{position:absolute;color:rgba(255,255,255,.08);font-weight:900;animation:floaty 6s ease-in-out infinite}
  .game{display:grid;grid-template-columns:1fr 1.2fr;gap:28px;align-items:center}
  .gstat{display:flex;gap:12px;flex-wrap:wrap}.gstat>div{flex:1;min-width:110px;border-radius:18px;padding:14px;display:grid;gap:4px}
  @media (max-width:760px){.game{grid-template-columns:1fr}}
  .stat{display:grid;grid-template-columns:auto 1fr;gap:22px;align-items:center}
  .stat .num{font:800 clamp(56px,10vw,88px)/1 Montserrat,sans-serif;color:var(--coral)}
  @media (max-width:760px){.hero .in{grid-template-columns:1fr}.mock{margin-top:18px}.float.a{left:-6px}.float.b{right:-2px}.stat{grid-template-columns:1fr;gap:6px}}
  </style>${TARIFF_CSS}
  <section class="hero bleed"><div class="tiles" aria-hidden="true">${tiles.map((ch, i) => `<span class="ko" style="left:${(i * 37) % 95}%;top:${(i * 53) % 85}%;animation-delay:${(i % 6) * .7}s;font-size:${22 + (i % 4) * 10}px">${ch}</span>`).join("")}</div><div class="in">
    <div class="stack" style="gap:22px">
      <span class="tag" style="background:rgba(255,255,255,.12);color:#fff;justify-self:start">EPS-TOPIK · E-9</span>
      <h1>${t("hero_t").replace("합격", '<span class="ko">합격</span>')}</h1>
      <p class="lead">${t("hero_p")}</p>
      <div class="row"><a class="btn coral" href="#auth" data-mode="register">${t("start_free")} ${icon("arrow", 18)}</a><a class="btn ghost" style="color:#fff;border-color:rgba(255,255,255,.45)" href="#auth" data-mode="login">${t("have_acc")}</a></div>
    </div>
    <div class="mock" aria-hidden="true">
      <div class="ph"><div class="sc">
        <div class="row between"><b class="mont" style="color:var(--navy)">${t("reading")} · 7/20</b><span class="tag coral">D-45</span></div>
        <div class="bar" style="height:6px"><i style="width:35%;background:var(--navy)"></i></div>
        <p class="ko" style="font-size:16px;font-weight:700;margin:4px 0">안전모를 쓰세요.</p>
        <div class="o"><i>A</i>${S.lang === "uz" ? "Qo‘lqopni yechish" : "Снять перчатки"}</div>
        <div class="o ok"><i>B</i>${S.lang === "uz" ? "Kaskani kiyish" : "Надеть каску"}</div>
        <div class="o"><i>C</i>${S.lang === "uz" ? "Dastgohni o‘chirish" : "Выключить станок"}</div>
        <div style="background:var(--tealbg);border-radius:10px;padding:8px 10px"><b style="color:var(--teal)">${t("correct")}</b> <span class="ko">안전모</span> — ${S.lang === "uz" ? "kaska" : "каска"}</div>
      </div></div>
      <div class="float a">${icon("chart", 18)} +12%</div>
      <div class="float b">${icon("check", 16)} 합격</div>
    </div>
  </div></section>

  <section class="stack" style="gap:34px;margin-top:34px">
    <div class="card stat"><span class="num">29%</span><div><p style="font-size:18px;font-weight:600">${t("fact")}</p><p class="small muted" style="margin-top:6px">${t("fact_src")}</p></div></div>
    <div class="grid3 why">${[["topics", "b1t", "b1p", "navy"], ["t1", "b2t", "b2p", "coral"], ["chart", "b3t", "b3p", "teal"]].map(([ic, a, b, c]) => `<div class="card"><span class="ic ${c}">${icon(ic, 24)}</span><h3>${t(a)}</h3><p class="muted">${t(b)}</p></div>`).join("")}</div>
    <div class="card game">
      <div class="stack" style="gap:12px"><span class="kicker">${t("game_t")}</span><h2>${t("road_t").replace("합격", '<span class="ko" style="color:var(--coral)">합격</span>')}</h2><p class="muted">${t("game_p")}</p>
        <div class="gstat"><div style="background:var(--coralbg)"><span style="color:var(--coral2)">${icon("flame", 26)}</span><b class="mont" style="color:var(--navy)">7 ${t("streak")}</b></div><div style="background:var(--navybg)"><span style="color:var(--navy)">${icon("star", 26)}</span><b class="mont" style="color:var(--navy)">${t("lvl")} 3</b></div><div style="background:var(--tealbg)"><span style="color:var(--teal)">${icon("check", 26)}</span><b class="mont" style="color:var(--navy)">${t("badges_t")}</b></div></div></div>
      <div>${road({ byTopic: { t1: [92], t2: [64] }, exams: [] })}</div>
    </div>
    <div class="stack"><span class="kicker">${t("plans_t")}</span><div class="grid3" style="padding-top:8px">${tariffCards(false)}</div><p class="small muted">${t("honest")}</p></div>
  </section>`;
}

bind.home = () => document.querySelectorAll("[data-mode]").forEach((a) => a.addEventListener("click", () => (S.authMode = a.dataset.mode)));

// ------------------------------------------------------------ Э2 Вход / регистрация
async function auth() {
  const reg = (S.authMode || "register") === "register";
  return `<style>.authwrap{display:grid;grid-template-columns:1fr 1fr;max-width:900px;margin:0 auto;border-radius:24px;overflow:hidden;box-shadow:var(--sh);background:#fff}
  .authside{background:var(--navy);color:#fff;padding:36px;display:flex;flex-direction:column;gap:18px;justify-content:center;position:relative;overflow:hidden}
  .authside::after{content:"합";position:absolute;right:-30px;bottom:-70px;font:900 240px/1 "Noto Sans KR";color:rgba(255,255,255,.05)}
  .authside li{display:flex;gap:10px;align-items:center;color:#D5DEEE}.authside li svg{color:var(--coral)}
  @media (max-width:760px){.authwrap{grid-template-columns:1fr}.authside{display:none}}</style>
  <div class="authwrap"><div class="authside"><h2 style="color:#fff">${t("hero_t").replace("합격", '<span class="ko" style="color:var(--coral)">합격</span>')}</h2>
  <ul style="list-style:none;padding:0;margin:0;display:grid;gap:12px">${["b1t", "b2t", "b3t"].map((k) => `<li>${icon("check", 20)}${t(k)}</li>`).join("")}</ul></div>
  <section class="card" style="box-shadow:none;padding:32px">
    <div class="row" role="tablist" style="margin-bottom:8px;background:var(--sand);padding:4px;border-radius:16px;gap:4px">
      <button class="btn ${reg ? "" : "ghost"}" id="tab-reg" style="flex:1;${reg ? "" : "border:0"}">${t("register")}</button>
      <button class="btn ${reg ? "ghost" : ""}" id="tab-log" style="flex:1;${reg ? "border:0" : ""}">${t("login")}</button></div>
    <form id="auth-form" novalidate>
      ${reg ? `<label for="f-name">${t("name")}</label><input id="f-name" autocomplete="given-name" required>` : ""}
      <label for="f-phone">${t("phone")}</label>
      <div style="display:flex;gap:8px;align-items:center"><span class="tag gray" style="min-height:50px;padding:0 14px;border-radius:14px;font-size:16px">+998</span><input id="f-phone" inputmode="tel" autocomplete="tel" placeholder="${t("phone_ph")}" required></div>
      <label for="f-pass">${t("pass")}</label><input id="f-pass" type="password" autocomplete="${reg ? "new-password" : "current-password"}" required>
      ${reg ? `<label for="f-lang">${t("lang")}</label><select id="f-lang"><option value="uz" ${S.lang === "uz" ? "selected" : ""}>O‘zbekcha</option><option value="ru" ${S.lang === "ru" ? "selected" : ""}>Русский</option></select>` : ""}
      <p class="err" id="f-err" role="alert"></p>
      <button class="btn coral block" id="f-submit">${reg ? t("do_register") : t("do_login")}</button>
    </form></section></div>`;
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
  const prog = await S.api.getWordProgress().catch(() => ({}));
  const known = Object.values(prog).filter((v) => v === "known").length;
  const g = game(st, known);
  const name = esc(S.profile?.name || "");
  let dnum = null;
  if (S.profile?.examDate) {
    const d = Math.ceil((new Date(S.profile.examDate + "T00:00") - new Date(todayStr() + "T00:00")) / 864e5);
    if (d >= 0) dnum = d;
  }
  return `<style>
  .hero2{background:var(--navy);color:#fff;border-radius:24px;padding:26px;display:grid;grid-template-columns:1fr auto;gap:22px;align-items:center;position:relative;overflow:hidden;box-shadow:var(--sh)}
  .hero2::after{content:"합격";position:absolute;right:-10px;bottom:-46px;font:900 150px/1 "Noto Sans KR",sans-serif;color:rgba(255,255,255,.05);pointer-events:none}
  .ava{width:64px;height:64px;border-radius:20px;background:var(--coral);display:grid;place-items:center;font:800 28px Montserrat,sans-serif;color:#fff;flex:none;transform:rotate(-4deg)}
  .xpbar{height:12px;border-radius:9px;background:rgba(255,255,255,.14);overflow:hidden}.xpbar i{display:block;height:100%;background:linear-gradient(90deg,var(--coral),#F2C14E);border-radius:9px}
  .chips2{display:flex;gap:10px;flex-wrap:wrap;position:relative;z-index:1}
  .chip2{background:rgba(255,255,255,.1);border-radius:18px;padding:12px 14px;display:grid;justify-items:center;min-width:92px}
  .chip2 b{font:800 26px/1 Montserrat,sans-serif}.chip2 span{font-size:12px;color:#C9D6EE;margin-top:4px;text-align:center}
  .flame{color:#F2C14E;animation:floaty 2.4s ease-in-out infinite}
  .badges{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:12px}
  .badge{border-radius:18px;padding:14px 10px;text-align:center;display:grid;justify-items:center;gap:6px;background:var(--sand);color:var(--gray);font-size:13px}
  .badge .bi{width:52px;height:52px;border-radius:50%;display:grid;place-items:center;background:#fff;border:2px dashed var(--line)}
  .badge.on{background:linear-gradient(160deg,#fff,var(--coralbg));color:var(--ink)}.badge.on .bi{background:var(--coral);border:0;color:#fff;box-shadow:0 8px 16px -8px rgba(224,122,95,.9)}
  .badge b{font:700 13px Montserrat,sans-serif;color:inherit}
  @media (max-width:700px){.hero2{grid-template-columns:1fr}}
  </style>
  <section class="stack">
    <div class="hero2">
      <div class="stack" style="gap:12px;position:relative;z-index:1">
        <div class="row" style="gap:14px;flex-wrap:nowrap"><span class="ava">${esc((S.profile?.name || "?")[0].toUpperCase())}</span>
          <div><h1 style="font-size:clamp(24px,4vw,34px);color:#fff">${t("hello")}, ${name}!</h1><span class="tag" style="background:rgba(255,255,255,.14);color:#fff;margin-top:6px">${icon("star", 14)} ${t("lvl")} ${g.level}</span></div></div>
        <div><div class="row between small" style="color:#C9D6EE;margin-bottom:6px"><span><b style="color:#fff">${g.into}</b> / ${g.LV} ${t("xp")}</span><span>${t("xp_to")} ${g.level + 1}</span></div><div class="xpbar"><i style="width:${(g.into / g.LV) * 100}%"></i></div></div>
      </div>
      <div class="chips2">
        <div class="chip2"><span class="flame">${icon("flame", 30)}</span><b>${g.streak}</b><span>${g.streak ? t("streak") : t("streak0")}</span></div>
        ${dnum !== null ? `<div class="chip2" style="background:var(--coral)"><span style="color:#fff">${icon("cal", 26)}</span><b>D-${dnum}</b><span style="color:#fff">${t("days_left")}</span></div>` : `<a class="chip2" href="#profile" style="text-decoration:none;color:#fff"><span style="color:#fff">${icon("cal", 26)}</span><b style="font-size:18px">D-?</b><span>${t("exam_date")}</span></a>`}
      </div>
    </div>
    ${trackSwitch()}<div class="card stack" style="gap:16px"><div class="row between"><h3 class="ko-mix">${t("road_t").replace("합격", '<span class="ko" style="color:var(--coral)">합격</span>')}</h3><span class="small muted">${t("road_p")}</span></div>${road(st)}</div>
    <div class="grid2">
      <div class="card" style="display:grid;gap:14px;background:linear-gradient(135deg,#fff 55%,var(--coralbg))">
        <div class="row" style="gap:14px"><span class="ic coral">${icon("bolt", 24)}</span><div><span class="kicker">${t("daily_t")}</span><p class="mont" style="font-weight:700;font-size:20px;color:var(--navy)">${DAILY} ${t("daily_p")}</p></div></div>
        <p class="small muted">+${DAILY * 10} ${t("xp")}</p>
        <button class="btn coral block" id="daily">${t("daily_go")} ${icon("arrow", 18)}</button>
      </div>
      <div class="card" style="display:grid;grid-template-columns:auto 1fr;gap:20px;align-items:center">
        ${ring(st.avg, 96, st.avg >= 60 ? "var(--teal)" : "var(--coral)", st.att.length ? "" : "—")}
        <div class="stack" style="gap:6px"><h3>${t("stat_t")}</h3><p><span class="big">${st.att.length}</span> <span class="muted small">${t("tests_done")}</span></p><p class="small muted">${t("avg")}: <b style="color:var(--ink)">${st.att.length ? st.avg + "%" : "—"}</b> · ${t("known_n")}: <b style="color:var(--ink)">${known}</b></p></div>
      </div>
    </div>
    <div class="card stack" style="gap:14px"><h3>${t("badges_t")} <span class="muted small">${g.badges.filter((b) => b[2]).length} / ${g.badges.length}</span></h3>
      <div class="badges">${g.badges.map(([k, ic, on]) => `<div class="badge ${on ? "on" : ""}"><span class="bi">${icon(on ? ic : "lock", 24)}</span><b>${t("b_" + k)}</b><span class="small" style="font-size:12px">${t("b_" + k + "_d")}</span></div>`).join("")}</div></div>
    <div class="card"><h3>${t("last_exams")}</h3>${st.exams.length ? `<div class="stack" style="gap:10px;margin-top:14px">${st.exams.slice(0, 5).map((a) => `<div class="row between" style="padding:10px 12px;background:var(--sand);border-radius:12px"><span class="muted small">${new Date(a.createdAt).toLocaleDateString("ru-RU")}</span><b>${a.score}/${a.total} · <span style="color:${a.percent >= 60 ? "var(--teal)" : "var(--coral)"}">${a.percent}%</span></b></div>`).join("")}</div>` : `<div style="text-align:center;padding:20px 0"><span class="ic navy" style="margin:0 auto 10px">${icon("exam", 24)}</span><p class="muted">${t("no_data")}</p><a class="btn ghost" style="margin-top:12px" href="#exam">${t("nav_exam")}</a></div>`}</div>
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
  return `<style>
  .tcard{background:#fff;border-radius:24px;overflow:hidden;box-shadow:var(--sh);display:flex;flex-direction:column;transition:transform .2s,box-shadow .2s}
  .tcard:hover{transform:translateY(-4px);box-shadow:0 18px 40px -18px rgba(31,56,100,.45)}
  .tcard .band{position:relative;height:118px;display:flex;align-items:flex-end;justify-content:space-between;padding:16px 18px;overflow:hidden;color:#fff}
  .tcard .band .wm{position:absolute;right:-6px;top:-26px;font:900 130px/1 "Noto Sans KR",sans-serif;color:rgba(255,255,255,.18)}
  .tcard .band .bigic{width:62px;height:62px;border-radius:18px;background:rgba(255,255,255,.2);display:grid;place-items:center;position:relative}
  .tcard .body{padding:18px;display:grid;gap:12px;flex:1}
  .tcard.off .band{filter:grayscale(.6) opacity(.75)}
  </style>
  <section class="stack"><div><span class="kicker">EPS-TOPIK</span><h1 style="font-size:clamp(28px,4vw,38px)">${t("topics_t")}</h1></div><a class="btn ghost" href="#grammar" style="justify-self:start">${icon("words", 18)} ${t("gram_link")}</a>${trackSwitch()}<div class="grid2">${trackTopics().map((tp) => {
    const n = all.filter((q) => q.topic === tp.id).length; const open = n > 0;
    const v = st.byTopic[tp.id]; const best = v ? Math.max(...v) : null;
    const L = look(tp);
    return `<div class="tcard ${open ? "" : "off"}">
      <div class="band" style="background:linear-gradient(135deg,${L.c},${L.c}CC)"><span class="wm ko">${L.ch}</span><span class="bigic">${icon(topicIcon(tp), 32)}</span>
        ${best !== null ? `<span class="tag" style="background:#fff;color:${L.c};position:relative">${best >= 80 ? icon("check", 14) : ""} ${best}%</span>` : `<span class="tag" style="background:rgba(255,255,255,.22);color:#fff;position:relative">${n} ${t("q_count")}</span>`}</div>
      <div class="body">
        <div class="row" style="gap:6px"><span class="tag" style="background:${L.bg};color:${L.c}">${t(tp.section)}</span>${tp.free ? `<span class="tag gray">${t("free")}</span>` : ""}</div>
        <h3>${esc(tl(tp, "title"))}</h3>
        <div class="bar"><i style="width:${best || 0}%;background:${L.c}"></i></div>
        ${open ? `<button class="btn block" style="background:${L.c}" data-topic="${esc(tp.id)}">${icon("play", 16)} ${t("daily_go")}</button>` : `<button class="btn ghost block" data-locked="1">${icon("lock", 18)} ${t("locked")}</button>`}
      </div>
    </div>`; }).join("")}</div></section>`;
}

bind.grammar = () => {
  document.querySelectorAll("[data-gram]").forEach((b) => (b.onclick = () => { S.gramId = b.dataset.gram; render(); window.scrollTo(0, 0); }));
  $("[data-gback]")?.addEventListener("click", () => { S.gramId = null; render(); });
  $("[data-gtest]")?.addEventListener("click", () => { const g = GRAMMAR.find((x) => x.id === S.gramId); startQuiz({ type: "grammar", topic: "g:" + g.id, qs: g.quiz.map((q) => ({ ...q, topic: "g:" + g.id })), title: g.form }); });
};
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
// ---- Озвучка корейского: ждём загрузки голосов, ищем корейский, обходим известные ошибки Chrome.
function koVoices() {
  return new Promise((res) => {
    if (!("speechSynthesis" in window)) return res([]);
    const pick = () => speechSynthesis.getVoices().filter((v) => /^ko/i.test(v.lang) || /korean|한국/i.test(v.name));
    let list = pick(); if (list.length) return res(list);
    let done = false;
    const fin = () => { if (!done) { done = true; res(pick()); } };
    speechSynthesis.addEventListener?.("voiceschanged", fin, { once: true });
    setTimeout(fin, 1500);
  });
}
// Озвучка: 1) голос Google с сервера (работает на любом устройстве), 2) если не вышло — голос устройства, 3) иначе подсказка.
let AC = null;
const ttsCache = new Map();
function pcmToWav(pcm, rate = 24000) {
  const h = new ArrayBuffer(44), v = new DataView(h), w = (o, s) => [...s].forEach((ch, i) => v.setUint8(o + i, ch.charCodeAt(0)));
  w(0, "RIFF"); v.setUint32(4, 36 + pcm.length, true); w(8, "WAVE"); w(12, "fmt "); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
  v.setUint32(24, rate, true); v.setUint32(28, rate * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); w(36, "data"); v.setUint32(40, pcm.length, true);
  const out = new Uint8Array(44 + pcm.length); out.set(new Uint8Array(h), 0); out.set(pcm, 44); return out;
}
function playBytes(ctx, bytes, mime) {
  const isWav = bytes[0] === 0x52 && bytes[1] === 0x49 && bytes[2] === 0x46 && bytes[3] === 0x46; // "RIFF"
  const rate = Number((/rate=(\d+)/.exec(mime || "") || [])[1]) || 24000;
  const wav = isWav ? bytes : pcmToWav(bytes, rate);
  return ctx.decodeAudioData(wav.buffer.slice(wav.byteOffset, wav.byteOffset + wav.byteLength)).then((buf) => new Promise((res) => {
    const src = ctx.createBufferSource(); src.buffer = buf; src.connect(ctx.destination); src.onended = res; src.start();
  }));
}
async function sayKo(text, btn, noteEl) {
  // AudioContext создаём сразу в обработчике нажатия — иначе iPhone не разрешит звук
  try { AC ||= new (window.AudioContext || window.webkitAudioContext)(); AC.resume(); } catch {}
  const lbl = btn?.querySelector(".lbl"), old = lbl?.textContent;
  const setL = (k) => { if (lbl) lbl.textContent = k ? t(k) : old; };
  if (btn) btn.disabled = true;
  try {
    if (S.api?.ttsKo && AC) {
      try {
        setL("loading_voice");
        let a = ttsCache.get(text);
        if (!a) { a = await S.api.ttsKo(text); ttsCache.set(text, a); }
        setL("speaking"); await playBytes(AC, a.bytes, a.mime); return;
      } catch (e) { console.warn("Озвучка Google недоступна, пробую голос устройства:", e?.message || e); }
    }
    const voices = await koVoices();
    if (!voices.length) { if (noteEl) noteEl.hidden = false; return; }
    const v = voices.find((x) => /google/i.test(x.name)) || voices.find((x) => x.localService) || voices[0];
    speechSynthesis.cancel(); await new Promise((r) => setTimeout(r, 120));
    setL("speaking");
    await new Promise((res) => {
      const parts = String(text).split(/(?<=[.!?。])\s+/).filter(Boolean);
      parts.forEach((p, i) => {
        const u = new SpeechSynthesisUtterance(p); u.voice = v; u.lang = v.lang || "ko-KR"; u.rate = 0.85;
        if (i === parts.length - 1) u.onend = res;
        u.onerror = () => { if (noteEl) noteEl.hidden = false; res(); };
        speechSynthesis.speak(u);
      });
      speechSynthesis.resume(); setTimeout(res, 20000);
    });
  } finally { setL(""); if (btn) btn.disabled = false; }
}
function speak(text) { sayKo(text, $("#play"), $("#voice-note")); }
async function quizView() {
  const Q = S.quiz;
  if (Q.done) return resultView();
  const q = Q.qs[Q.i]; const exam = Q.type === "exam"; const chosen = Q.answers[Q.i];
  const reveal = !exam && chosen !== undefined;
  const opts = q.order.map((oi, k) => {
    let cls = "";
    if (reveal && oi === q.correct) cls = "ok";
    else if (reveal && oi === chosen) cls = "bad";
    else if (exam && oi === chosen) cls = "sel";
    return `<button class="opt ${cls}" data-o="${oi}" ${reveal ? "disabled" : ""}><span class="lt">${reveal && oi === q.correct ? icon("check", 16) : "ABCD"[k]}</span><span class="ko">${esc(q.opts[oi])}</span></button>`;
  }).join("");
  const last = Q.i === Q.qs.length - 1;
  const segs = Q.qs.map((_, i) => `<i class="${i < Q.i || (i === Q.i && chosen !== undefined) ? (exam ? "d" : Q.answers[i] === Q.qs[i].correct ? "g" : "r") : i === Q.i ? "c" : ""}"></i>`).join("");
  return `<style>
  .opt{display:flex;align-items:center;gap:12px;width:100%;text-align:left;min-height:56px;padding:10px 14px;margin:10px 0;border:2px solid var(--line);border-radius:16px;background:#fff;font-size:18px;cursor:pointer;color:var(--ink);transition:border-color .15s,transform .1s}
  .opt:hover:not(:disabled){border-color:var(--navy3);transform:translateX(2px)}.opt:disabled{cursor:default}
  .opt .lt{flex:none;width:32px;height:32px;border-radius:10px;background:var(--sand2);display:grid;place-items:center;font:700 14px Montserrat,sans-serif;color:var(--navy)}
  .opt.ok{border-color:var(--teal);background:var(--tealbg)}.opt.ok .lt{background:var(--teal);color:#fff}
  .opt.bad{border-color:var(--coral);background:var(--coralbg)}.opt.bad .lt{background:var(--coral);color:#fff}
  .opt.sel{border-color:var(--navy);background:var(--navybg)}.opt.sel .lt{background:var(--navy);color:#fff}
  .segs{display:flex;gap:4px}.segs i{flex:1;height:7px;border-radius:9px;background:var(--sand2)}.segs i.c{background:var(--navy3)}.segs i.g{background:var(--teal)}.segs i.r{background:var(--coral)}.segs i.d{background:var(--navy)}
  </style>
  <section style="max-width:680px;margin:0 auto" class="stack">
    <div class="row between"><span class="tag navy">${esc(Q.title)}</span>${exam ? `<span class="tag coral" id="timer" aria-live="polite" style="font-size:15px;padding:6px 12px">${t("time_left")} …</span>` : ""}</div>
    <div class="segs" aria-hidden="true">${segs}</div>
    <div class="card" style="padding:26px">
      <p class="kicker" style="color:var(--gray)">${t("question")} ${Q.i + 1} ${t("of")} ${Q.qs.length}</p>
      ${q.audio ? `<button class="btn ghost" id="play" style="margin:12px 0 0">${icon("t4", 20)} <span class="lbl">${t("listen")}</span></button><div class="note demo small" id="voice-note" hidden style="margin-top:10px">${t("no_voice")} <span class="ko">${esc(q.audio)}</span><br><br>${t("no_ko_voice")}</div>` : ""}
      <p class="ko" style="font-size:clamp(20px,3vw,24px);font-weight:700;margin:14px 0 8px;color:var(--navy);line-height:1.4">${esc(q.ko)}</p>
      ${opts}
      ${reveal ? `<div class="note ${chosen === q.correct ? "ok" : "demo"}" style="margin-top:12px;font-size:15px"><b style="color:${chosen === q.correct ? "var(--teal)" : "var(--coral2)"}">${chosen === q.correct ? t("correct") + ` <span class="xpchip">+10 ${t("xp")}</span>` : t("wrong") + " " + t("answer_is") + " " + esc(q.opts[q.correct])}</b><br>${esc(tl(q, "ex"))}</div>` : ""}
    </div>
    <div class="row between">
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
    <div class="card navy" style="display:grid;justify-items:center;gap:10px;text-align:center;padding:30px">
      <span class="kicker">${t("result_t")} · ${esc(Q.title)}</span>
      <div class="pop">${ring(Q.percent, 150, Q.percent >= 60 ? "var(--teal)" : "var(--coral)", "", "rgba(255,255,255,.14)", "#fff")}</div>
      <p class="mont" style="font-weight:700;font-size:20px;color:#fff">${Q.percent >= 80 ? t("res_great") : Q.percent >= 60 ? t("res_good") : t("res_low")}</p>
      <span class="xpchip" style="font-size:16px;padding:8px 14px">${icon("star", 16)} +${Q.score * 10} ${t("xp_gain")}</span>
      <div class="row" style="gap:10px;justify-content:center"><span class="tag teal">${icon("check", 14)} ${t("right_n")}: ${Q.score}</span><span class="tag" style="background:var(--coralbg);color:var(--coral2)">${t("wrong_n")}: ${wrong.length}</span></div>
    </div>
    ${wrong.length ? `<div class="card stack" style="gap:0">${wrong.map((q, i) => `<div style="padding:14px 0;${i ? "border-top:1px solid var(--line)" : ""}"><p class="ko" style="font-weight:700;color:var(--navy)">${esc(q.ko)}</p><p class="small" style="margin-top:4px">${t("answer_is")} <b class="ko" style="color:var(--teal)">${esc(q.opts[q.correct])}</b></p><p class="small muted" style="margin-top:4px">${esc(tl(q, "ex"))}</p></div>`).join("")}</div>` : ""}
    <div class="row">${wrong.length ? `<button class="btn coral" id="retry">${t("retry_err")}</button>` : ""}<button class="btn ghost" id="again">${t("again")}</button><a class="btn ghost" href="#cabinet">${t("to_cab")}</a></div>
  </section>`;
}
function bindResult() {
  const Q = S.quiz;
  if (Q.percent >= 80 && !Q.party) { Q.party = true; setTimeout(confetti, 150); }
  $("#retry")?.addEventListener("click", () => startQuiz({ type: Q.type === "exam" ? "daily" : Q.type, topic: Q.topic, qs: Q.qs.filter((q, i) => Q.answers[i] !== q.correct), title: Q.title }));
  $("#again").onclick = () => startQuiz({ type: Q.type, topic: Q.topic, qs: shuffle(Q.qs), title: Q.title });
}

async function exam() {
  const st = await stats();
  const usedFree = !paid() && st.exams.length >= 1;
  const pool = await S.api.listQuestions({ paid: paid() });
  const n = Math.min(EXAM.n, pool.length);
  return `<section style="max-width:680px;margin:0 auto" class="card stack" >
    <div class="row" style="gap:16px;flex-wrap:nowrap"><span class="ic navy" style="width:60px;height:60px;border-radius:18px">${icon("exam", 30)}</span><div><span class="kicker">EPS-TOPIK</span><h1 style="font-size:clamp(26px,4vw,34px)">${t("exam_t")}</h1></div></div>
    <p>${t("exam_p")}</p>
    <div class="grid2" style="grid-template-columns:1fr 1fr;gap:12px"><div style="background:var(--sand);border-radius:16px;padding:16px"><p class="big">${n}</p><p class="small muted">${t("exam_q")}</p></div><div style="background:var(--sand);border-radius:16px;padding:16px"><p class="big">${EXAM.minutes}</p><p class="small muted">${t("exam_min")}</p></div></div>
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
    <div><span class="kicker">${t("nav_words")}</span><h1 style="font-size:clamp(28px,4vw,36px)">${t("words_t")}</h1></div>${trackSwitch()}
    <div><div class="row between" style="margin-bottom:6px"><span class="muted small">${t("known_n")}</span><b>${known} / ${list.length}</b></div><div class="bar"><i style="width:${list.length ? (known / list.length) * 100 : 0}%"></i></div></div>
    ${w ? `<div class="card navy" style="text-align:center;padding:48px 22px 30px;position:relative;overflow:hidden;min-height:280px;display:grid;align-content:center;gap:6px">
      <span style="position:absolute;left:18px;top:16px" class="tag" >${icon(topicIcon(S.topics.find((x) => x.id === w.topic) || {}), 14)} ${esc(tl(S.topics.find((x) => x.id === w.topic) || {}, "title") || "")}</span>
      <p class="ko" style="font-size:clamp(48px,10vw,64px);font-weight:900;letter-spacing:.02em">${esc(w.ko)}</p>
      <p id="tr" style="font-size:24px;color:var(--coral);font-weight:600" hidden>${esc(w[S.lang] || w.ru)}</p>
      <button class="btn ghost" id="show" style="margin:14px auto 0;color:#fff;border-color:rgba(255,255,255,.5)">${t("show")}</button>
    </div>
    <div class="row"><button class="btn ghost" id="rep" style="flex:1">${t("repeat")}</button><button class="btn teal" style="flex:1" id="know">${icon("check", 18)} ${t("know")}</button></div>`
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

// ------------------------------------------------------------ Переводчик
const TR_EX = { ko: ["안전모를 쓰세요", "창고가 어디예요?", "잠깐 쉬어도 될까요?"], ru: ["Где находится склад?", "Можно мне отдохнуть?", "Я не понимаю, повторите, пожалуйста"], uz: ["Ish qachon tugaydi?", "Men tushunmadim", "Ombor qayerda?"] };
async function translate() {
  S.tr ||= { from: "ko", to: S.lang, text: "", res: null, err: "", busy: false };
  try { S.trHist ||= JSON.parse(localStorage.getItem("eps-tr-hist") || "[]"); } catch { S.trHist ||= []; }
  const T0 = S.tr, langOpt = (sel) => ["ko", "ru", "uz"].map((l) => `<option value="${l}" ${l === sel ? "selected" : ""}>${t("L_" + l)}</option>`).join("");
  const r = T0.res, toKo = T0.to === "ko";
  return `<style>
  .trbox textarea{width:100%;min-height:130px;resize:vertical;border:1.5px solid var(--line);border-radius:16px;padding:14px 16px;font:18px/1.5 "Noto Sans KR",Inter,sans-serif;color:var(--ink);background:#fff}
  .trbox textarea:focus{border-color:var(--navy3);outline:none}
  .langs{display:grid;grid-template-columns:1fr auto 1fr;gap:8px;align-items:center}
  .langs select{padding:8px 8px;font-size:15px;font-weight:600;color:var(--navy)}
  @media (max-width:1000px){.trbox .row.between{padding-right:60px}}
  .swap{width:48px;height:48px;border-radius:50%;border:1.5px solid var(--line);background:#fff;color:var(--navy);display:grid;place-items:center;cursor:pointer}
  .swap:hover{border-color:var(--navy)}
  .trout{font-size:clamp(22px,4vw,30px);font-weight:700;color:var(--navy);line-height:1.35;overflow-wrap:anywhere}
  .hist button{display:flex;justify-content:space-between;gap:12px;width:100%;text-align:left;background:var(--sand);border:0;border-radius:12px;padding:10px 12px;cursor:pointer;color:var(--ink);font-size:15px}
  .hist button:hover{background:var(--sand2)}
  </style>
  <section class="stack" style="max-width:760px;margin:0 auto">
    <div class="row" style="gap:14px;flex-wrap:nowrap"><span class="ic coral" style="width:56px;height:56px;border-radius:16px">${icon("translate", 28)}</span><div><span class="kicker">${t("nav_tr")}</span><h1 style="font-size:clamp(26px,4vw,36px)">${t("tr_t")}</h1></div></div>
    <p class="muted">${t("tr_p")}</p>
    ${S.api?.mode === "demo" ? `<p class="note demo">${t("tr_demo")}</p>` : ""}
    <form class="card trbox stack" id="trf" novalidate style="gap:14px">
      <div class="langs"><select id="tr-from" aria-label="from">${langOpt(T0.from)}</select>
        <button type="button" class="swap" id="tr-swap" aria-label="${t("tr_swap")}" title="${t("tr_swap")}">${icon("swap", 20)}</button>
        <select id="tr-to" aria-label="to">${langOpt(T0.to)}</select></div>
      <textarea id="tr-in" maxlength="${TR_MAX}" placeholder="${t("tr_ph")}" aria-label="${t("tr_ph")}">${esc(T0.text)}</textarea>
      <div class="row between"><span class="small muted" id="tr-cnt">${T0.text.length} / ${TR_MAX}</span><button class="btn coral" id="tr-go" ${T0.busy ? "disabled" : ""}>${T0.busy ? t("tr_wait") : t("tr_go")} ${icon("arrow", 18)}</button></div>
      <div class="row" style="gap:8px"><span class="small muted">${t("tr_ex")}:</span>${(TR_EX[T0.from] || []).map((x) => `<button type="button" class="chip" data-ex="${esc(x)}" style="border:1.5px solid var(--line);background:#fff;border-radius:99px;padding:6px 12px;cursor:pointer;font-size:14px;min-height:36px" ${T0.from === "ko" ? 'lang="ko"' : ""}>${esc(x)}</button>`).join("")}</div>
    </form>
    ${T0.err ? `<p class="note demo" role="alert">${esc(T0.err)}</p>` : ""}
    ${r && (r.translation || r.demoMiss) ? `<div class="card navy stack" style="gap:12px" aria-live="polite">
      <span class="kicker">${t("L_" + T0.to)}</span>
      ${r.demoMiss ? `<p>${t("tr_miss")}</p>` : `<p class="trout ${toKo ? "ko" : ""}" style="color:#fff">${esc(r.translation)}</p>
      ${r.pronunciation ? `<p style="color:#C9D6EE"><b style="color:var(--coral)">${t("tr_pron")}:</b> ${esc(r.pronunciation)}</p>` : ""}
      ${r.note ? `<p class="small" style="color:#C9D6EE">${esc(r.note)}</p>` : ""}
      <div class="row" style="gap:8px">${toKo || T0.from === "ko" ? `<button class="btn light" id="tr-say" style="min-height:42px">${icon("speaker", 18)} <span class="lbl">${t("tr_listen")}</span></button>` : ""}<button class="btn ghost" id="tr-copy" style="min-height:42px;color:#fff;border-color:rgba(255,255,255,.45)">${icon("copy", 18)} ${t("tr_copy")}</button><span class="small" id="tr-msg" style="color:var(--coral)"></span></div>
      <div class="note" id="tr-voice" hidden style="background:rgba(255,255,255,.1);color:#fff">${t("no_ko_voice")}</div>
      ${S.api?.mode !== "demo" ? `<p class="small" style="color:#9DB0D3">${t("tr_ai")}</p>` : ""}`}
    </div>` : ""}
    ${S.trHist.length ? `<div class="card stack hist" style="gap:8px"><h3>${t("tr_hist")}</h3>${S.trHist.slice(0, 6).map((h, i) => `<button data-h="${i}"><span class="${h.from === "ko" ? "ko" : ""}">${esc(h.text)}</span><b class="${h.to === "ko" ? "ko" : ""}" style="color:var(--navy)">${esc(h.translation)}</b></button>`).join("")}</div>` : ""}
  </section>`;
}
bind.translate = () => {
  const T0 = S.tr, inp = $("#tr-in");
  const sync = () => { T0.text = inp.value; T0.from = $("#tr-from").value; T0.to = $("#tr-to").value; };
  inp.addEventListener("input", () => { $("#tr-cnt").textContent = `${inp.value.length} / ${TR_MAX}`; });
  $("#tr-from").onchange = () => { sync(); if (T0.from === T0.to) T0.to = T0.from === "ko" ? S.lang : "ko"; T0.res = null; render(); };
  $("#tr-to").onchange = () => { sync(); if (T0.from === T0.to) T0.from = T0.to === "ko" ? S.lang : "ko"; T0.res = null; render(); };
  $("#tr-swap").onclick = () => { sync(); [T0.from, T0.to] = [T0.to, T0.from]; if (T0.res?.translation) { T0.text = T0.res.translation; T0.res = null; } render(); };
  document.querySelectorAll("[data-ex]").forEach((b) => (b.onclick = () => { inp.value = b.dataset.ex; $("#trf").requestSubmit(); }));
  document.querySelectorAll("[data-h]").forEach((b) => (b.onclick = () => { const h = S.trHist[+b.dataset.h]; Object.assign(T0, { from: h.from, to: h.to, text: h.text, res: { translation: h.translation, pronunciation: h.pronunciation || "", note: h.note || "" }, err: "" }); render(); }));
  $("#tr-say")?.addEventListener("click", () => sayKo(T0.to === "ko" ? T0.res.translation : T0.text, $("#tr-say"), $("#tr-voice")));
  $("#tr-copy")?.addEventListener("click", async () => { try { await navigator.clipboard.writeText(T0.res.translation); $("#tr-msg").textContent = t("tr_copied"); } catch {} });
  $("#trf").addEventListener("submit", async (e) => {
    e.preventDefault(); sync();
    T0.text = T0.text.trim().slice(0, TR_MAX); T0.err = "";
    if (!T0.text) { T0.err = t("tr_empty"); return render(); }
    if (T0.from === T0.to) { T0.err = t("tr_same"); return render(); }
    T0.busy = true; T0.res = null; render();
    try {
      T0.res = await S.api.translate(T0.text, T0.from, T0.to);
      if (T0.res.translation) {
        S.trHist = [{ from: T0.from, to: T0.to, text: T0.text, ...T0.res }, ...S.trHist.filter((h) => !(h.text === T0.text && h.to === T0.to))].slice(0, 10);
        try { localStorage.setItem("eps-tr-hist", JSON.stringify(S.trHist)); } catch {}
      }
    } catch (x) { console.error(x); T0.err = t("tr_err"); }
    T0.busy = false; if ((location.hash || "").slice(1) === "translate") render();
  });
};

// ------------------------------------------------------------ Э9 Тарифы
async function plans() {
  const order = await S.api.getOrder();
  const cur = paid() ? `${t(S.plan.plan)} · ${t("until")} ${S.plan.until.toLocaleDateString("ru-RU")}` : t("free");
  return `${TARIFF_CSS}<section class="stack"><div><span class="kicker">${t("nav_plans")}</span><h1 style="font-size:clamp(28px,4vw,36px)">${t("plans_t")}</h1></div>
    <div class="card row between"><span class="row" style="gap:12px"><span class="ic teal">${icon("plans", 22)}</span><span>${t("plans_cur")}: <b>${cur}</b></span></span>${paid() ? `<span class="tag teal">${t("order_active")}</span>` : ""}</div>
    ${order && order.status === "pending" ? `<p class="note ok">${t("order_pending")}</p>` : ""}
    <div class="grid3" style="padding-top:10px">${tariffCards(true)}</div>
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
  return `<section style="max-width:520px;margin:0 auto" class="card"><div class="row" style="gap:14px"><span class="ic navy" style="width:56px;height:56px;border-radius:50%;font:800 22px Montserrat,sans-serif">${esc((p.name || "?")[0].toUpperCase())}</span><div><span class="kicker">${t("nav_profile")}</span><h1 style="font-size:28px">${esc(p.name || t("profile_t"))}</h1></div></div>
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
  { const lq = S.api.listQuestions.bind(S.api), lw = S.api.listWords.bind(S.api);
    S.api.listQuestions = async (o) => (await lq(o)).filter((q) => trackOf(q.topic) === S.track);
    S.api.listWords = async (o) => (await lw(o)).filter((w) => trackOf(w.topic) === S.track); }
  S.api.onAuth(async (u) => {
    S.user = u;
    if (u) { await refreshUser(); if (S.profile?.lang && S.profile.lang !== S.lang) setLang(S.profile.lang, false); S.topics = await S.api.listTopics().catch(() => []); }
    else { S.profile = null; S.plan = { plan: "free" }; S.admin = false; S.quiz = null; }
    render();
  });
})();
