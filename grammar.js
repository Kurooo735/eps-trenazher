// Грамматика, уровни 1A–1B. Авторские объяснения и примеры (не копия учебника).
export const GRAMMAR = [
 {
  "id": "g01",
  "level": "1A",
  "form": "은 / 는",
  "ru": "Тема предложения",
  "uz": "Gap mavzusi (ega-mavzu)",
  "rule_ru": "Частица показывает, о чём мы говорим. После слова, оканчивающегося на гласную, ставится 는, после согласной — 은.",
  "rule_uz": "Yuklama gapda nima haqida gapirayotganimizni bildiradi. Unli bilan tugagan so‘zdan keyin 는, undosh bilan tugagan so‘zdan keyin 은 qo‘yiladi.",
  "short_ru": "после гласной 는, после согласной 은",
  "short_uz": "unlidan keyin 는, undoshdan keyin 은",
  "examples": [
   {
    "ko": "저는 학생이에요.",
    "ru": "Я студент.",
    "uz": "Men talabaman."
   },
   {
    "ko": "이것은 책이에요.",
    "ru": "Это книга.",
    "uz": "Bu kitob."
   },
   {
    "ko": "오늘은 월요일이에요.",
    "ru": "Сегодня понедельник.",
    "uz": "Bugun dushanba."
   }
  ],
  "quiz": [
   {
    "id": "g01q1",
    "ko": "저___ 학생이에요.",
    "opts": [
     "는",
     "은",
     "가",
     "를"
    ],
    "correct": 0,
    "ex_ru": "Верно: «저는 학생이에요.». Правило: после гласной 는, после согласной 은.",
    "ex_uz": "To‘g‘ri: «저는 학생이에요.». Qoida: unlidan keyin 는, undoshdan keyin 은."
   },
   {
    "id": "g01q2",
    "ko": "책___ 비싸요.",
    "opts": [
     "은",
     "는",
     "도",
     "에"
    ],
    "correct": 0,
    "ex_ru": "Верно: «책은 비싸요.». Правило: после гласной 는, после согласной 은.",
    "ex_uz": "To‘g‘ri: «책은 비싸요.». Qoida: unlidan keyin 는, undoshdan keyin 은."
   },
   {
    "id": "g01q3",
    "ko": "선생님___ 한국 사람이에요.",
    "opts": [
     "은",
     "는",
     "를",
     "에서"
    ],
    "correct": 0,
    "ex_ru": "Верно: «선생님은 한국 사람이에요.». Правило: после гласной 는, после согласной 은.",
    "ex_uz": "To‘g‘ri: «선생님은 한국 사람이에요.». Qoida: unlidan keyin 는, undoshdan keyin 은."
   }
  ]
 },
 {
  "id": "g02",
  "level": "1A",
  "form": "이에요 / 예요",
  "ru": "Быть: «это есть…»",
  "uz": "Bog‘lovchi: «… dir / …man»",
  "rule_ru": "Так говорят «я — …», «это — …». После согласной: 이에요, после гласной: 예요. Отрицание: 이/가 아니에요.",
  "rule_uz": "«Men — …», «bu — …» deyish uchun. Undoshdan keyin 이에요, unlidan keyin 예요. Inkor: 이/가 아니에요.",
  "short_ru": "после согласной 이에요, после гласной 예요",
  "short_uz": "undoshdan keyin 이에요, unlidan keyin 예요",
  "examples": [
   {
    "ko": "저는 의사예요.",
    "ru": "Я врач.",
    "uz": "Men shifokorman."
   },
   {
    "ko": "이것은 책이에요.",
    "ru": "Это книга.",
    "uz": "Bu kitob."
   },
   {
    "ko": "제 친구는 가수예요.",
    "ru": "Мой друг — певец.",
    "uz": "Do‘stim — qo‘shiqchi."
   }
  ],
  "quiz": [
   {
    "id": "g02q1",
    "ko": "저는 의사___.",
    "opts": [
     "예요",
     "이에요",
     "아니에요",
     "있어요"
    ],
    "correct": 0,
    "ex_ru": "Верно: «저는 의사예요.». Правило: после согласной 이에요, после гласной 예요.",
    "ex_uz": "To‘g‘ri: «저는 의사예요.». Qoida: undoshdan keyin 이에요, unlidan keyin 예요."
   },
   {
    "id": "g02q2",
    "ko": "이것은 책___.",
    "opts": [
     "이에요",
     "예요",
     "아니에요",
     "없어요"
    ],
    "correct": 0,
    "ex_ru": "Верно: «이것은 책이에요.». Правило: после согласной 이에요, после гласной 예요.",
    "ex_uz": "To‘g‘ri: «이것은 책이에요.». Qoida: undoshdan keyin 이에요, unlidan keyin 예요."
   },
   {
    "id": "g02q3",
    "ko": "제 친구는 가수___.",
    "opts": [
     "예요",
     "이에요",
     "아니에요",
     "있어요"
    ],
    "correct": 0,
    "ex_ru": "Верно: «제 친구는 가수예요.». Правило: после согласной 이에요, после гласной 예요.",
    "ex_uz": "To‘g‘ri: «제 친구는 가수예요.». Qoida: undoshdan keyin 이에요, unlidan keyin 예요."
   }
  ]
 },
 {
  "id": "g03",
  "level": "1A",
  "form": "이 / 가",
  "ru": "Подлежащее",
  "uz": "Ega (kim? nima?)",
  "rule_ru": "Частица выделяет того, кто совершает действие или обладает признаком. После гласной — 가, после согласной — 이. С 아니에요 тоже: 책이 아니에요.",
  "rule_uz": "Yuklama ish-harakatni bajaruvchini yoki belgi egasini ajratib ko‘rsatadi. Unlidan keyin 가, undoshdan keyin 이. 아니에요 bilan ham: 책이 아니에요.",
  "short_ru": "после гласной 가, после согласной 이",
  "short_uz": "unlidan keyin 가, undoshdan keyin 이",
  "examples": [
   {
    "ko": "비가 와요.",
    "ru": "Идёт дождь.",
    "uz": "Yomg‘ir yog‘yapti."
   },
   {
    "ko": "친구가 와요.",
    "ru": "Друг приходит.",
    "uz": "Do‘st kelyapti."
   },
   {
    "ko": "이것은 가방이 아니에요.",
    "ru": "Это не сумка.",
    "uz": "Bu sumka emas."
   }
  ],
  "quiz": [
   {
    "id": "g03q1",
    "ko": "친구___ 와요.",
    "opts": [
     "가",
     "이",
     "를",
     "에서"
    ],
    "correct": 0,
    "ex_ru": "Верно: «친구가 와요.». Правило: после гласной 가, после согласной 이.",
    "ex_uz": "To‘g‘ri: «친구가 와요.». Qoida: unlidan keyin 가, undoshdan keyin 이."
   },
   {
    "id": "g03q2",
    "ko": "날씨___ 좋아요.",
    "opts": [
     "가",
     "이",
     "를",
     "에"
    ],
    "correct": 0,
    "ex_ru": "Верно: «날씨가 좋아요.». Правило: после гласной 가, после согласной 이.",
    "ex_uz": "To‘g‘ri: «날씨가 좋아요.». Qoida: unlidan keyin 가, undoshdan keyin 이."
   },
   {
    "id": "g03q3",
    "ko": "이것은 가방___ 아니에요.",
    "opts": [
     "이",
     "가",
     "를",
     "에서"
    ],
    "correct": 0,
    "ex_ru": "Верно: «이것은 가방이 아니에요.». Правило: после гласной 가, после согласной 이.",
    "ex_uz": "To‘g‘ri: «이것은 가방이 아니에요.». Qoida: unlidan keyin 가, undoshdan keyin 이."
   }
  ]
 },
 {
  "id": "g04",
  "level": "1A",
  "form": "있어요 / 없어요",
  "ru": "Есть / нет",
  "uz": "Bor / yo‘q",
  "rule_ru": "있어요 — «есть», «находится», 없어요 — «нет». Предмет обозначается частицей 이/가: 시간이 없어요. Место — с 에: 집에 있어요.",
  "rule_uz": "있어요 — «bor», «turibdi», 없어요 — «yo‘q». Narsa 이/가 bilan: 시간이 없어요. Joy 에 bilan: 집에 있어요.",
  "short_ru": "있어요 — есть, 없어요 — нет",
  "short_uz": "있어요 — bor, 없어요 — yo‘q",
  "examples": [
   {
    "ko": "집에 있어요.",
    "ru": "Я дома.",
    "uz": "Uydaman."
   },
   {
    "ko": "시간이 없어요.",
    "ru": "У меня нет времени.",
    "uz": "Vaqtim yo‘q."
   },
   {
    "ko": "돈이 있어요.",
    "ru": "У меня есть деньги.",
    "uz": "Pulim bor."
   }
  ],
  "quiz": [
   {
    "id": "g04q1",
    "ko": "У меня нет времени: 시간이 ___.",
    "opts": [
     "없어요",
     "있어요",
     "아니에요",
     "예요"
    ],
    "correct": 0,
    "ex_ru": "Верно: «У меня нет времени: 시간이 없어요.». Правило: 있어요 — есть, 없어요 — нет.",
    "ex_uz": "To‘g‘ri: «У меня нет времени: 시간이 없어요.». Qoida: 있어요 — bor, 없어요 — yo‘q."
   },
   {
    "id": "g04q2",
    "ko": "Он дома: 그는 집에 ___.",
    "opts": [
     "있어요",
     "없어요",
     "아니에요",
     "이에요"
    ],
    "correct": 0,
    "ex_ru": "Верно: «Он дома: 그는 집에 있어요.». Правило: 있어요 — есть, 없어요 — нет.",
    "ex_uz": "To‘g‘ri: «Он дома: 그는 집에 있어요.». Qoida: 있어요 — bor, 없어요 — yo‘q."
   },
   {
    "id": "g04q3",
    "ko": "Есть вопрос: 질문이 ___.",
    "opts": [
     "있어요",
     "없어요",
     "아니에요",
     "예요"
    ],
    "correct": 0,
    "ex_ru": "Верно: «Есть вопрос: 질문이 있어요.». Правило: 있어요 — есть, 없어요 — нет.",
    "ex_uz": "To‘g‘ri: «Есть вопрос: 질문이 있어요.». Qoida: 있어요 — bor, 없어요 — yo‘q."
   }
  ]
 },
 {
  "id": "g05",
  "level": "1A",
  "form": "을 / 를",
  "ru": "Прямое дополнение",
  "uz": "To‘ldiruvchi (kimni? nimani?)",
  "rule_ru": "Частица ставится после слова, на которое направлено действие. После согласной — 을, после гласной — 를.",
  "rule_uz": "Yuklama ish-harakat qaratilgan so‘zdan keyin qo‘yiladi. Undoshdan keyin 을, unlidan keyin 를.",
  "short_ru": "после согласной 을, после гласной 를",
  "short_uz": "undoshdan keyin 을, unlidan keyin 를",
  "examples": [
   {
    "ko": "밥을 먹어요.",
    "ru": "Я ем рис (еду).",
    "uz": "Ovqat yeyman."
   },
   {
    "ko": "물을 마셔요.",
    "ru": "Я пью воду.",
    "uz": "Suv ichaman."
   },
   {
    "ko": "영화를 봐요.",
    "ru": "Я смотрю фильм.",
    "uz": "Kino ko‘raman."
   }
  ],
  "quiz": [
   {
    "id": "g05q1",
    "ko": "커피___ 마셔요.",
    "opts": [
     "를",
     "을",
     "가",
     "에서"
    ],
    "correct": 0,
    "ex_ru": "Верно: «커피를 마셔요.». Правило: после согласной 을, после гласной 를.",
    "ex_uz": "To‘g‘ri: «커피를 마셔요.». Qoida: undoshdan keyin 을, unlidan keyin 를."
   },
   {
    "id": "g05q2",
    "ko": "책___ 읽어요.",
    "opts": [
     "을",
     "를",
     "가",
     "에"
    ],
    "correct": 0,
    "ex_ru": "Верно: «책을 읽어요.». Правило: после согласной 을, после гласной 를.",
    "ex_uz": "To‘g‘ri: «책을 읽어요.». Qoida: undoshdan keyin 을, unlidan keyin 를."
   },
   {
    "id": "g05q3",
    "ko": "한국어___ 공부해요.",
    "opts": [
     "를",
     "을",
     "이",
     "에"
    ],
    "correct": 0,
    "ex_ru": "Верно: «한국어를 공부해요.». Правило: после согласной 을, после гласной 를.",
    "ex_uz": "To‘g‘ri: «한국어를 공부해요.». Qoida: undoshdan keyin 을, unlidan keyin 를."
   }
  ]
 },
 {
  "id": "g06",
  "level": "1A",
  "form": "-아요 / -어요",
  "ru": "Вежливая форма настоящего времени",
  "uz": "Hozirgi zamon, hurmatli shakl",
  "rule_ru": "К основе глагола или прилагательного добавляют окончание. Если в основе последний гласный ㅏ или ㅗ — 아요, в остальных случаях — 어요. У глаголов на 하다 — 해요.",
  "rule_uz": "Fe’l yoki sifat o‘zagiga qo‘shimcha qo‘shiladi. O‘zakning oxirgi unlisi ㅏ yoki ㅗ bo‘lsa — 아요, boshqa hollarda — 어요. 하다 bilan tugasa — 해요.",
  "short_ru": "ㅏ/ㅗ → 아요, остальные → 어요, 하다 → 해요",
  "short_uz": "ㅏ/ㅗ → 아요, qolganlari → 어요, 하다 → 해요",
  "examples": [
   {
    "ko": "가요.",
    "ru": "Иду.",
    "uz": "Boraman."
   },
   {
    "ko": "먹어요.",
    "ru": "Ем.",
    "uz": "Yeyman."
   },
   {
    "ko": "공부해요.",
    "ru": "Учусь.",
    "uz": "O‘qiyman."
   }
  ],
  "quiz": [
   {
    "id": "g06q1",
    "ko": "먹다 → ___",
    "opts": [
     "먹어요",
     "먹아요",
     "먹해요",
     "먹요"
    ],
    "correct": 0,
    "ex_ru": "Верно: «먹다 → 먹어요». Правило: ㅏ/ㅗ → 아요, остальные → 어요, 하다 → 해요.",
    "ex_uz": "To‘g‘ri: «먹다 → 먹어요». Qoida: ㅏ/ㅗ → 아요, qolganlari → 어요, 하다 → 해요."
   },
   {
    "id": "g06q2",
    "ko": "공부하다 → ___",
    "opts": [
     "공부해요",
     "공부하어요",
     "공부아요",
     "공부어요"
    ],
    "correct": 0,
    "ex_ru": "Верно: «공부하다 → 공부해요». Правило: ㅏ/ㅗ → 아요, остальные → 어요, 하다 → 해요.",
    "ex_uz": "To‘g‘ri: «공부하다 → 공부해요». Qoida: ㅏ/ㅗ → 아요, qolganlari → 어요, 하다 → 해요."
   },
   {
    "id": "g06q3",
    "ko": "좋다 → ___",
    "opts": [
     "좋아요",
     "좋어요",
     "좋해요",
     "좋요"
    ],
    "correct": 0,
    "ex_ru": "Верно: «좋다 → 좋아요». Правило: ㅏ/ㅗ → 아요, остальные → 어요, 하다 → 해요.",
    "ex_uz": "To‘g‘ri: «좋다 → 좋아요». Qoida: ㅏ/ㅗ → 아요, qolganlari → 어요, 하다 → 해요."
   }
  ]
 },
 {
  "id": "g07",
  "level": "1A",
  "form": "에",
  "ru": "Место назначения и время",
  "uz": "Yo‘nalish joyi va vaqt",
  "rule_ru": "Частица 에 показывает, куда идут, где что-то находится, и в какое время происходит действие: 학교에 가요, 7시에 일어나요.",
  "rule_uz": "에 qayerga borilishini, narsa qayerda turishini va ish qaysi vaqtda bo‘lishini bildiradi: 학교에 가요, 7시에 일어나요.",
  "short_ru": "куда / где находится / когда",
  "short_uz": "qayerga / qayerda turibdi / qachon",
  "examples": [
   {
    "ko": "학교에 가요.",
    "ru": "Иду в школу.",
    "uz": "Maktabga boraman."
   },
   {
    "ko": "7시에 일어나요.",
    "ru": "Встаю в 7 часов.",
    "uz": "Soat 7 da turaman."
   },
   {
    "ko": "서울에 있어요.",
    "ru": "Нахожусь в Сеуле.",
    "uz": "Seulda turibman."
   }
  ],
  "quiz": [
   {
    "id": "g07q1",
    "ko": "회사___ 가요.",
    "opts": [
     "에",
     "에서",
     "를",
     "이"
    ],
    "correct": 0,
    "ex_ru": "Верно: «회사에 가요.». Правило: куда / где находится / когда.",
    "ex_uz": "To‘g‘ri: «회사에 가요.». Qoida: qayerga / qayerda turibdi / qachon."
   },
   {
    "id": "g07q2",
    "ko": "아침 일곱 시___ 일어나요.",
    "opts": [
     "에",
     "에서",
     "를",
     "가"
    ],
    "correct": 0,
    "ex_ru": "Верно: «아침 일곱 시에 일어나요.». Правило: куда / где находится / когда.",
    "ex_uz": "To‘g‘ri: «아침 일곱 시에 일어나요.». Qoida: qayerga / qayerda turibdi / qachon."
   },
   {
    "id": "g07q3",
    "ko": "집___ 있어요.",
    "opts": [
     "에",
     "에서",
     "를",
     "가"
    ],
    "correct": 0,
    "ex_ru": "Верно: «집에 있어요.». Правило: куда / где находится / когда.",
    "ex_uz": "To‘g‘ri: «집에 있어요.». Qoida: qayerga / qayerda turibdi / qachon."
   }
  ]
 },
 {
  "id": "g08",
  "level": "1A",
  "form": "에서",
  "ru": "Место действия",
  "uz": "Ish-harakat joyi",
  "rule_ru": "Частица 에서 показывает, где происходит действие: 도서관에서 공부해요. Также означает «из, от»: 집에서 와요.",
  "rule_uz": "에서 ish-harakat qayerda bo‘lishini bildiradi: 도서관에서 공부해요. Shuningdek «dan» ma’nosida: 집에서 와요.",
  "short_ru": "где происходит действие (в отличие от 에)",
  "short_uz": "ish qayerda bajariladi (에 dan farqli)",
  "examples": [
   {
    "ko": "도서관에서 공부해요.",
    "ru": "Занимаюсь в библиотеке.",
    "uz": "Kutubxonada o‘qiyman."
   },
   {
    "ko": "식당에서 먹어요.",
    "ru": "Ем в столовой.",
    "uz": "Oshxonada yeyman."
   },
   {
    "ko": "집에서 일해요.",
    "ru": "Работаю дома.",
    "uz": "Uyda ishlayman."
   }
  ],
  "quiz": [
   {
    "id": "g08q1",
    "ko": "공장___ 일해요.",
    "opts": [
     "에서",
     "에",
     "을",
     "가"
    ],
    "correct": 0,
    "ex_ru": "Верно: «공장에서 일해요.». Правило: где происходит действие (в отличие от 에).",
    "ex_uz": "To‘g‘ri: «공장에서 일해요.». Qoida: ish qayerda bajariladi (에 dan farqli)."
   },
   {
    "id": "g08q2",
    "ko": "식당___ 밥을 먹어요.",
    "opts": [
     "에서",
     "에",
     "를",
     "가"
    ],
    "correct": 0,
    "ex_ru": "Верно: «식당에서 밥을 먹어요.». Правило: где происходит действие (в отличие от 에).",
    "ex_uz": "To‘g‘ri: «식당에서 밥을 먹어요.». Qoida: ish qayerda bajariladi (에 dan farqli)."
   },
   {
    "id": "g08q3",
    "ko": "우리는 학교___ 가요.",
    "opts": [
     "에",
     "에서",
     "이",
     "가"
    ],
    "correct": 0,
    "ex_ru": "Верно: «우리는 학교에 가요.». Правило: где происходит действие (в отличие от 에).",
    "ex_uz": "To‘g‘ri: «우리는 학교에 가요.». Qoida: ish qayerda bajariladi (에 dan farqli)."
   }
  ]
 },
 {
  "id": "g09",
  "level": "1A",
  "form": "도",
  "ru": "Тоже",
  "uz": "Ham",
  "rule_ru": "Частица 도 означает «тоже, и». Она ставится вместо 은/는, 이/가, 을/를: 저도 학생이에요.",
  "rule_uz": "도 «ham» ma’nosini beradi. 은/는, 이/가, 을/를 o‘rniga qo‘yiladi: 저도 학생이에요.",
  "short_ru": "заменяет 은/는, 이/가, 을/를",
  "short_uz": "은/는, 이/가, 을/를 o‘rnini bosadi",
  "examples": [
   {
    "ko": "저도 학생이에요.",
    "ru": "Я тоже студент.",
    "uz": "Men ham talabaman."
   },
   {
    "ko": "물도 마셔요.",
    "ru": "Воду тоже пью.",
    "uz": "Suv ham ichaman."
   },
   {
    "ko": "친구도 와요.",
    "ru": "Друг тоже придёт.",
    "uz": "Do‘st ham keladi."
   }
  ],
  "quiz": [
   {
    "id": "g09q1",
    "ko": "Я тоже студент: 저___ 학생이에요.",
    "opts": [
     "도",
     "는",
     "를",
     "에서"
    ],
    "correct": 0,
    "ex_ru": "Верно: «Я тоже студент: 저도 학생이에요.». Правило: заменяет 은/는, 이/가, 을/를.",
    "ex_uz": "To‘g‘ri: «Я тоже студент: 저도 학생이에요.». Qoida: 은/는, 이/가, 을/를 o‘rnini bosadi."
   },
   {
    "id": "g09q2",
    "ko": "Ем и яблоко тоже: 사과___ 먹어요.",
    "opts": [
     "도",
     "를",
     "는",
     "에서"
    ],
    "correct": 0,
    "ex_ru": "Верно: «Ем и яблоко тоже: 사과도 먹어요.». Правило: заменяет 은/는, 이/가, 을/를.",
    "ex_uz": "To‘g‘ri: «Ем и яблоко тоже: 사과도 먹어요.». Qoida: 은/는, 이/가, 을/를 o‘rnini bosadi."
   },
   {
    "id": "g09q3",
    "ko": "Он тоже врач: 그___ 의사예요.",
    "opts": [
     "도",
     "를",
     "에서",
     "에"
    ],
    "correct": 0,
    "ex_ru": "Верно: «Он тоже врач: 그도 의사예요.». Правило: заменяет 은/는, 이/가, 을/를.",
    "ex_uz": "To‘g‘ri: «Он тоже врач: 그도 의사예요.». Qoida: 은/는, 이/가, 을/를 o‘rnini bosadi."
   }
  ]
 },
 {
  "id": "g10",
  "level": "1A",
  "form": "안",
  "ru": "Отрицание «не»",
  "uz": "Inkor «emas»",
  "rule_ru": "Слово 안 ставят перед глаголом или прилагательным: 안 가요 — «не иду». У глаголов на 하다: 공부 안 해요.",
  "rule_uz": "안 fe’l yoki sifat oldidan qo‘yiladi: 안 가요 — «bormayman». 하다 li fe’llarda: 공부 안 해요.",
  "short_ru": "안 + глагол",
  "short_uz": "안 + fe’l",
  "examples": [
   {
    "ko": "안 가요.",
    "ru": "Не иду.",
    "uz": "Bormayman."
   },
   {
    "ko": "안 먹어요.",
    "ru": "Не ем.",
    "uz": "Yemayman."
   },
   {
    "ko": "안 좋아요.",
    "ru": "Нехорошо.",
    "uz": "Yaxshi emas."
   }
  ],
  "quiz": [
   {
    "id": "g10q1",
    "ko": "Я не иду: 저는 ___ 가요.",
    "opts": [
     "안",
     "아니",
     "없",
     "있"
    ],
    "correct": 0,
    "ex_ru": "Верно: «Я не иду: 저는 안 가요.». Правило: 안 + глагол.",
    "ex_uz": "To‘g‘ri: «Я не иду: 저는 안 가요.». Qoida: 안 + fe’l."
   },
   {
    "id": "g10q2",
    "ko": "Не ем мясо: 고기를 ___ 먹어요.",
    "opts": [
     "안",
     "아니",
     "없",
     "있"
    ],
    "correct": 0,
    "ex_ru": "Верно: «Не ем мясо: 고기를 안 먹어요.». Правило: 안 + глагол.",
    "ex_uz": "To‘g‘ri: «Не ем мясо: 고기를 안 먹어요.». Qoida: 안 + fe’l."
   },
   {
    "id": "g10q3",
    "ko": "Погода нехороша: 날씨가 ___ 좋아요.",
    "opts": [
     "안",
     "아니",
     "없",
     "있"
    ],
    "correct": 0,
    "ex_ru": "Верно: «Погода нехороша: 날씨가 안 좋아요.». Правило: 안 + глагол.",
    "ex_uz": "To‘g‘ri: «Погода нехороша: 날씨가 안 좋아요.». Qoida: 안 + fe’l."
   }
  ]
 },
 {
  "id": "g11",
  "level": "1A",
  "form": "-(으)세요",
  "ru": "Вежливая просьба / уважение",
  "uz": "Iltimos / hurmat shakli",
  "rule_ru": "К основе добавляют 세요, если она оканчивается на гласную, и 으세요, если на согласную. Так вежливо просят и обращаются к старшим: 앉으세요 — «садитесь».",
  "rule_uz": "O‘zak unli bilan tugasa 세요, undosh bilan tugasa 으세요 qo‘shiladi. Iltimos va kattalarga murojaat: 앉으세요 — «o‘tiring».",
  "short_ru": "после гласной 세요, после согласной 으세요",
  "short_uz": "unlidan keyin 세요, undoshdan keyin 으세요",
  "examples": [
   {
    "ko": "앉으세요.",
    "ru": "Садитесь.",
    "uz": "O‘tiring."
   },
   {
    "ko": "가세요.",
    "ru": "Идите.",
    "uz": "Boring."
   },
   {
    "ko": "드세요.",
    "ru": "Кушайте.",
    "uz": "Yeng."
   }
  ],
  "quiz": [
   {
    "id": "g11q1",
    "ko": "읽다 → ___",
    "opts": [
     "읽으세요",
     "읽세요",
     "읽어세요",
     "읽아세요"
    ],
    "correct": 0,
    "ex_ru": "Верно: «읽다 → 읽으세요». Правило: после гласной 세요, после согласной 으세요.",
    "ex_uz": "To‘g‘ri: «읽다 → 읽으세요». Qoida: unlidan keyin 세요, undoshdan keyin 으세요."
   },
   {
    "id": "g11q2",
    "ko": "앉다 → ___",
    "opts": [
     "앉으세요",
     "앉세요",
     "앉어세요",
     "앉아세요"
    ],
    "correct": 0,
    "ex_ru": "Верно: «앉다 → 앉으세요». Правило: после гласной 세요, после согласной 으세요.",
    "ex_uz": "To‘g‘ri: «앉다 → 앉으세요». Qoida: unlidan keyin 세요, undoshdan keyin 으세요."
   },
   {
    "id": "g11q3",
    "ko": "오다 → ___",
    "opts": [
     "오세요",
     "오으세요",
     "오어세요",
     "오아세요"
    ],
    "correct": 0,
    "ex_ru": "Верно: «오다 → 오세요». Правило: после гласной 세요, после согласной 으세요.",
    "ex_uz": "To‘g‘ri: «오다 → 오세요». Qoida: unlidan keyin 세요, undoshdan keyin 으세요."
   }
  ]
 },
 {
  "id": "g12",
  "level": "1B",
  "form": "-았어요 / -었어요",
  "ru": "Прошедшее время",
  "uz": "O‘tgan zamon",
  "rule_ru": "Формируется как настоящее время, но с ㅆ: если в основе последний гласный ㅏ или ㅗ — 았어요, иначе — 었어요, у 하다 — 했어요.",
  "rule_uz": "Hozirgi zamon kabi yasaladi, lekin ㅆ bilan: o‘zakning oxirgi unlisi ㅏ yoki ㅗ bo‘lsa 았어요, aks holda 었어요, 하다 da — 했어요.",
  "short_ru": "ㅏ/ㅗ → 았어요, остальные → 었어요, 하다 → 했어요",
  "short_uz": "ㅏ/ㅗ → 았어요, qolganlari → 었어요, 하다 → 했어요",
  "examples": [
   {
    "ko": "밥을 먹었어요.",
    "ru": "Я поел.",
    "uz": "Ovqat yedim."
   },
   {
    "ko": "학교에 갔어요.",
    "ru": "Я ходил в школу.",
    "uz": "Maktabga bordim."
   },
   {
    "ko": "공부했어요.",
    "ru": "Я учился.",
    "uz": "O‘qidim."
   }
  ],
  "quiz": [
   {
    "id": "g12q1",
    "ko": "먹다 (прошедшее) → ___",
    "opts": [
     "먹었어요",
     "먹았어요",
     "먹했어요",
     "먹어요"
    ],
    "correct": 0,
    "ex_ru": "Верно: «먹다 (прошедшее) → 먹었어요». Правило: ㅏ/ㅗ → 았어요, остальные → 었어요, 하다 → 했어요.",
    "ex_uz": "To‘g‘ri: «먹다 (прошедшее) → 먹었어요». Qoida: ㅏ/ㅗ → 았어요, qolganlari → 었어요, 하다 → 했어요."
   },
   {
    "id": "g12q2",
    "ko": "가다 (прошедшее) → ___",
    "opts": [
     "갔어요",
     "가었어요",
     "가했어요",
     "가아요"
    ],
    "correct": 0,
    "ex_ru": "Верно: «가다 (прошедшее) → 갔어요». Правило: ㅏ/ㅗ → 았어요, остальные → 었어요, 하다 → 했어요.",
    "ex_uz": "To‘g‘ri: «가다 (прошедшее) → 갔어요». Qoida: ㅏ/ㅗ → 았어요, qolganlari → 었어요, 하다 → 했어요."
   },
   {
    "id": "g12q3",
    "ko": "하다 (прошедшее) → ___",
    "opts": [
     "했어요",
     "하았어요",
     "하었어요",
     "하아요"
    ],
    "correct": 0,
    "ex_ru": "Верно: «하다 (прошедшее) → 했어요». Правило: ㅏ/ㅗ → 았어요, остальные → 었어요, 하다 → 했어요.",
    "ex_uz": "To‘g‘ri: «하다 (прошедшее) → 했어요». Qoida: ㅏ/ㅗ → 았어요, qolganlari → 었어요, 하다 → 했어요."
   }
  ]
 },
 {
  "id": "g13",
  "level": "1B",
  "form": "-(으)ㄹ 거예요",
  "ru": "Будущее время и планы",
  "uz": "Kelasi zamon va rejalar",
  "rule_ru": "После основы на гласную добавляют ㄹ 거예요 (가다 → 갈 거예요), после основы на согласную — 을 거예요 (먹다 → 먹을 거예요).",
  "rule_uz": "O‘zak unli bilan tugasa ㄹ 거예요 (가다 → 갈 거예요), undosh bilan tugasa 을 거예요 (먹다 → 먹을 거예요) qo‘shiladi.",
  "short_ru": "после гласной ㄹ 거예요, после согласной 을 거예요",
  "short_uz": "unlidan keyin ㄹ 거예요, undoshdan keyin 을 거예요",
  "examples": [
   {
    "ko": "내일 갈 거예요.",
    "ru": "Завтра пойду.",
    "uz": "Ertaga boraman."
   },
   {
    "ko": "저녁에 먹을 거예요.",
    "ru": "Вечером поем.",
    "uz": "Kechqurun yeyman."
   },
   {
    "ko": "주말에 공부할 거예요.",
    "ru": "На выходных буду учиться.",
    "uz": "Dam olish kunlari o‘qiyman."
   }
  ],
  "quiz": [
   {
    "id": "g13q1",
    "ko": "가다 (будущее) → ___",
    "opts": [
     "갈 거예요",
     "가을 거예요",
     "갔 거예요",
     "가 거예요"
    ],
    "correct": 0,
    "ex_ru": "Верно: «가다 (будущее) → 갈 거예요». Правило: после гласной ㄹ 거예요, после согласной 을 거예요.",
    "ex_uz": "To‘g‘ri: «가다 (будущее) → 갈 거예요». Qoida: unlidan keyin ㄹ 거예요, undoshdan keyin 을 거예요."
   },
   {
    "id": "g13q2",
    "ko": "먹다 (будущее) → ___",
    "opts": [
     "먹을 거예요",
     "먹은 거예요",
     "먹었 거예요",
     "먹ㄹ 거예요"
    ],
    "correct": 0,
    "ex_ru": "Верно: «먹다 (будущее) → 먹을 거예요». Правило: после гласной ㄹ 거예요, после согласной 을 거예요.",
    "ex_uz": "To‘g‘ri: «먹다 (будущее) → 먹을 거예요». Qoida: unlidan keyin ㄹ 거예요, undoshdan keyin 을 거예요."
   },
   {
    "id": "g13q3",
    "ko": "하다 (будущее) → ___",
    "opts": [
     "할 거예요",
     "하을 거예요",
     "했 거예요",
     "하 거예요"
    ],
    "correct": 0,
    "ex_ru": "Верно: «하다 (будущее) → 할 거예요». Правило: после гласной ㄹ 거예요, после согласной 을 거예요.",
    "ex_uz": "To‘g‘ri: «하다 (будущее) → 할 거예요». Qoida: unlidan keyin ㄹ 거예요, undoshdan keyin 을 거예요."
   }
  ]
 },
 {
  "id": "g14",
  "level": "1B",
  "form": "-고 싶어요",
  "ru": "Хочу сделать",
  "uz": "…ishni xohlayman",
  "rule_ru": "К основе глагола добавляют 고 싶어요: 먹고 싶어요 — «хочу есть». Форма не меняется после гласной или согласной.",
  "rule_uz": "Fe’l o‘zagiga 고 싶어요 qo‘shiladi: 먹고 싶어요 — «yegim keladi». Unli yoki undoshdan keyin shakl o‘zgarmaydi.",
  "short_ru": "основа + 고 싶어요",
  "short_uz": "o‘zak + 고 싶어요",
  "examples": [
   {
    "ko": "먹고 싶어요.",
    "ru": "Хочу есть.",
    "uz": "Yegim keladi."
   },
   {
    "ko": "집에 가고 싶어요.",
    "ru": "Хочу домой.",
    "uz": "Uyga ketgim keladi."
   },
   {
    "ko": "자고 싶어요.",
    "ru": "Хочу спать.",
    "uz": "Uxlagim keladi."
   }
  ],
  "quiz": [
   {
    "id": "g14q1",
    "ko": "Хочу пить воду: 물을 마시___ 싶어요.",
    "opts": [
     "고",
     "아서",
     "지만",
     "세요"
    ],
    "correct": 0,
    "ex_ru": "Верно: «Хочу пить воду: 물을 마시고 싶어요.». Правило: основа + 고 싶어요.",
    "ex_uz": "To‘g‘ri: «Хочу пить воду: 물을 마시고 싶어요.». Qoida: o‘zak + 고 싶어요."
   },
   {
    "id": "g14q2",
    "ko": "Хочу домой: 집에 가___ 싶어요.",
    "opts": [
     "고",
     "아서",
     "지만",
     "세요"
    ],
    "correct": 0,
    "ex_ru": "Верно: «Хочу домой: 집에 가고 싶어요.». Правило: основа + 고 싶어요.",
    "ex_uz": "To‘g‘ri: «Хочу домой: 집에 가고 싶어요.». Qoida: o‘zak + 고 싶어요."
   },
   {
    "id": "g14q3",
    "ko": "Хочу учить корейский: 한국어를 배우___ 싶어요.",
    "opts": [
     "고",
     "아서",
     "지만",
     "세요"
    ],
    "correct": 0,
    "ex_ru": "Верно: «Хочу учить корейский: 한국어를 배우고 싶어요.». Правило: основа + 고 싶어요.",
    "ex_uz": "To‘g‘ri: «Хочу учить корейский: 한국어를 배우고 싶어요.». Qoida: o‘zak + 고 싶어요."
   }
  ]
 },
 {
  "id": "g15",
  "level": "1B",
  "form": "-(으)ㄹ 수 있어요 / 없어요",
  "ru": "Могу / не могу",
  "uz": "Qila olaman / qila olmayman",
  "rule_ru": "Форма как у будущего времени: основа + ㄹ/을 수 있어요 — «могу, умею», 없어요 — «не могу». Например: 수영할 수 있어요.",
  "rule_uz": "Kelasi zamon kabi: o‘zak + ㄹ/을 수 있어요 — «qila olaman», 없어요 — «qila olmayman». Masalan: 수영할 수 있어요.",
  "short_ru": "основа + ㄹ/을 수 있어요 / 없어요",
  "short_uz": "o‘zak + ㄹ/을 수 있어요 / 없어요",
  "examples": [
   {
    "ko": "수영할 수 있어요.",
    "ru": "Умею плавать.",
    "uz": "Suzishni bilaman."
   },
   {
    "ko": "매운 음식을 먹을 수 있어요.",
    "ru": "Могу есть острое.",
    "uz": "Achchiq ovqat yeya olaman."
   },
   {
    "ko": "운전할 수 없어요.",
    "ru": "Не могу водить.",
    "uz": "Haydab bilmayman."
   }
  ],
  "quiz": [
   {
    "id": "g15q1",
    "ko": "수영할 ___ 있어요.",
    "opts": [
     "수",
     "거",
     "때",
     "데"
    ],
    "correct": 0,
    "ex_ru": "Верно: «수영할 수 있어요.». Правило: основа + ㄹ/을 수 있어요 / 없어요.",
    "ex_uz": "To‘g‘ri: «수영할 수 있어요.». Qoida: o‘zak + ㄹ/을 수 있어요 / 없어요."
   },
   {
    "id": "g15q2",
    "ko": "매운 음식을 먹을 ___ 있어요.",
    "opts": [
     "수",
     "거",
     "때",
     "데"
    ],
    "correct": 0,
    "ex_ru": "Верно: «매운 음식을 먹을 수 있어요.». Правило: основа + ㄹ/을 수 있어요 / 없어요.",
    "ex_uz": "To‘g‘ri: «매운 음식을 먹을 수 있어요.». Qoida: o‘zak + ㄹ/을 수 있어요 / 없어요."
   },
   {
    "id": "g15q3",
    "ko": "Не могу водить: 운전할 수 ___.",
    "opts": [
     "없어요",
     "있어요",
     "아니에요",
     "예요"
    ],
    "correct": 0,
    "ex_ru": "Верно: «Не могу водить: 운전할 수 없어요.». Правило: основа + ㄹ/을 수 있어요 / 없어요.",
    "ex_uz": "To‘g‘ri: «Не могу водить: 운전할 수 없어요.». Qoida: o‘zak + ㄹ/을 수 있어요 / 없어요."
   }
  ]
 },
 {
  "id": "g16",
  "level": "1B",
  "form": "-아/어 주세요",
  "ru": "Пожалуйста, сделайте для меня",
  "uz": "Iltimos, men uchun qiling",
  "rule_ru": "Вежливая просьба о помощи: основа + 아/어 주세요. Выбор 아/어 — как в -아요/어요: 도와 주세요, 열어 주세요.",
  "rule_uz": "Yordam so‘rab iltimos: o‘zak + 아/어 주세요. 아/어 tanlovi -아요/어요 dagi kabi: 도와 주세요, 열어 주세요.",
  "short_ru": "основа + 아/어 주세요",
  "short_uz": "o‘zak + 아/어 주세요",
  "examples": [
   {
    "ko": "도와 주세요.",
    "ru": "Помогите, пожалуйста.",
    "uz": "Yordam bering."
   },
   {
    "ko": "문을 열어 주세요.",
    "ru": "Откройте дверь, пожалуйста.",
    "uz": "Eshikni oching."
   },
   {
    "ko": "천천히 말해 주세요.",
    "ru": "Говорите медленнее, пожалуйста.",
    "uz": "Sekinroq gapiring."
   }
  ],
  "quiz": [
   {
    "id": "g16q1",
    "ko": "도와 ___.",
    "opts": [
     "주세요",
     "하세요",
     "있어요",
     "가요"
    ],
    "correct": 0,
    "ex_ru": "Верно: «도와 주세요.». Правило: основа + 아/어 주세요.",
    "ex_uz": "To‘g‘ri: «도와 주세요.». Qoida: o‘zak + 아/어 주세요."
   },
   {
    "id": "g16q2",
    "ko": "문을 열어 ___.",
    "opts": [
     "주세요",
     "하세요",
     "있어요",
     "가요"
    ],
    "correct": 0,
    "ex_ru": "Верно: «문을 열어 주세요.». Правило: основа + 아/어 주세요.",
    "ex_uz": "To‘g‘ri: «문을 열어 주세요.». Qoida: o‘zak + 아/어 주세요."
   },
   {
    "id": "g16q3",
    "ko": "천천히 말해 ___.",
    "opts": [
     "주세요",
     "하세요",
     "있어요",
     "가요"
    ],
    "correct": 0,
    "ex_ru": "Верно: «천천히 말해 주세요.». Правило: основа + 아/어 주세요.",
    "ex_uz": "To‘g‘ri: «천천히 말해 주세요.». Qoida: o‘zak + 아/어 주세요."
   }
  ]
 },
 {
  "id": "g17",
  "level": "1B",
  "form": "-지 마세요",
  "ru": "Не делайте",
  "uz": "…ma(ng)",
  "rule_ru": "Запрет или просьба не делать: основа + 지 마세요. Например: 가지 마세요 — «не уходите».",
  "rule_uz": "Taqiq yoki «qilmang» iltimosi: o‘zak + 지 마세요. Masalan: 가지 마세요 — «ketmang».",
  "short_ru": "основа + 지 마세요",
  "short_uz": "o‘zak + 지 마세요",
  "examples": [
   {
    "ko": "가지 마세요.",
    "ru": "Не уходите.",
    "uz": "Ketmang."
   },
   {
    "ko": "먹지 마세요.",
    "ru": "Не ешьте.",
    "uz": "Yemang."
   },
   {
    "ko": "걱정하지 마세요.",
    "ru": "Не волнуйтесь.",
    "uz": "Xavotir olmang."
   }
  ],
  "quiz": [
   {
    "id": "g17q1",
    "ko": "가___ 마세요.",
    "opts": [
     "지",
     "고",
     "서",
     "러"
    ],
    "correct": 0,
    "ex_ru": "Верно: «가지 마세요.». Правило: основа + 지 마세요.",
    "ex_uz": "To‘g‘ri: «가지 마세요.». Qoida: o‘zak + 지 마세요."
   },
   {
    "id": "g17q2",
    "ko": "담배를 피우___ 마세요.",
    "opts": [
     "지",
     "고",
     "서",
     "러"
    ],
    "correct": 0,
    "ex_ru": "Верно: «담배를 피우지 마세요.». Правило: основа + 지 마세요.",
    "ex_uz": "To‘g‘ri: «담배를 피우지 마세요.». Qoida: o‘zak + 지 마세요."
   },
   {
    "id": "g17q3",
    "ko": "걱정하___ 마세요.",
    "opts": [
     "지",
     "고",
     "서",
     "러"
    ],
    "correct": 0,
    "ex_ru": "Верно: «걱정하지 마세요.». Правило: основа + 지 마세요.",
    "ex_uz": "To‘g‘ri: «걱정하지 마세요.». Qoida: o‘zak + 지 마세요."
   }
  ]
 },
 {
  "id": "g18",
  "level": "1B",
  "form": "-(으)러 가요",
  "ru": "Иду, чтобы…",
  "uz": "…ish uchun boraman",
  "rule_ru": "Цель движения. После основы на гласную — 러 가요, на согласную — 으러 가요: 밥을 먹으러 가요.",
  "rule_uz": "Harakat maqsadi. O‘zak unli bilan tugasa 러 가요, undosh bilan tugasa 으러 가요: 밥을 먹으러 가요.",
  "short_ru": "после гласной 러, после согласной 으러",
  "short_uz": "unlidan keyin 러, undoshdan keyin 으러",
  "examples": [
   {
    "ko": "밥을 먹으러 가요.",
    "ru": "Иду поесть.",
    "uz": "Ovqat yegani boraman."
   },
   {
    "ko": "책을 사러 가요.",
    "ru": "Иду купить книгу.",
    "uz": "Kitob sotib olgani boraman."
   },
   {
    "ko": "일하러 가요.",
    "ru": "Иду работать.",
    "uz": "Ishlagani boraman."
   }
  ],
  "quiz": [
   {
    "id": "g18q1",
    "ko": "밥을 먹___ 가요.",
    "opts": [
     "으러",
     "러",
     "려고",
     "아서"
    ],
    "correct": 0,
    "ex_ru": "Верно: «밥을 먹으러 가요.». Правило: после гласной 러, после согласной 으러.",
    "ex_uz": "To‘g‘ri: «밥을 먹으러 가요.». Qoida: unlidan keyin 러, undoshdan keyin 으러."
   },
   {
    "id": "g18q2",
    "ko": "물건을 사___ 가요.",
    "opts": [
     "러",
     "으러",
     "려고",
     "아서"
    ],
    "correct": 0,
    "ex_ru": "Верно: «물건을 사러 가요.». Правило: после гласной 러, после согласной 으러.",
    "ex_uz": "To‘g‘ri: «물건을 사러 가요.». Qoida: unlidan keyin 러, undoshdan keyin 으러."
   },
   {
    "id": "g18q3",
    "ko": "일하___ 가요.",
    "opts": [
     "러",
     "으러",
     "려고",
     "아서"
    ],
    "correct": 0,
    "ex_ru": "Верно: «일하러 가요.». Правило: после гласной 러, после согласной 으러.",
    "ex_uz": "To‘g‘ri: «일하러 가요.». Qoida: unlidan keyin 러, undoshdan keyin 으러."
   }
  ]
 },
 {
  "id": "g19",
  "level": "1B",
  "form": "못",
  "ru": "Не могу (невозможность)",
  "uz": "Qila olmayman",
  "rule_ru": "Слово 못 ставят перед глаголом, когда действие невозможно: умения нет или мешают обстоятельства. Отличие от 안: 안 — «не хочу, не делаю», 못 — «не могу».",
  "rule_uz": "못 fe’l oldidan, harakatni bajarib bo‘lmaganda qo‘yiladi: ko‘nikma yo‘q yoki sharoit imkon bermaydi. 안 dan farqi: 안 — «qilmayman», 못 — «qila olmayman».",
  "short_ru": "못 + глагол = не могу",
  "short_uz": "못 + fe’l = qila olmayman",
  "examples": [
   {
    "ko": "못 가요.",
    "ru": "Не могу пойти.",
    "uz": "Bora olmayman."
   },
   {
    "ko": "못 먹어요.",
    "ru": "Не могу есть.",
    "uz": "Yeya olmayman."
   },
   {
    "ko": "수영을 못 해요.",
    "ru": "Не умею плавать.",
    "uz": "Suzishni bilmayman."
   }
  ],
  "quiz": [
   {
    "id": "g19q1",
    "ko": "Не могу прийти: 오늘은 ___ 가요.",
    "opts": [
     "못",
     "안",
     "아니",
     "없"
    ],
    "correct": 0,
    "ex_ru": "Верно: «Не могу прийти: 오늘은 못 가요.». Правило: 못 + глагол = не могу.",
    "ex_uz": "To‘g‘ri: «Не могу прийти: 오늘은 못 가요.». Qoida: 못 + fe’l = qila olmayman."
   },
   {
    "id": "g19q2",
    "ko": "Не умею плавать: 수영을 ___ 해요.",
    "opts": [
     "못",
     "안",
     "아니",
     "없"
    ],
    "correct": 0,
    "ex_ru": "Верно: «Не умею плавать: 수영을 못 해요.». Правило: 못 + глагол = не могу.",
    "ex_uz": "To‘g‘ri: «Не умею плавать: 수영을 못 해요.». Qoida: 못 + fe’l = qila olmayman."
   },
   {
    "id": "g19q3",
    "ko": "Не могу читать: ___ 읽어요.",
    "opts": [
     "못",
     "안",
     "아니",
     "없"
    ],
    "correct": 0,
    "ex_ru": "Верно: «Не могу читать: 못 읽어요.». Правило: 못 + глагол = не могу.",
    "ex_uz": "To‘g‘ri: «Не могу читать: 못 읽어요.». Qoida: 못 + fe’l = qila olmayman."
   }
  ]
 }
];
