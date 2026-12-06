// Настройки вашего проекта Firebase.
// Где взять: Firebase Console → ⚙ Настройки проекта → «Ваши приложения» → Web-приложение → «Конфигурация SDK».
// Пока здесь стоят заглушки, сайт работает в ДЕМО-РЕЖИМЕ (данные только в этом браузере).
//
// Важно: это НЕ секретный ключ. Веб-конфигурация Firebase видна в браузере у любого сайта на Firebase.
// Данные защищают правила Firestore (файл firestore.rules) и вход по паролю, а не скрытность этих строк.
// Секретные ключи (сервисный аккаунт, ключ Gemini API и т. п.) сюда класть НЕЛЬЗЯ.

export const firebaseConfig = {
  apiKey: "AIzaSyDM68EVOj4cPeS413q66Gge90a1inbUAwY",
  authDomain: "eps-trenazher.firebaseapp.com",
  projectId: "eps-trenazher",
  storageBucket: "eps-trenazher.firebasestorage.app",
  messagingSenderId: "144945211179",
  appId: "1:144945211179:web:2783af122d6030c867476e",
};

// Ключ сайта reCAPTCHA Enterprise для App Check (нужен ИИ-ассистенту). Это тоже публичный ключ сайта, не секрет.
// Где взять: см. ИНСТРУКЦИЯ.md, шаг 10.
export const appCheckSiteKey = "6Lf9JkAuAAAAAKBEfyU6PgsnRx3kDSIe5JCi0jSK";

// Модель Gemini для ассистента (Firebase AI Logic, Gemini Developer API, без оплаты).
export const aiModel = "gemini-3.8-flash";

// Запасные модели: используются, если основная перегружена (ошибка 429 / overloaded).
export const aiFallbackModels = ["gemini-3.5-flash-lite"];
export const ttsModels = ["gemini-3.8-flash-tts", "gemini-3.8-flash-lite-tts", "gemini-3.1-flash-tts-preview"];
export const ttsVoice = "Kore";
