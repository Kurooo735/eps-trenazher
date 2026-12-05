// Слой данных EPS-Тренажёра.
// Если в firebase-config.js заполнены настройки — работаем с Firebase (Auth + Firestore).
// Если нет — включается ДЕМО-РЕЖИМ: всё хранится только в этом браузере (localStorage).
import { firebaseConfig } from "./firebase-config.js";

export const PRICES = { month: 99000, exam: 249000 }; // единственное место с ценами (совпадает с Excel)
export const PLAN_DAYS = { month: 30, exam: 90 };

const phoneToEmail = (phone) => `${phone}@eps-trenazher.app`;
export function normalizePhone(raw) {
  const d = String(raw || "").replace(/\D/g, "");
  if (d.length === 9) return "998" + d;
  if (d.length === 12 && d.startsWith("998")) return d;
  return null;
}
const configured = () => firebaseConfig && firebaseConfig.apiKey && !String(firebaseConfig.apiKey).startsWith("ВСТАВЬТЕ");

export async function createApi() {
  return configured() ? firebaseApi() : demoApi();
}

// ---------------------------------------------------------------- Firebase
async function firebaseApi() {
  const V = "10.12.2";
  const { initializeApp } = await import(`https://www.gstatic.com/firebasejs/${V}/firebase-app.js`);
  const A = await import(`https://www.gstatic.com/firebasejs/${V}/firebase-auth.js`);
  const F = await import(`https://www.gstatic.com/firebasejs/${V}/firebase-firestore.js`);
  const app = initializeApp(firebaseConfig);
  const auth = A.getAuth(app);
  const db = F.getFirestore(app);
  const uid = () => auth.currentUser?.uid;
  const rows = (snap) => snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  const toDate = (v) => (v && v.toDate ? v.toDate() : v ? new Date(v) : null);

  return {
    mode: "firebase",
    onAuth: (cb) => A.onAuthStateChanged(auth, (u) => cb(u ? { uid: u.uid } : null)),
    async signUp({ phone, password, name, lang }) {
      const cred = await A.createUserWithEmailAndPassword(auth, phoneToEmail(phone), password);
      await F.setDoc(F.doc(db, "users", cred.user.uid), { name, phone, lang, examDate: "", createdAt: F.serverTimestamp() });
    },
    signIn: ({ phone, password }) => A.signInWithEmailAndPassword(auth, phoneToEmail(phone), password),
    signOut: () => A.signOut(auth),
    async getProfile() { const s = await F.getDoc(F.doc(db, "users", uid())); return s.exists() ? s.data() : null; },
    saveProfile: (patch) => F.setDoc(F.doc(db, "users", uid()), patch, { merge: true }),
    async isAdmin() { try { return (await F.getDoc(F.doc(db, "admins", uid()))).exists(); } catch { return false; } },
    async getPlan() {
      const s = await F.getDoc(F.doc(db, "plans", uid()));
      if (!s.exists()) return { plan: "free", until: null };
      const p = s.data(); return { plan: p.plan, until: toDate(p.until) };
    },
    async listTopics() { return rows(await F.getDocs(F.collection(db, "topics"))).sort((a, b) => a.order - b.order); },
    async listQuestions({ topic, paid }) {
      const c = [];
      if (topic) c.push(F.where("topic", "==", topic));
      if (!paid) c.push(F.where("free", "==", true));
      return rows(await F.getDocs(F.query(F.collection(db, "questions"), ...c)));
    },
    async listWords({ paid }) {
      const q = paid ? F.collection(db, "words") : F.query(F.collection(db, "words"), F.where("free", "==", true));
      return rows(await F.getDocs(q));
    },
    saveAttempt: (a) => F.addDoc(F.collection(db, "attempts"), { ...a, uid: uid(), createdAt: Date.now() }),
    async listAttempts() {
      return rows(await F.getDocs(F.query(F.collection(db, "attempts"), F.where("uid", "==", uid())))).sort((a, b) => b.createdAt - a.createdAt);
    },
    async getWordProgress() { const s = await F.getDoc(F.doc(db, "wordProgress", uid())); return s.exists() ? s.data() : {}; },
    setWordStatus: (wid, st) => F.setDoc(F.doc(db, "wordProgress", uid()), { [wid]: st }, { merge: true }),
    async getOrder() { const s = await F.getDoc(F.doc(db, "orders", uid())); return s.exists() ? s.data() : null; },
    createOrder: ({ plan, name, phone }) => F.setDoc(F.doc(db, "orders", uid()), { plan, price: PRICES[plan], status: "pending", name, phone, uid: uid(), createdAt: Date.now() }),
    // ---- админ
    async listOrders() { return rows(await F.getDocs(F.collection(db, "orders"))).sort((a, b) => b.createdAt - a.createdAt); },
    async activateOrder(o) {
      const until = new Date(Date.now() + PLAN_DAYS[o.plan] * 864e5);
      const b = F.writeBatch(db);
      b.set(F.doc(db, "plans", o.uid), { plan: o.plan, until: F.Timestamp.fromDate(until) });
      b.update(F.doc(db, "orders", o.uid), { status: "active", activatedAt: Date.now() });
      await b.commit();
    },
    async addQuestion(q) { await F.setDoc(F.doc(db, "questions", q.id), q); },
    async addWord(w) { await F.setDoc(F.doc(db, "words", w.id), w); },
    async importSeed(seed) {
      const b = F.writeBatch(db);
      for (const [col, list] of Object.entries(seed)) for (const { id, ...rest } of list) b.set(F.doc(db, col, id), rest);
      await b.commit();
    },
  };
}

// ---------------------------------------------------------------- Демо (localStorage)
async function demoApi() {
  const { SEED } = await import("./seed.js");
  const KEY = "eps-demo-v1";
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || null; } catch { return null; } };
  let S = load() || { users: {}, accounts: {}, attempts: [], plans: {}, orders: {}, words: {}, content: null, session: null };
  if (!S.content) S.content = JSON.parse(JSON.stringify(SEED));
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };
  save();
  let listener = () => {};
  const me = () => S.session;
  const err = (code) => { const e = new Error(code); e.code = code; throw e; };
  const tick = () => new Promise((r) => setTimeout(r, 60));
  const hasPlan = () => { const p = S.plans[me()]; return p && new Date(p.until) > new Date(); };

  return {
    mode: "demo",
    onAuth(cb) { listener = cb; setTimeout(() => cb(me() ? { uid: me() } : null), 0); return () => {}; },
    async signUp({ phone, password, name, lang }) {
      await tick();
      if (S.accounts[phone]) err("auth/email-already-in-use");
      if (String(password).length < 6) err("auth/weak-password");
      const id = "u" + Date.now();
      S.accounts[phone] = { uid: id, pass: btoa(unescape(encodeURIComponent(password))) }; // демо: не настоящий хэш, в Firebase пароль хранит сам Firebase
      S.users[id] = { name, phone, lang, examDate: "" };
      S.session = id; save(); listener({ uid: id });
    },
    async signIn({ phone, password }) {
      await tick();
      const a = S.accounts[phone];
      if (!a || a.pass !== btoa(unescape(encodeURIComponent(password)))) err("auth/invalid-credential");
      S.session = a.uid; save(); listener({ uid: a.uid });
    },
    async signOut() { S.session = null; save(); listener(null); },
    async getProfile() { return S.users[me()] || null; },
    async saveProfile(p) { S.users[me()] = { ...S.users[me()], ...p }; save(); },
    async isAdmin() { return true; }, // в демо каждый видит админку, чтобы её можно было показать
    async getPlan() { const p = S.plans[me()]; return p ? { plan: p.plan, until: new Date(p.until) } : { plan: "free", until: null }; },
    async listTopics() { return [...S.content.topics].sort((a, b) => a.order - b.order); },
    async listQuestions({ topic, paid }) {
      return S.content.questions.filter((q) => (!topic || q.topic === topic) && (q.free || (paid && hasPlan())));
    },
    async listWords({ paid }) { return S.content.words.filter((w) => w.free || (paid && hasPlan())); },
    async saveAttempt(a) { S.attempts.push({ ...a, id: "a" + Date.now(), uid: me(), createdAt: Date.now() }); save(); },
    async listAttempts() { return S.attempts.filter((a) => a.uid === me()).sort((a, b) => b.createdAt - a.createdAt); },
    async getWordProgress() { return S.words[me()] || {}; },
    async setWordStatus(w, st) { S.words[me()] = { ...(S.words[me()] || {}), [w]: st }; save(); },
    async getOrder() { return S.orders[me()] || null; },
    async createOrder({ plan, name, phone }) { S.orders[me()] = { plan, price: PRICES[plan], status: "pending", name, phone, uid: me(), createdAt: Date.now() }; save(); },
    async listOrders() { return Object.values(S.orders).sort((a, b) => b.createdAt - a.createdAt); },
    async activateOrder(o) {
      S.plans[o.uid] = { plan: o.plan, until: new Date(Date.now() + PLAN_DAYS[o.plan] * 864e5).toISOString() };
      S.orders[o.uid] = { ...S.orders[o.uid], status: "active", activatedAt: Date.now() }; save();
    },
    async addQuestion(q) { S.content.questions = S.content.questions.filter((x) => x.id !== q.id).concat(q); save(); },
    async addWord(w) { S.content.words = S.content.words.filter((x) => x.id !== w.id).concat(w); save(); },
    async importSeed(seed) { S.content = JSON.parse(JSON.stringify(seed)); save(); },
    async resetDemo() { localStorage.removeItem(KEY); location.reload(); },
  };
}
