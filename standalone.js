/* Standalone mode: used only when the page runs outside Claude (e.g. GitHub Pages).
   Data is kept in this browser (localStorage); the AI assistant and file reading need the Claude version. */
(function(){
 if (typeof window.claude !== 'undefined') return;
 const KEY = 'yla-standalone-v1';
 const SEED = {"events": [{"id": "ev1", "title": "Public Speaking Bootcamp", "date": "2026-12-19", "time": "15:00–18:00", "place": "Online (Zoom)", "dir": "lead", "desc": "Three hours of practice: structure, voice, body language and handling questions. Every participant gives a 2-minute speech with feedback.", "results": "", "sample": true}, {"id": "ev2", "title": "IELTS Mock Test Day", "date": "2027-01-10", "time": "10:00–14:00", "place": "YLA hub", "dir": "edu", "desc": "Full IELTS simulation (Listening, Reading, Writing) with band score estimates and a speaking feedback session.", "results": "", "sample": true}, {"id": "ev3", "title": "Startup Pitch Night", "date": "2027-01-24", "time": "18:00–21:00", "place": "Online", "dir": "start", "desc": "Teams pitch their ideas in 3 minutes to a panel of mentors. The best three join the YLA incubator.", "results": "", "sample": true}, {"id": "ev4", "title": "Debate Club Autumn Cup", "date": "2026-11-15", "time": "11:00", "place": "YLA hub", "dir": "lead", "desc": "British Parliamentary format tournament for club members.", "results": "16 debaters, 4 rounds. Winners: Team “Opposition Whip”. Photos are in YLA News.", "sample": true}], "volunteering": [{"id": "vo1", "title": "Event volunteer — IELTS Mock Test Day", "deadline": "2027-01-05", "tasks": "Registration desk, timing the sections, guiding participants.", "req": "Age 16+, punctual, friendly. One briefing call beforehand.", "sample": true}, {"id": "vo2", "title": "Social media team", "deadline": "2027-01-31", "tasks": "Write posts and stories about YLA events in English, Russian or Uzbek.", "req": "Good writing in at least one language, 3–4 hours a week.", "sample": true}], "news": [{"id": "nw1", "title": "YLA PROJECT launches its member platform", "date": "2026-12-09", "cat": "Announcement", "body": "Members can now create profiles, choose the directions where they want support, register for events, apply for volunteering and talk to the YLA AI assistant — in English, Russian and Uzbek.", "sample": true}, {"id": "nw2", "title": "Debate Club Autumn Cup results", "date": "2026-11-16", "cat": "Results", "body": "Sixteen debaters took part in four rounds of British Parliamentary debate. Congratulations to the finalists and thanks to our volunteer judges.", "sample": true}], "mentors": [{"id": "mn1", "name": "Mentor Name", "field": "Career coach · HR", "dir": "mentor", "langs": "EN · RU", "bio": "Helps with CVs, interviews and choosing a career path.", "sample": true}, {"id": "mn2", "name": "Mentor Name", "field": "Startup founder", "dir": "start", "langs": "EN · UZ", "bio": "Gives feedback on startup ideas, pitch decks and finding a first team.", "sample": true}], "opportunities": [{"id": "op1", "title": "YLA Pitch Competition 2027", "type": "competition", "deadline": "2027-01-15", "dir": "start", "link": "", "desc": "Submit your startup idea for Startup Pitch Night. Top three teams join the incubator.", "sample": true}, {"id": "op2", "title": "Scholarship search workshop", "type": "program", "deadline": "2027-01-20", "dir": "edu", "link": "", "desc": "How to find and apply for fully funded bachelor's and master's scholarships abroad.", "sample": true}], "partners": []};
 let store;
 try { store = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { store = null; }
 if (!store) { store = {}; for (const c in SEED) for (const it of SEED[c]) { const {id, ...r} = it; store[c + '/' + id] = r; } }
 const save = () => { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {} };
 save();
 let uid; try { uid = localStorage.getItem(KEY + '-uid'); if (!uid) { uid = 'u' + Math.random().toString(36).slice(2, 10); localStorage.setItem(KEY + '-uid', uid); } } catch (e) { uid = 'local'; }
 const subs = new Set();
 const fire = () => setTimeout(() => subs.forEach(f => f()));
 const clone = v => JSON.parse(JSON.stringify(v));
 const snapDoc = p => ({ exists: p in store, data: () => store[p] ? clone(store[p]) : undefined, id: p.split('/').pop(), metadata: { fromCache: false } });
 const snapCol = c => ({ docs: Object.keys(store).filter(k => k.startsWith(c + '/') && k.split('/').length === 2).map(snapDoc) });
 const watch = f => { subs.add(f); setTimeout(f); return () => subs.delete(f); };
 const db = {
  doc: p => ({
   get: async () => snapDoc(p),
   set: async v => { store[p] = clone(v); save(); fire(); },
   update: async v => { store[p] = { ...(store[p] || {}), ...clone(v) }; save(); fire(); },
   delete: async () => { delete store[p]; save(); fire(); },
   onSnapshot: cb => watch(() => cb(snapDoc(p)))
  }),
  collection: c => ({ onSnapshot: cb => watch(() => cb(snapCol(c))) })
 };
 /* ---------- admin gate ----------
    NOTE: this runs entirely in the visitor's browser. It keeps a curious
    student out of the admin panel; it is NOT security. Anyone who opens
    devtools can get past it. Real protection needs a server.
    Credentials are stored as salted SHA-256, so the password is not sitting
    in plain text in a public repository. */
 const ADMIN_SALT = 'yla-admin-v1:';
 const ADMIN_USER = '2550e2f721e42d8e43918613b32de1ef68b550d2972fb9be4e0551cff261fe82';
 const ADMIN_PASS = 'd33bdc28409f6237ac7b0153e76565c909779b613121cffd42c43aaa8b93403a';
 const wantsAdmin = /[?&]admin\b/.test(location.search);
 let unlocked = false;
 try { unlocked = sessionStorage.getItem('yla-admin-ok') === '1'; } catch (e) {}
 const isAdmin = wantsAdmin && unlocked;

 async function shaHex(str) {
  /* crypto.subtle only exists in a secure context: https, or localhost.
     If the site is ever served over plain http from another host it is absent,
     and we must fail closed rather than let everyone in. */
  if (!(window.crypto && crypto.subtle)) return null;
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(str));
  return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
 }

 function adminGate() {
  const lang = document.documentElement.lang || 'en';
  const DICT = {
   en: {t:'Admin sign-in', u:'User name', p:'Password', go:'Sign in',
        bad:'Wrong user name or password.',
        note:'This gate runs in your browser only. It is not real security.',
        back:'Back to the site'},
   ru: {t:'Вход в админ-панель', u:'Имя пользователя', p:'Пароль', go:'Войти',
        bad:'Неверное имя пользователя или пароль.',
        note:'Эта проверка работает только в браузере. Это не настоящая защита.',
        back:'Вернуться на сайт'},
   uz: {t:'Admin kirishi', u:'Foydalanuvchi nomi', p:'Parol', go:'Kirish',
        bad:'Foydalanuvchi nomi yoki parol xato.',
        note:'Bu tekshiruv faqat brauzerda ishlaydi. Bu haqiqiy himoya emas.',
        back:'Saytga qaytish'}
  };
  const w = DICT[lang] || DICT.en;

  const el = document.createElement('div');
  el.id = 'adminGate';
  el.innerHTML =
   '<form novalidate><h2></h2>' +
   '<label><span></span><input type="text" name="u" autocomplete="username" autocapitalize="off" spellcheck="false"></label>' +
   '<label><span></span><input type="password" name="p" autocomplete="current-password"></label>' +
   '<button type="submit"></button>' +
   '<p class="gErr" hidden></p><p class="gNote"></p>' +
   '<a class="gBack" href="./"></a></form>';

  el.querySelector('h2').textContent = w.t;
  const spans = el.querySelectorAll('label span');
  spans[0].textContent = w.u;
  spans[1].textContent = w.p;
  el.querySelector('button').textContent = w.go;
  el.querySelector('.gNote').textContent = w.note;
  el.querySelector('.gBack').textContent = w.back;

  el.querySelector('form').addEventListener('submit', async function (ev) {
   ev.preventDefault();
   const f = ev.target;
   const hu = await shaHex(ADMIN_SALT + f.u.value.trim().toLowerCase());
   const hp = await shaHex(ADMIN_SALT + f.p.value);
   if (hu === null) {
    const er0 = el.querySelector('.gErr');
    er0.textContent = 'This page must be opened over https for sign-in to work.';
    er0.hidden = false;
    return;
   }
   if (hu === ADMIN_USER && hp === ADMIN_PASS) {
    try { sessionStorage.setItem('yla-admin-ok', '1'); } catch (e) {}
    location.reload();
    return;
   }
   const er = el.querySelector('.gErr');
   er.textContent = w.bad;
   er.hidden = false;
   f.p.value = '';
   f.p.focus();
  });

  document.body.appendChild(el);
  setTimeout(function () { const i = el.querySelector('input'); if (i) i.focus(); }, 60);
 }

 if (wantsAdmin && !unlocked) {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', adminGate);
  else adminGate();
 }
 window.ylaAdminSignOut = function () {
  try { sessionStorage.removeItem('yla-admin-ok'); } catch (e) {}
  location.href = './';
 };

 const user = { id: async () => uid, canEdit: async () => isAdmin };
 const downloads = { save: async ({ filename, data }) => { const u = URL.createObjectURL(data); const a = document.createElement('a'); a.href = u; a.download = filename || 'download'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000); return { status: 'saved' }; } };
 window.claude = { use: async n => n === 'db' ? db : n === 'user' ? user : n === 'downloads' ? downloads : null };
})();
