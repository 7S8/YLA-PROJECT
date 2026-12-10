/* YLA PROJECT — landing, registration, member cabinet, AI assistant and admin dashboard */
{
const T = window.YLA_T, LANGS = ['en','ru','uz'], LOCALES = ['en-GB','ru-RU','uz-Latn-UZ'];
let LI = 0;
try { const s = localStorage.getItem('yla-lang'); if (LANGS.includes(s)) LI = LANGS.indexOf(s); else { const n = (navigator.language||'').slice(0,2); if (n==='ru') LI=1; else if (n==='uz') LI=2; } } catch(e) {}
const t = (k, n) => { const v = T[k]; if (!v) return k; let s = v[LI]; if (n !== undefined && typeof s === 'string') s = s.replace('{n}', n); return s; };
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $ = id => document.getElementById(id);
const safeUrl = u => /^https:\/\//i.test(String(u||'')) ? esc(u) : '';
const uidGen = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

/* ---------- icons ---------- */
const P = {
 mentor:'<path d="M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm8 2a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM2 20c0-3.3 2.7-6 6-6s6 2.7 6 6M14 20c0-2 .8-3.6 2-4.6 2.7 0 5 2 5 4.6"/>',
 lead:'<path d="M4 21V4m0 0h11l-2 4 2 4H4"/>', start:'<path d="M12 2c3 2 5 6 5 10l-2 4H9l-2-4c0-4 2-8 5-10zM9 16l-3 5 4-2m5-3 3 5-4-2"/>',
 intl:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>', edu:'<path d="M2 9l10-5 10 5-10 5zM6 11v5c3 2 9 2 12 0v-5"/>',
 net:'<circle cx="5" cy="12" r="2.5"/><circle cx="19" cy="6" r="2.5"/><circle cx="19" cy="18" r="2.5"/><path d="M7.3 11 16.7 7M7.3 13l9.4 4"/>', res:'<circle cx="10" cy="10" r="6"/><path d="m15 15 6 6"/>',
 emp:'<path d="M12 21V11m0 0c0-4 3-7 7-7 0 4-3 7-7 7zm0 2c0-3-2.5-5.5-6-5.5 0 3 2.5 5.5 6 5.5z"/>',
 dashboard:'<rect x="3" y="3" width="7" height="9" rx="2"/><rect x="14" y="3" width="7" height="5" rx="2"/><rect x="14" y="12" width="7" height="9" rx="2"/><rect x="3" y="16" width="7" height="5" rx="2"/>',
 profile:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/>', assistant:'<path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>',
 programs:'<path d="M4 5h6a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H4zM20 5h-6a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h6z"/>', mentors:'<path d="M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM2 20c0-3.3 2.7-6 6-6s6 2.7 6 6M16 4l1.2 2.4L20 7l-2 2 .5 2.8L16 10.5 13.5 11.8 14 9l-2-2 2.8-.6z"/>',
 opportunities:'<path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z"/>', startup:'<path d="M12 2c3 2 5 6 5 10l-2 4H9l-2-4c0-4 2-8 5-10zM9 16l-3 5 4-2m5-3 3 5-4-2"/>',
 research:'<circle cx="10" cy="10" r="6"/><path d="m15 15 6 6M7 10h6"/>', events:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>',
 volunteering:'<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>', community:'<path d="M4 5h11a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H9l-4 3v-3H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM19 9h1a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-1v3l-3-3"/>',
 news:'<rect x="3" y="4" width="15" height="16" rx="2"/><path d="M18 8h3v10a2 2 0 0 1-2 2M7 8h7M7 12h7M7 16h4"/>', partners:'<path d="M3 12l4-4 4 3 3-3 7 5M7 8l-4 4 6 6 2-2M21 13l-6 5-2-2"/>',
 contact:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>', admin:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="m9 12 2 2 4-4"/>',
 home:'<path d="M3 11l9-7 9 7M5 10v10h14V10"/>',
 aitools:'<path d="M12 2v4M12 18v4M4.9 4.9l2.8 2.8M16.3 16.3l2.8 2.8M2 12h4M18 12h4M4.9 19.1l2.8-2.8M16.3 7.7l2.8-2.8"/><circle cx="12" cy="12" r="3"/>',
 calc:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 11h2M12 11h2M16 11h0M8 15h2M12 15h2M8 18h2M12 18h2M16 15v3"/>'
};
const svg = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[k]||''}</svg>`;

/* ---------- directions ---------- */
const D = [
 {id:'mentor',g:['Learn from those ahead.','Учитесь у тех, кто впереди.','Oldinda borganlardan o‘rganing.'],n:'Mentorship Network',d:['Mentoring, career consultations and support from professionals.','Менторство, карьерные консультации и поддержка от профессионалов.','Mentorlik, karyera bo‘yicha maslahatlar va mutaxassislardan yordam.']},
 {id:'lead',g:['Speak. Lead. Persuade.','Говорите. Ведите. Убеждайте.','Gapiring. Yetaklang. Ishontiring.'],n:'Leadership Development',d:['Leadership skills, public speaking, debate and teamwork.','Развитие лидерских качеств, public speaking, debate и teamwork.','Yetakchilik fazilatlari, public speaking, munozara va jamoaviy ish.']},
 {id:'start',g:['Build. Pitch. Launch.','Создавайте. Питчите. Запускайте.','Yarating. Taqdim eting. Ishga tushiring.'],n:'Startup & Innovation',d:['Building startups, developing ideas, incubator and pitch competitions.','Создание стартапов, развитие идей, инкубатор и pitch competitions.','Startaplar yaratish, g‘oyalarni rivojlantirish, inkubator va pitch tanlovlari.']},
 {id:'intl',g:['Go further than here.','Идите дальше, за границу.','Chegaradan narida ham harakat qiling.'],n:'International Opportunities',d:['International conferences, forums, competitions and exchange programmes.','Международные конференции, форумы, конкурсы и программы обмена.','Xalqaro konferensiyalar, forumlar, tanlovlar va almashinuv dasturlari.']},
 {id:'edu',g:['Prepare. Apply. Get in.','Готовьтесь. Подавайте. Поступайте.','Tayyorlaning. Hujjat topshiring. Kiring.'],n:'Education & Career Development',d:['University preparation, scholarships, IELTS, SAT and career growth.','Подготовка к университетам, стипендии, IELTS, SAT и карьерное развитие.','Universitetga tayyorgarlik, stipendiyalar, IELTS, SAT va karyera rivoji.']},
 {id:'net',g:['Find your people.','Найдите своих.','O‘zingiznikilarni toping.'],n:'Youth Networking & Community',d:['Youth community, debates, speaking clubs and collaboration.','Молодёжное сообщество, дебаты, speaking clubs и сотрудничество.','Yoshlar hamjamiyati, munozaralar, speaking clublar va hamkorlik.']},
 {id:'res',g:['Ask. Investigate. Publish.','Спрашивайте. Исследуйте. Публикуйте.','So‘rang. Tadqiq qiling. Chop eting.'],n:'Research & Academic Development',d:['Scientific research, analytics and academic projects.','Научные исследования, аналитика и академические проекты.','Ilmiy tadqiqotlar, tahlil va akademik loyihalar.']},
 {id:'emp',g:['Stand on your own.','Стойте на своих ногах.','O‘z oyog‘ingizda turing.'],n:'Youth Empowerment',d:['Unlocking potential, building independence and creating new opportunities.','Раскрытие потенциала молодёжи, развитие самостоятельности и новые возможности.','Yoshlar salohiyatini ochish, mustaqillikni rivojlantirish va yangi imkoniyatlar.']}];
const dirName = id => D.find(d => d.id === id)?.n || '';
const dirChip = id => id && dirName(id) ? `<span class="chip">${esc(dirName(id))}</span>` : '';

/* ---------- content schema (admin-managed collections) ---------- */
const SCH = {
 events:[['title','text'],['date','date'],['time','time'],['place','text'],['dir','dir'],['desc','area'],['results','area']],
 volunteering:[['title','text'],['deadline','date'],['tasks','area'],['req','area']],
 news:[['title','text'],['date','date'],['cat','text'],['body','area']],
 mentors:[['name','text'],['field','text'],['dir','dir'],['langs','text'],['bio','area']],
 opportunities:[['title','text'],['type','otype'],['deadline','date'],['dir','dir'],['link','url'],['desc','area']],
 partners:[['name','text'],['type','text'],['link','url'],['desc','area']]};
const COLS = Object.keys(SCH), OTYPES = ['competition','scholarship','internship','program'];
const C = {}; COLS.forEach(c => C[c] = []);

/* ---------- state ---------- */
let db = null, user = null, uid = null, admin = false, sample = null, me = {}, meLoaded = false, members = [], community = [], chat = [];
const ui = { evTab:'up', oppTab:'all', adTab:'members', adCol:'events', edit:null, delArm:null, openMentor:null, q:'', draftPhoto:undefined, busy:false, demoStep:0, demo:false, aiTab:'all', calcTab:'gpa', gsys:'five', courses:[{n:'',c:'',g:''},{n:'',c:'',g:''},{n:'',c:'',g:''}], csys:'five', cval:'', ielts:{l:'',r:'',w:'',s:'',rl:'',rr:''}, upl:{busy:false, msg:''} };
let realMe = null;
const reg = () => !!me.registeredAt;
const MEMBER_ONLY = ['dashboard','profile'];
const ROUTES = ['home','register','dashboard','profile','assistant','programs','mentors','opportunities','startup','research','events','volunteering','community','news','partners','contact','admin','calc','aitools'];

/* ---------- dates ---------- */
const pad = n => String(n).padStart(2,'0');
const today = () => { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`; };
const pd = s => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s||''); return m ? new Date(+m[1], +m[2]-1, +m[3]) : null; };
const fmt = s => { const d = pd(s); if (!d) return ''; try { return d.toLocaleDateString(LOCALES[LI], {day:'numeric',month:'long',year:'numeric'}); } catch(e) { return s; } };
const dayMon = s => { const d = pd(s); if (!d) return {d:'—',m:''}; let m; try { m = d.toLocaleDateString(LOCALES[LI], {month:'short'}); } catch(e) { m = ''; } return {d:d.getDate(), m}; };
const upcoming = () => C.events.filter(e => (e.date||'') >= today()).sort((a,b) => (a.date||'').localeCompare(b.date||''));
const past = () => C.events.filter(e => e.date && e.date < today()).sort((a,b) => b.date.localeCompare(a.date));
const newsSorted = () => [...C.news].sort((a,b) => (b.date||'').localeCompare(a.date||''));
const sampleNote = list => list.some(x => x.sample) ? `<p class="sampleNote">${esc(t('sample'))}</p>` : '';
const fullName = m => `${m.firstName||''} ${m.lastName||''}`.trim();
const avatar = (m, photo) => { const p = photo ?? m.photo; return p && String(p).startsWith('data:image/') ? `<span class="av"><img src="${esc(p)}" alt=""></span>` : `<span class="av">${esc(((m.firstName||'?')[0]||'') + ((m.lastName||'')[0]||''))}</span>`; };

/* ---------- landing demo ---------- */
const DEMO_ME = { firstName:'Aziza', lastName:'Karimova', age:19, country:'Uzbekistan', email:'demo@example.com', aboutMe:'Second-year economics student who loves debate.', skills:'Public speaking, Excel, English C1', achievements:'Debate tournament finalist', photo:'', directions:['lead','edu','intl'], goal:'Prepare for IELTS 7.5 and find a scholarship in Europe', format:'online', submitted:1, status:'work', registeredAt:1, events:[], vol:{}, clubs:['debate'] };
function demoScreen(i) {
 const M = DEMO_ME, ev = upcoming()[0] || {title:'IELTS Mock Test Day', date:today(), time:'10:00', place:'YLA hub'};
 const inp = (l, v) => `<div class="dfield"><span>${esc(l)}</span><div>${esc(v)}<i class="caret"></i></div></div>`;
 if (i === 0) return `<h3>${esc(t('regT'))}</h3><div class="photoRow" style="margin-bottom:12px">${avatar(M)}<span class="btn ghost sm">${esc(t('upload'))}</span></div><div class="fr">${inp(t('fn'), M.firstName)}${inp(t('ln'), M.lastName)}</div><div class="fr">${inp(t('age'), M.age)}${inp(t('country'), M.country)}</div>${inp(t('email'), 'aziza@gmail.com')}`;
 if (i === 1) return `<h3>${esc(t('step2'))}</h3><div class="pick" style="grid-template-columns:1fr 1fr">${D.slice(0,6).map(d => `<span class="pk${M.directions.includes(d.id)?' sel':''}" style="padding:10px"><span class="ic">${svg(d.id)}</span><b style="font-size:13px">${esc(d.n)}</b></span>`).join('')}</div>${inp(t('goal'), M.goal)}`;
 if (i === 2) return `<h3>${esc(t('hello', M.firstName))}</h3><div class="grid3" style="gap:10px"><div class="card hi" style="padding:14px"><span class="small mute">${esc(t('progress'))}</span><span class="stat" style="font-size:30px">89%</span><div class="bar"><i style="width:89%"></i></div></div><div class="card" style="padding:14px"><span class="small mute">${esc(t('myEvents'))}</span><span class="stat" style="font-size:30px">1</span></div><div class="card sand" style="padding:14px"><span class="small mute">${esc(t('certs'))}</span><span class="stat" style="font-size:30px">1</span></div></div><div class="card" style="margin-top:10px;padding:14px"><b>${esc(t('myDirs'))}</b><div>${M.directions.map(dirChip).join('')}</div><div class="small mute">${esc(t('reqStatus'))}: <span class="pill">${esc(t('st_work'))}</span></div></div>`;
 if (i === 3) { const x = dayMon(ev.date); return `<h3>${esc(t('events'))}</h3><div class="card"><div style="display:flex;gap:14px;align-items:flex-start"><span class="evd">${x.d}<small>${esc(x.m)}</small></span><div><b style="font-size:18px">${esc(ev.title)}</b><div class="meta"><span>${esc(ev.time||'')}</span><span>${esc(ev.place||'')}</span></div></div></div><div class="foot"><span class="pill ok">${esc(t('regged'))}</span></div></div>`; }
 if (i === 4) return `<h3>${esc(t('assistant'))}</h3><div class="log" style="min-height:0;max-height:none;padding:12px"><div class="msg u">${esc(T.chips[LI][0])}</div><div class="msg a">${esc([`You enjoy debate and want to study abroad — start with Leadership Development and Education & Career Development, then register for the IELTS Mock Test Day.`,`Вы любите дебаты и хотите учиться за рубежом — начните с Leadership Development и Education & Career Development, затем запишитесь на IELTS Mock Test Day.`,`Siz munozarani yoqtirasiz va chet elda o‘qimoqchisiz — Leadership Development va Education & Career Development’dan boshlang, keyin IELTS Mock Test Day’ga yoziling.`][LI])}</div></div>`;
 return `<div class="cert" style="padding:24px;border-width:6px;outline-offset:-14px;gap:6px"><span class="crest" style="width:52px;height:52px" aria-hidden="true"></span><b class="serif" style="font-size:22px">${esc(t('certT'))}</b><span class="nm" style="font-size:28px">${esc(M.firstName+' '+M.lastName)}</span><span class="small">${esc(t('certP'))}</span><b class="serif">«${esc(C.volunteering[0]?.title || 'Event volunteer')}»</b></div>`;
}
let demoTimer = null;
function setDemo(i) { ui.demoStep = (i + 6) % 6; const sc = $('demoScreen'); if (!sc) return; sc.innerHTML = demoScreen(ui.demoStep);
 document.querySelectorAll('.dsteps button').forEach((b, k) => { b.classList.toggle('on', k === ui.demoStep); b.setAttribute('aria-selected', k === ui.demoStep); }); }
function startDemoTimer() { clearInterval(demoTimer); if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
 demoTimer = setInterval(() => { if (route() !== 'home' || !$('demoScreen')) { clearInterval(demoTimer); return; } if (!document.querySelector('.demo:hover')) setDemo(ui.demoStep + 1); }, 5000); }

function orbit() { const cx = 260, cy = 250, R = 208;
 let o = `<defs><radialGradient id="og"><stop offset="0" stop-color="#E8D8C4" stop-opacity=".28"/><stop offset="1" stop-color="#E8D8C4" stop-opacity="0"/></radialGradient><linearGradient id="oa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E8D8C4" stop-opacity=".12"/><stop offset="1" stop-color="#E8D8C4" stop-opacity="0"/></linearGradient></defs>
 <circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#C7B7A3" stroke-opacity=".35" stroke-dasharray="2 8"/>
 <path d="M135 470V255a125 125 0 0 1 250 0V470" fill="url(#oa)" stroke="#C7B7A3" stroke-opacity=".6"/><path d="M152 470V258a108 108 0 0 1 216 0V470" fill="none" stroke="#C7B7A3" stroke-opacity=".25"/>
 <circle cx="${cx}" cy="${cy-10}" r="120" fill="url(#og)" class="glow"/><image href="logo-cream.png" x="${cx-95}" y="${cy-105}" width="190" height="190"/>
 <text x="${cx}" y="${cy+128}" text-anchor="middle" style="font:600 22px 'Playfair Display',serif;letter-spacing:.18em;fill:#E8D8C4">YLA</text><line x1="${cx-60}" y1="${cy+146}" x2="${cx+60}" y2="${cy+146}" stroke="#C7B7A3" stroke-opacity=".6"/><g class="spin">`;
 D.forEach((d, i) => { const a = i / D.length * Math.PI * 2 - Math.PI / 2 + Math.PI / 8, x = cx + R * Math.cos(a), y = cy + R * Math.sin(a);
  o += `<circle cx="${x}" cy="${y}" r="25" fill="#6D2932" stroke="#C7B7A3" stroke-opacity=".7"/><svg x="${x-12}" y="${y-12}" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#E8D8C4" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${P[d.id]}</svg>`; });
 return o + '</g>'; }
/* ---------- landing ---------- */
function landing() {
 const ev = upcoming().slice(0,3), nw = newsSorted().slice(0,3);
 const cta = reg() ? `<a class="btn" href="#dashboard">${esc(t('myCabinet'))}</a>` : `<a class="btn" href="#register">${esc(t('register'))}</a>`;
 return `
<header class="top gl" id="top"><div class="in">
 <a class="brand" href="#home"><span class="crest" aria-hidden="true"></span><b>YLA PROJECT</b></a>
 <nav class="menu">${['programs','events','calc','aitools','assistant','news'].map(k => `<a href="#${k}">${esc(t(k))}</a>`).join('')}<a class="btn mjoin" href="${reg() ? '#dashboard' : '#register'}">${esc(reg() ? t('myCabinet') : t('register'))}</a></nav>
 ${langSwitch()}<span class="dj">${cta}</span>${burger('menu')}
</div></header>
<section class="hero gh"><div class="hin">
 <div class="htx"><p class="kick" data-c="hero.kick">${esc(t('tag')).toUpperCase()}</p>
  <h1><span data-c="hero.a">${esc(t('heroA'))}</span> <span class="grad" data-c="hero.b">${esc(t('heroB'))}</span></h1>
  <p class="lede" data-c="hero.lede">${esc(t('heroP'))}</p>
  <div class="ctas">${reg() ? `<a class="btn" href="#dashboard">${esc(t('myCabinet'))}</a>` : `<a class="btn" href="#register">${esc(t('ctaJoin'))}</a>`}<a class="btn ghost" href="#assistant">${esc(t('ctaAI'))}</a></div></div>
 <div class="heroArt" aria-hidden="true"></div>
 <div class="hfl" aria-hidden="true">
  <div class="gl chipF c1"><span class="crest" style="width:42px;height:42px"></span><span><small>${esc(t('fLang'))}</small>English · Русский · O‘zbekcha</span></div>
  <a class="gl chipF c2" href="#calc">${svg('calc')}<span><small>${esc(t('calc'))}</small><b>GPA 3.67</b></span></a>
  <a class="gl chipF c3" href="#assistant">${svg('assistant')}<span>“${esc(T.chips[LI][1])}” — ${esc(t('assistant'))}</span></a>
  <a class="gl chipF c4" href="#aitools">${svg('aitools')}<span><small>${esc(t('aitools'))}</small>Gemini · ChatGPT · DeepSeek</span></a>
 </div>
</div></section>
<section class="sec"><div class="in">
 <div class="split2"><div><p class="kick" data-c="programs.kick">${esc(t('ourPrograms')).toUpperCase()}</p><h2 data-c="programs.title">${esc(t('dirsT'))}</h2></div><p class="mute" data-c="programs.text">${esc(t('missionP'))}</p></div>
 <div class="dirs">${D.map(d => `<a class="dir gl" href="#programs"><span class="ic">${svg(d.id)}</span><h3 data-c="dir.${d.id}.name">${esc(d.n)}</h3><p class="dtag" data-c="dir.${d.id}.tag">${esc(d.g[LI])}</p><span class="dgo" aria-hidden="true">→</span></a>`).join('')}</div>
</div></section>
<section class="sec stepsSec"><div class="in">
 <div class="split2"><div><p class="kick" data-c="steps.kick">${esc(['HOW IT WORKS','КАК ЭТО РАБОТАЕТ','QANDAY ISHLAYDI'][LI])}</p><h2 data-c="steps.title">${esc(t('howT'))}</h2></div><p class="mute">${esc(['Joining is short on purpose. You tell us your name, we take it from there.','Регистрация намеренно короткая. Вы оставляете имя — дальше наша работа.','Ro‘yxatdan o‘tish ataylab qisqa. Siz ismingizni qoldirasiz, qolgani bizdan.'][LI])}</p></div>
 <div class="steps">${[
  {t:['Create your account','Создайте аккаунт','Hisob yarating'],
   p:['Your name and one way to reach you. It takes under a minute.','Имя и один способ связи. Меньше минуты.','Ismingiz va bitta bog‘lanish usuli. Bir daqiqadan kam.']},
  {t:['Choose your directions','Выберите направления','Yo‘nalishlarni tanlang'],
   p:['Pick what you want to grow in and describe your goal.','Отметьте, в чём хотите расти, и опишите цель.','Nimada o‘smoqchi ekaningizni belgilang va maqsadingizni yozing.']},
  {t:['Get support','Получите поддержку','Qo‘llab-quvvatlash oling'],
   p:['Mentors, events and opportunities come to you.','Менторы, мероприятия и возможности — для вас.','Mentorlar, tadbirlar va imkoniyatlar o‘zi keladi.']}
 ].map((st, i) => `<div class="step"><span class="sn">0${i+1}</span><h3>${esc(st.t[LI])}</h3><p>${esc(st.p[LI])}</p></div>`).join('')}</div>
</div></section>
<section class="sec toolsSec" style="padding-top:0"><div class="in">
 <div class="split2"><div><p class="kick" data-c="tools.kick">${esc(['TOOLS','ИНСТРУМЕНТЫ','VOSITALAR'][LI])}</p><h2 data-c="tools.title">${esc(['Tools for members','Инструменты для участников','Ishtirokchilar uchun vositalar'][LI])}</h2></div><p class="mute">${esc(['Join YLA and the calculators, the AI assistant and the model list open up. Registration takes under a minute.','Вступите в YLA — откроются калькуляторы, ИИ-помощник и подборка моделей. Регистрация займёт меньше минуты.','YLA ga qo‘shiling — kalkulyatorlar, sun’iy intellekt yordamchisi va modellar ro‘yxati ochiladi. Ro‘yxatdan o‘tish bir daqiqadan kam vaqt oladi.'][LI])}</p></div>
 <div class="tools2">
  <a class="gl tool2" href="#calc"><p class="kick">${esc(t('calc'))}</p>
   <h3>${esc(['Know your numbers','Знайте свои цифры','Raqamlaringizni biling'][LI])}</h3>
   <p>${esc(['GPA, grade conversion between systems, and an IELTS planner.','GPA, перевод оценок между системами и планировщик IELTS.','GPA, baholarni tizimlar orasida o‘tkazish va IELTS rejalashtiruvchi.'][LI])}</p>
   <div class="pills2"><span>GPA</span><span>${esc(['Grade converter','Конвертер оценок','Baho konvertori'][LI])}</span><span>IELTS</span></div>
   <span class="score2">3.67</span></a>
  <a class="gl tool2 deep" href="#aitools"><p class="kick">${esc(t('aitools'))}</p>
   <h3>${esc(['Study with AI, at no cost','Учитесь с ИИ бесплатно','Sun’iy intellekt bilan bepul o‘rganing'][LI])}</h3>
   <p>${esc(['A curated list of assistants students can use for study, writing and research.','Подборка помощников для учёбы, письма и исследований.','O‘qish, yozish va tadqiqot uchun yordamchilar ro‘yxati.'][LI])}</p>
   <div class="pills2"><span>Gemini</span><span>ChatGPT</span><span>DeepSeek</span><span>Claude</span><span>Perplexity</span></div></a>
 </div>
</div></section>
<section class="sec demo" id="demo"><div class="in">
 <div class="center"><p class="kick">${esc(t('demoK')).toUpperCase()}</p><h2>${esc(t('demoT'))}</h2><p class="mute" style="max-width:560px;margin:0 auto">${esc(t('demoP'))}</p></div>
 <div class="demoGrid">
  <ol class="dsteps" role="tablist">${[1,2,3,4,5,6].map(i => `<li><button type="button" role="tab" data-act="demoStep" data-i="${i-1}" class="${ui.demoStep===i-1?'on':''}" aria-selected="${ui.demoStep===i-1}"><span class="n">${i}</span><span><b>${esc(t('d'+i+'T'))}</b><span>${esc(t('d'+i+'P'))}</span></span></button></li>`).join('')}</ol>
  <div><div class="dev" aria-live="polite"><div class="devbar"><i></i><i></i><i></i><span>yla-project · ${esc(t('dashboard'))}</span></div><div class="devbody" id="demoScreen">${demoScreen(ui.demoStep)}</div></div>
   <div class="devnav"><button type="button" class="btn ghost sm" data-act="demoStep" data-i="prev">← ${esc(t('prev'))}</button><span class="small mute">${esc(t('demoLabel'))}</span><button type="button" class="btn ghost sm" data-act="demoStep" data-i="next">${esc(t('next'))} →</button></div>
   <div class="center" style="margin-top:18px"><button type="button" class="btn" data-act="startDemo">${esc(t('tryDemo'))} →</button></div></div>
 </div>
</div></section>
<section class="sec"><div class="in two">
 <div class="gl panel"><div class="rowhead"><h3>${esc(t('upcoming'))}</h3><a href="#events">${esc(t('seeAll'))} →</a></div>
  ${ev.length ? ev.map(e => { const x = dayMon(e.date); return `<a class="li" href="#events"><span class="d">${x.d}<small>${esc(x.m)}</small></span><span><b>${esc(e.title)}</b><span>${esc([e.time, e.place].filter(Boolean).join(' · '))}</span></span></a>`; }).join('') : `<p class="mute">${esc(t('noEvents'))}</p>`}${sampleNote(ev)}</div>
 <div class="gl panel"><div class="rowhead"><h3>${esc(t('latestNews'))}</h3><a href="#news">${esc(t('seeAll'))} →</a></div>
  ${nw.length ? nw.map(n => { const x = dayMon(n.date); return `<a class="li" href="#news"><span class="d">${x.d}<small>${esc(x.m)}</small></span><span><b>${esc(n.title)}</b><span>${esc(n.cat||'')}</span></span></a>`; }).join('') : `<p class="mute">${esc(t('noNews'))}</p>`}${sampleNote(nw)}</div>
</div></section>
<section class="sec" style="padding-top:0"><div class="in band"><div><h2 data-c="cta.title">${esc(t('ctaT'))}</h2><p data-c="cta.text">${esc(t('ctaP'))}</p></div>${reg() ? `<a class="btn" href="#dashboard">${esc(t('myCabinet'))}</a>` : `<a class="btn" href="#register">${esc(t('ctaBtn'))}</a>`}</div></section>
${footer()}`;
}
function footer() {
 const col = (h, ks) => `<div><h4>${esc(h)}</h4>${ks.map(k => `<a href="#${k}">${esc(t(k))}</a>`).join('')}</div>`;
 return `<footer><div class="in">
 <div><span class="crest" style="display:block" aria-hidden="true"></span><b>YLA PROJECT</b><p>${esc(t('foot'))}</p></div>
 ${col(t('grpGrow'), ['programs','calc','aitools','mentors','opportunities','startup','research'])}${col(t('grpJoin'), ['events','volunteering','community','assistant'])}${col(t('grpYla'), ['news','partners','contact'])}
 <div class="base"><span>© ${new Date().getFullYear()} YLA PROJECT — Youth Leadership &amp; Advancement</span><span>English · Русский · O‘zbekcha</span></div>
</div></footer>`;
}
const burger = act => `<button type="button" class="burger" data-act="${act}" aria-label="Menu" aria-expanded="false"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>`;
const langSwitch = () => `<div class="lang" role="group" aria-label="Language">${LANGS.map((l,i) => `<button type="button" data-act="lang" data-l="${i}" class="${i===LI?'on':''}">${l.toUpperCase()}</button>`).join('')}</div>`;

/* ---------- cabinet shell ---------- */
function shell(route, body) {
 const groups = [['grpMe',['dashboard','profile','assistant']],['grpGrow',['programs','calc','aitools','mentors','opportunities','startup','research']],['grpJoin',['events','volunteering','community']],['grpYla',['news','partners','contact']]];
 if (admin) groups.push(['admin',['admin']]);
 const item = k => `<a class="nv${k===route?' on':''}" href="#${k}">${svg(k)}<span>${esc(t(k))}</span>${MEMBER_ONLY.includes(k) && !reg() ? '<span class="lock">🔒</span>' : ''}</a>`;
 return `<div class="shell" id="shell">
 <div class="mbar"><a class="brand" href="#home" aria-label="YLA PROJECT"><span class="crest" aria-hidden="true"></span></a><b class="mtitle">${esc(t(route))}</b>${reg() ? `<a href="#profile" aria-label="${esc(t('profile'))}">${avatar(me)}</a>` : `<a class="btn sm" href="#register">${esc(t('register'))}</a>`}</div>
 <nav class="dock" aria-label="Menu">${[['dashboard','home'],['programs','programs']].map(([k,l]) => `<a href="#${k}" class="${k===route?'on':''}">${svg(k)}<span>${esc(t(l))}</span></a>`).join('')}<a href="#assistant" class="mid${route==='assistant'?' on':''}" aria-label="${esc(t('assistant'))}">${svg('assistant')}</a><a href="#events" class="${route==='events'?'on':''}">${svg('events')}<span>${esc(t('events'))}</span></a><button type="button" data-act="side" aria-expanded="false"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg><span>${esc(t('more'))}</span></button></nav>
 <div class="scrim" data-act="side"></div>
 <aside class="side gl">
  <a class="brand" href="#home"><span class="crest" aria-hidden="true"></span><b>YLA PROJECT</b></a>
  ${reg() ? `<a class="me" href="#profile">${avatar(me)}<span><b>${esc(fullName(me))}</b><span>${esc(me.country||'')}</span></span></a>` : `<a class="btn" href="#register" style="margin:0 4px 6px">${esc(t('register'))}</a>`}
  ${groups.map(([g, ks]) => `<div class="grp">${esc(t(g))}</div>${ks.map(item).join('')}`).join('')}
  <div class="foot">${langSwitch()}${appButton()}<a class="nv" href="#home">${svg('home')}<span>${esc(t('backHome'))}</span></a></div>
 </aside>
 <main class="main" id="main">${ui.demo ? `<div class="demobar"><span>${esc(t('demoBar'))}</span><span style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="btn sm" data-act="exitDemo">${esc(t('exitDemo'))}</button>${db ? `<button type="button" class="btn ghost sm" data-act="joinReal">${esc(t('joinReal'))}</button>` : ''}</span></div>` : ''}${body}</main>
</div>`;
}
const head = (title, sub, right='') => `<div class="ph"><div><h1>${esc(title)}</h1>${sub ? `<p>${esc(sub)}</p>` : ''}</div>${right}</div>`;
const joinBox = () => `<div class="empty"><p style="margin:0 0 12px">${esc(db ? t('joinFirst') : t('signInNote'))}</p>${db ? `<a class="btn" href="#register">${esc(t('register'))}</a>` : ''}</div>`;
const selectOpts = (keys, cur, pre) => keys.map(k => `<option value="${k}"${k===cur?' selected':''}>${esc(t(pre+k))}</option>`).join('');

/* ---------- profile / registration ---------- */
function profileForm(isReg) {
 const v = k => esc(me[k] ?? '');
 const photo = ui.draftPhoto !== undefined ? ui.draftPhoto : me.photo;
 const dirs = me.directions || [];

 /* Registration is deliberately short: a name and one way to reach you.
    Everything else lives on the profile page, after joining. */
 if (isReg) return `<form class="form" data-form="register" novalidate>
 <div class="fr"><label class="f">${esc(t('fn'))} *<input type="text" name="firstName" value="${v('firstName')}" autocomplete="given-name" required></label><label class="f">${esc(t('ln'))} *<input type="text" name="lastName" value="${v('lastName')}" autocomplete="family-name" required></label></div>
 <div class="contactBox">
  <p class="cmTitle">${esc(['How should we reach you?','Как с вами связаться?','Siz bilan qanday bog‘lanamiz?'][LI])} *</p>
  <div class="contactTabs" role="group">
   <button type="button" data-cm="email" class="on">Gmail</button>
   <button type="button" data-cm="phone">${esc(['Phone','Телефон','Telefon'][LI])}</button>
   <button type="button" data-cm="telegram">Telegram</button>
  </div>
  <label class="f cmF" data-cm="email">${esc(t('email'))}<input type="email" name="email" value="${v('email')}" placeholder="name@gmail.com" autocomplete="email"></label>
  <label class="f cmF" data-cm="phone" hidden>${esc(['Phone number','Номер телефона','Telefon raqami'][LI])}<input type="tel" name="phone" value="${v('phone')}" placeholder="+998 90 123 45 67" autocomplete="tel"></label>
  <label class="f cmF" data-cm="telegram" hidden>${esc(['Telegram username','Имя пользователя Telegram','Telegram foydalanuvchi nomi'][LI])}<input type="text" name="telegram" value="${v('telegram')}" placeholder="@username"></label>
 </div>
 <div class="formEnd"><button class="btn">${esc(t('finishReg'))}</button><span class="msgline" data-msg aria-live="polite"></span></div>
 <p class="small mute" style="margin:0">${esc(['You can add your photo, age, country and directions straight after joining.','Фото, возраст, страну и направления можно добавить сразу после регистрации.','Surat, yosh, mamlakat va yo‘nalishlarni ro‘yxatdan o‘tgach qo‘shasiz.'][LI])}</p>
</form>`;

 return `<form class="form" data-form="profile" novalidate>
 <div class="photoRow">${avatar(me, photo)}<label class="btn ghost sm">${esc(t('upload'))}<input type="file" id="photoIn" accept="image/*"></label>${photo ? `<button type="button" class="btn ghost sm" data-act="rmPhoto">${esc(t('removePhoto'))}</button>` : ''}<span class="small mute">${esc(t('photo'))} · ${esc(t('optional'))}</span></div>
 <div class="fr"><label class="f">${esc(t('fn'))} *<input type="text" name="firstName" value="${v('firstName')}" autocomplete="given-name" required></label><label class="f">${esc(t('ln'))} *<input type="text" name="lastName" value="${v('lastName')}" autocomplete="family-name" required></label></div>
 <div class="fr"><label class="f">${esc(t('age'))}<input type="number" name="age" min="10" max="99" value="${v('age')}"></label><label class="f">${esc(t('country'))}<input type="text" name="country" list="countries" value="${v('country')}" autocomplete="country-name"></label></div>
 <datalist id="countries">${['Uzbekistan','Russia','Kazakhstan','Kyrgyzstan','Tajikistan','Turkmenistan','Azerbaijan','Turkey','Germany','United Kingdom','USA'].map(c => `<option>${c}</option>`).join('')}</datalist>
 <div class="contactBox">
  <p class="cmTitle">${esc(['How should we reach you?','Как с вами связаться?','Siz bilan qanday bog‘lanamiz?'][LI])} *</p>
  <div class="contactTabs" role="group">
   <button type="button" data-cm="email" class="on">Gmail</button>
   <button type="button" data-cm="phone">${esc(['Phone','Телефон','Telefon'][LI])}</button>
   <button type="button" data-cm="telegram">Telegram</button>
  </div>
  <label class="f cmF" data-cm="email">${esc(t('email'))}<input type="email" name="email" value="${v('email')}" placeholder="name@gmail.com" autocomplete="email"></label>
  <label class="f cmF" data-cm="phone" hidden>${esc(['Phone number','Номер телефона','Telefon raqami'][LI])}<input type="tel" name="phone" value="${v('phone')}" placeholder="+998 90 123 45 67" autocomplete="tel"></label>
  <label class="f cmF" data-cm="telegram" hidden>${esc(['Telegram username','Имя пользователя Telegram','Telegram foydalanuvchi nomi'][LI])}<input type="text" name="telegram" value="${v('telegram')}" placeholder="@username"></label>
 </div>
 <label class="f">${esc(t('about'))} <span class="h">${esc(t('optional'))}</span><textarea name="aboutMe">${v('aboutMe')}</textarea></label>
 <label class="f">${esc(t('skills'))} <span class="h">${esc(t('optional'))} · ${esc(t('commas'))}</span><input type="text" name="skills" value="${v('skills')}"></label>
 <label class="f">${esc(t('ach'))} <span class="h">${esc(t('optional'))}</span><textarea name="achievements">${v('achievements')}</textarea></label>
 <div class="formEnd"><button class="btn">${esc(t('save'))}</button><span class="msgline" data-msg aria-live="polite"></span></div>
</form>`;
}
const dirPicker = dirs => `<div class="pick" role="group">${D.map(d => `<label class="pk${dirs.includes(d.id)?' sel':''}"><input type="checkbox" name="dir" value="${d.id}"${dirs.includes(d.id)?' checked':''}><span class="ic">${svg(d.id)}</span><span><b>${esc(d.n)}</b><span>${esc(d.d[LI])}</span></span></label>`).join('')}</div>`;
const goalFields = () => `<label class="f">${esc(t('goal'))}<textarea name="goal" placeholder="${esc(t('goalPh'))}">${esc(me.goal||'')}</textarea></label>
 <label class="f">${esc(t('format'))}<select name="format">${selectOpts(['online','offline','any'], me.format||'online', '')
   .replace(/>online</,'>'+esc(t('fOnline'))+'<').replace(/>offline</,'>'+esc(t('fOffline'))+'<').replace(/>any</,'>'+esc(t('fAny'))+'<')}</select></label>`;


/* ---------- member card ---------- */
function memberId(m) {
 if (ui.demo) return 'YLA-2026-DEMO01';
 let h = 2166136261; const src = String(uid || m.email || fullName(m)); for (let i = 0; i < src.length; i++) { h ^= src.charCodeAt(i); h = Math.imul(h, 16777619); }
 const y = new Date(m.registeredAt > 1e11 ? m.registeredAt : Date.now()).getFullYear();
 return `YLA-${y}-${(h >>> 0).toString(36).toUpperCase().padStart(6, '0').slice(-6)}`;
}
const sinceDate = m => { const d = new Date(m.registeredAt > 1e11 ? m.registeredAt : Date.now()); try { return d.toLocaleDateString(LOCALES[LI], {month:'long', year:'numeric'}); } catch(e) { return d.getFullYear(); } };
function memberCard(m) {
 const dirs = (m.directions||[]).slice(0,3).map(id => `<span>${esc(dirName(id).split(' ')[0])}</span>`).join('');
 return `<div class="mcard" aria-label="${esc(t('cardT'))}">
  <div class="mc-top"><span class="crest" aria-hidden="true"></span><span class="mc-tag">${esc(t('memberTag'))}</span></div>
  <div class="mc-mid">${avatar(m)}<div><small>${esc(t('cardName'))}</small><b>${esc(fullName(m))}</b></div></div>
  <div class="mc-dirs">${dirs}</div>
  <div class="mc-bot"><div><small>${esc(t('memberId'))}</small><code>${esc(memberId(m))}</code></div><div style="text-align:end"><small>${esc(t('memberSince'))}</small><span>${esc(sinceDate(m))}</span></div></div>
 </div>`;
}
const cardBlock = () => `<div class="grid2 cardRow"><div>${memberCard(me)}</div><div class="card"><h3>${esc(t('cardT'))}</h3><p>${esc(t('cardP'))}</p>
 <div class="foot">${downloads ? `<button type="button" class="btn sm" data-act="dlCard">${esc(t('dlCard'))}</button>` : ''}<button type="button" class="btn ghost sm" data-act="copyId">${esc(t('copyId'))}</button><span class="msgline" id="cardMsg"></span></div></div></div>`;
async function drawCardPng() {
 const W = 1012, H = 638, c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d');
 try { await document.fonts.load('800 40px Manrope'); await document.fonts.load('600 20px Manrope'); } catch(e) {}
 const g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#6D2932'); g.addColorStop(.6, '#561C24'); g.addColorStop(1, '#3d1118');
 const r = 44; x.beginPath(); x.roundRect ? x.roundRect(0, 0, W, H, r) : x.rect(0, 0, W, H); x.fillStyle = g; x.fill(); x.save(); x.clip();
 const rg = x.createRadialGradient(W*.85, H*.1, 10, W*.85, H*.1, 420); rg.addColorStop(0, 'rgba(232,216,196,.28)'); rg.addColorStop(1, 'rgba(232,216,196,0)'); x.fillStyle = rg; x.fillRect(0, 0, W, H);
 const img = new Image(); img.src = 'logo-cream.png'; await new Promise(res => { img.onload = res; img.onerror = res; });
 if (img.width) x.drawImage(img, 56, 46, 110, 110);
 x.fillStyle = '#E8D8C4'; x.font = '800 22px Manrope, sans-serif'; x.textAlign = 'right'; x.fillText(t('memberTag'), W - 60, 96); x.fillText('YLA PROJECT', W - 60, 130);
 x.textAlign = 'left'; x.fillStyle = '#C7B7A3'; x.font = '700 20px Manrope, sans-serif'; x.fillText(t('cardName').toUpperCase(), 60, 262);
 x.fillStyle = '#F6EEE4'; x.font = '800 60px Manrope, sans-serif'; x.fillText(fullName(me).slice(0, 26), 60, 330);
 let dx = 60; x.font = '700 20px Manrope, sans-serif';
 (me.directions||[]).slice(0,3).forEach(id => { const nm = dirName(id).split(' ')[0]; const w = x.measureText(nm).width + 36; x.strokeStyle = 'rgba(232,216,196,.5)'; x.lineWidth = 2; x.beginPath(); x.roundRect ? x.roundRect(dx, 366, w, 44, 22) : x.rect(dx, 366, w, 44); x.stroke(); x.fillStyle = '#E8D8C4'; x.fillText(nm, dx + 18, 395); dx += w + 12; });
 x.fillStyle = '#C7B7A3'; x.font = '700 18px Manrope, sans-serif'; x.fillText(t('memberId').toUpperCase(), 60, 520); x.textAlign = 'right'; x.fillText(t('memberSince').toUpperCase(), W - 60, 520);
 x.fillStyle = '#F6EEE4'; x.font = '800 34px Manrope, sans-serif'; x.textAlign = 'left'; x.fillText(memberId(me), 60, 566); x.textAlign = 'right'; x.font = '700 28px Manrope, sans-serif'; x.fillText(String(sinceDate(me)), W - 60, 566);
 x.restore();
 return new Promise(res => c.toBlob(res, 'image/png'));
}
let downloads = null, desk = null, deskState = 'unavailable';
const appButton = () => deskState === 'available' ? `<button type="button" class="btn ghost sm" data-act="installApp">${esc(t('installApp'))}</button>` : deskState === 'installed' && desk?.install?.open ? `<button type="button" class="btn ghost sm" data-act="openApp">${esc(t('openApp'))}</button>` : '';
const phoneBox = () => `<div class="card"><h3>${esc(t('phoneT'))}</h3><p>${esc(t('phoneP'))}</p><ul style="margin:0;padding-inline-start:18px;color:var(--mute);display:grid;gap:6px;font-size:15px"><li>${esc(t('phoneIos'))}</li><li>${esc(t('phoneAnd'))}</li></ul>${appButton() ? `<p class="small" style="margin-top:10px">${esc(t('desktopP'))}</p><div class="foot">${appButton()}</div>` : ''}</div>`;

/* ---------- views ---------- */
const V = {};
V.register = () => reg() ? V.dashboard() : head(t('regT'), t('regP')) + (db ? profileForm(true) : joinBox());
V.profile = () => !reg() ? head(t('profile')) + joinBox() : head(t('profile'), '') + cardBlock() + `<div style="display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr);gap:18px;align-items:start;margin-top:18px" class="profGrid"><div class="card">${profileForm(false)}</div>${phoneBox()}</div>`;

V.dashboard = () => {
 if (!reg()) return head(t('dashboard')) + joinBox();
 const fields = ['firstName','lastName','age','country','email','photo','aboutMe','skills','achievements'];
 const pct = Math.round(fields.filter(f => me[f]).length / fields.length * 100);
 const myEv = upcoming().filter(e => (me.events||[]).includes(e.id));
 const vol = Object.entries(me.vol||{}).map(([id, v]) => ({...v, item: C.volunteering.find(x => x.id === id)})).filter(x => x.item);
 const certs = vol.filter(x => x.status === 'completed').length;
 const rec = C.opportunities.filter(o => !o.dir || (me.directions||[]).includes(o.dir)).filter(o => !o.deadline || o.deadline >= today()).slice(0,3);
 return head(t('hello', me.firstName||''), t('dashP')) + cardBlock() + `
 <div class="grid3">
  <div class="card hi"><span class="small mute">${esc(t('progress'))}</span><span class="stat" data-count="${pct}" data-suf="%">${pct}%</span><div class="bar"><i style="width:${pct}%"></i></div>${pct<100 ? `<a href="#profile" class="small">${esc(t('edit'))} →</a>` : ''}</div>
  <div class="card"><span class="small mute">${esc(t('myEvents'))}</span><span class="stat" data-count="${myEv.length}">${myEv.length}</span><a href="#events" class="small">${esc(t('events'))} →</a></div>
  <div class="card sand"><span class="small mute">${esc(t('certs'))}</span><span class="stat" data-count="${certs}">${certs}</span><a href="#volunteering" class="small">${esc(t('volunteering'))} →</a></div>
 </div>
 <div class="grid2" style="margin-top:18px">
  <div class="card"><h3>${esc(t('myDirs'))}</h3><div>${(me.directions||[]).map(dirChip).join('') || `<span class="mute">${esc(t('noneYet'))}</span>`}</div>
   ${me.goal ? `<p>“${esc(me.goal)}”</p>` : ''}<div class="foot"><span class="small mute">${esc(t('reqStatus'))}:</span><span class="pill${me.status==='done'?' ok':''}">${esc(t('st_'+(me.status||'new')))}</span><a href="#programs" class="small">${esc(t('edit'))} →</a></div></div>
  <div class="card"><h3>${esc(t('myEvents'))}</h3>${myEv.length ? myEv.map(e => { const x = dayMon(e.date); return `<a class="li" href="#events" style="grid-template-columns:56px 1fr;padding:10px 0"><span class="d" style="font-size:24px">${x.d}<small>${esc(x.m)}</small></span><span><b>${esc(e.title)}</b><span>${esc([e.time,e.place].filter(Boolean).join(' · '))}</span></span></a>`; }).join('') : `<p>${esc(t('noneYet'))}</p><div class="foot"><a class="btn sm" href="#events">${esc(t('events'))}</a></div>`}</div>
  <div class="card"><h3>${esc(t('myVol'))}</h3>${vol.length ? vol.map(x => `<div style="display:flex;justify-content:space-between;gap:10px;align-items:center;padding:6px 0;border-bottom:1px solid var(--line)"><span>${esc(x.item.title)}</span><span class="pill${x.status==='completed'||x.status==='approved'?' ok':''}">${esc(t('v_'+x.status))}</span></div>`).join('') : `<p>${esc(t('noneYet'))}</p><div class="foot"><a class="btn sm" href="#volunteering">${esc(t('volunteering'))}</a></div>`}</div>
  <div class="card"><h3>${esc(t('forYou'))}</h3>${rec.length ? rec.map(o => `<div style="padding:6px 0;border-bottom:1px solid var(--line)"><span class="pill">${esc(t('o_'+(o.type||'program')))}</span> <b>${esc(o.title)}</b>${o.deadline ? `<div class="small mute">${esc(t('deadline'))}: ${esc(fmt(o.deadline))}</div>` : ''}</div>`).join('') + `<div class="foot"><a href="#opportunities" class="small">${esc(t('seeAll'))} →</a></div>` : `<p>${esc(t('noneYet'))}</p>`}</div>
 </div>
 <div class="sec2"><h2>${esc(t('latestNews'))}</h2><div class="cards">${newsSorted().slice(0,3).map(newsCard).join('') || `<div class="empty">${esc(t('noNews'))}</div>`}</div></div>`;
};

V.programs = () => head(t('programs'), t('progP')) + (reg()
 ? `<form class="form" data-form="programs" style="max-width:none">${dirPicker(me.directions||[])}<div class="form">${goalFields()}
   <div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap"><button class="btn">${esc(t('updateReq'))}</button><span class="msgline" data-msg></span>${me.submitted ? `<span class="small mute">${esc(t('reqStatus'))}: <span class="pill">${esc(t('st_'+(me.status||'new')))}</span></span>` : ''}</div></div></form>`
 : `<div class="cards">${D.map(d => `<div class="card dc"><span class="ic">${svg(d.id)}</span><h3>${esc(d.n)}</h3><p>${esc(d.d[LI])}</p></div>`).join('')}</div><div style="margin-top:24px">${joinBox()}</div>`);

const evCard = (e, isPast) => { const x = dayMon(e.date), on = (me.events||[]).includes(e.id);
 return `<div class="card"><div style="display:flex;gap:16px;align-items:flex-start"><span class="evd">${x.d}<small>${esc(x.m)}</small></span><div><h3>${esc(e.title)}</h3><div class="meta">${e.time ? `<span>${esc(e.time)}</span>` : ''}${e.place ? `<span>${esc(e.place)}</span>` : ''}</div></div></div>
 ${dirChip(e.dir) ? `<div>${dirChip(e.dir)}</div>` : ''}<p>${esc(e.desc||'')}</p>
 ${isPast ? (e.results ? `<p><b>${esc(t('results'))}:</b> ${esc(e.results)}</p>` : '') : `<div class="foot">${reg() ? (on ? `<span class="pill ok">${esc(t('regged'))}</span><button type="button" class="btn ghost sm" data-act="evToggle" data-id="${esc(e.id)}">${esc(t('cancel'))}</button>` : `<button type="button" class="btn sm" data-act="evToggle" data-id="${esc(e.id)}">${esc(t('regBtn'))}</button>`) : `<a class="btn sm" href="#register">${esc(t('regBtn'))}</a>`}${admin ? `<span class="small mute">${esc(t('regCount', members.filter(m => (m.events||[]).includes(e.id)).length))}</span>` : ''}</div>`}</div>`; };
V.events = () => { const list = ui.evTab === 'up' ? upcoming() : past();
 return head(t('events'), t('eventsP')) + `<div class="tabs"><button type="button" data-act="evTab" data-v="up" class="${ui.evTab==='up'?'on':''}">${esc(t('upcoming'))}</button><button type="button" data-act="evTab" data-v="past" class="${ui.evTab==='past'?'on':''}">${esc(t('archive'))}</button></div>
 ${list.length ? `<div class="cards">${list.map(e => evCard(e, ui.evTab==='past')).join('')}</div>` : `<div class="empty">${esc(t('noEvents'))}</div>`}${sampleNote(C.events)}`; };

V.volunteering = () => head(t('volunteering'), t('volP')) + (C.volunteering.length ? `<div class="cards">${C.volunteering.map(v => { const s = me.vol?.[v.id]?.status;
 return `<div class="card"><h3>${esc(v.title)}</h3>${v.deadline ? `<div class="meta"><span>${esc(t('deadline'))}: ${esc(fmt(v.deadline))}</span></div>` : ''}
 ${v.tasks ? `<p><b style="color:var(--ink)">${esc(t('tasks'))}:</b> ${esc(v.tasks)}</p>` : ''}${v.req ? `<p><b style="color:var(--ink)">${esc(t('req'))}:</b> ${esc(v.req)}</p>` : ''}
 <div class="foot">${!reg() ? `<a class="btn sm" href="#register">${esc(t('apply'))}</a>` : s ? `<span class="pill${s==='approved'||s==='completed'?' ok':''}">${esc(t('v_'+s))}</span>${s==='completed' ? `<button type="button" class="btn sm" data-act="cert" data-id="${esc(v.id)}">${esc(t('showCert'))}</button>` : ''}` : `<button type="button" class="btn sm" data-act="volApply" data-id="${esc(v.id)}">${esc(t('apply'))}</button>`}</div></div>`; }).join('')}</div>${sampleNote(C.volunteering)}` : `<div class="empty">${esc(t('noneYet'))}</div>`);

const newsCard = n => `<article class="card"><div class="meta"><span>${esc(fmt(n.date))}</span>${n.cat ? `<span class="pill">${esc(n.cat)}</span>` : ''}</div><h3>${esc(n.title)}</h3>${(n.body||'').length > 220 ? `<details><summary style="cursor:pointer;color:var(--mute)">${esc(n.body.slice(0,200))}… <b style="color:var(--accent)">${esc(t('readMore'))}</b></summary><p style="white-space:pre-line">${esc(n.body)}</p></details>` : `<p style="white-space:pre-line">${esc(n.body||'')}</p>`}</article>`;
V.news = () => head(t('news'), t('newsP')) + (C.news.length ? `<div class="cards">${newsSorted().map(newsCard).join('')}</div>${sampleNote(C.news)}` : `<div class="empty">${esc(t('noNews'))}</div>`);

V.mentors = () => head(t('mentors'), t('mentorsP')) + (C.mentors.length ? `<div class="cards">${C.mentors.map(m => { const r = me.mentorReqs?.[m.id];
 const nm = String(m.name||'').split(' ');
 return `<div class="card"><div style="display:flex;gap:12px;align-items:center">${avatar({firstName:nm[0],lastName:nm[1]})}<div><h3 style="font-size:19px">${esc(m.name)}</h3><span class="small mute">${esc(m.field||'')}</span></div></div>
 <div>${dirChip(m.dir)}${m.langs ? `<span class="chip">${esc(m.langs)}</span>` : ''}</div><p>${esc(m.bio||'')}</p>
 <div class="foot">${!reg() ? `<a class="btn sm" href="#register">${esc(t('askMentor'))}</a>` : r ? `<span class="pill${r.status!=='pending'?' ok':''}">${esc(t('m_'+(r.status||'pending')))}</span>` : ui.openMentor === m.id
  ? `<form data-form="mentor" data-id="${esc(m.id)}" style="display:grid;gap:8px;width:100%"><textarea name="msg" placeholder="${esc(t('mentorMsg'))}" required style="min-height:80px"></textarea><div style="display:flex;gap:8px"><button class="btn sm">${esc(t('send'))}</button><button type="button" class="btn ghost sm" data-act="mentorOpen" data-id="">${esc(t('cancel'))}</button></div></form>`
  : `<button type="button" class="btn sm" data-act="mentorOpen" data-id="${esc(m.id)}">${esc(t('askMentor'))}</button>`}</div></div>`; }).join('')}</div>${sampleNote(C.mentors)}` : `<div class="empty">${esc(t('noMentors'))}</div>`);

V.opportunities = () => { const mine = me.directions||[];
 const list = C.opportunities.filter(o => ui.oppTab === 'all' || o.type === ui.oppTab).sort((a,b) => (a.deadline||'9').localeCompare(b.deadline||'9'));
 return head(t('opportunities'), t('oppP')) + `<div class="tabs">${['all',...OTYPES].map(k => `<button type="button" data-act="oppTab" data-v="${k}" class="${ui.oppTab===k?'on':''}">${esc(k==='all'?t('all'):t('o_'+k))}</button>`).join('')}</div>
 ${list.length ? `<div class="cards">${list.map(o => `<div class="card"><div class="meta"><span class="pill">${esc(t('o_'+(o.type||'program')))}</span>${o.dir && mine.includes(o.dir) ? `<span class="pill ok">${esc(t('forYou'))}</span>` : ''}</div><h3>${esc(o.title)}</h3>${o.deadline ? `<div class="meta"><span>${esc(t('deadline'))}: ${esc(fmt(o.deadline))}</span></div>` : ''}${dirChip(o.dir) ? `<div>${dirChip(o.dir)}</div>` : ''}<p>${esc(o.desc||'')}</p>${safeUrl(o.link) ? `<div class="foot"><a class="btn sm" href="${safeUrl(o.link)}" target="_blank" rel="noopener">${esc(t('open'))} ↗</a></div>` : ''}</div>`).join('')}</div>${sampleNote(C.opportunities)}` : `<div class="empty">${esc(t('noOpp'))}</div>`}`; };

V.startup = () => { const s = me.startup || {};
 const seekers = community.filter(c => c.lookingTeam && c.id !== uid);
 return head(t('startup'), t('startupP')) + (reg() ? `<div class="grid2" style="align-items:start"><form class="form card" data-form="startup">
  ${s.status ? `<div><span class="small mute">${esc(t('status'))}:</span> <span class="pill${s.status==='accepted'?' ok':''}">${esc(t('s_'+s.status))}</span></div>` : ''}
  <label class="f">${esc(t('sName'))} *<input type="text" name="name" value="${esc(s.name||'')}" required></label>
  <label class="f">${esc(t('sProblem'))}<textarea name="problem">${esc(s.problem||'')}</textarea></label>
  <label class="f">${esc(t('sSolution'))}<textarea name="solution">${esc(s.solution||'')}</textarea></label>
  <label class="f">${esc(t('sStage'))}<select name="stage">${selectOpts(['idea','proto','launched'], s.stage||'idea', 'st_')}</select></label>
  <label class="f">${esc(t('sTeam'))}<input type="text" name="team" value="${esc(s.team||'')}"></label>
  <label class="check"><input type="checkbox" name="incubator"${s.incubator?' checked':''}>${esc(t('sIncub'))}</label>
  <label class="check"><input type="checkbox" name="looking"${s.looking?' checked':''}>${esc(t('sLooking'))}</label>
  <div style="display:flex;gap:12px;align-items:center"><button class="btn">${esc(t('submit'))}</button><span class="msgline" data-msg></span></div></form>
  <div class="card"><h3>${esc(t('teamSeekers'))}</h3>${seekers.length ? seekers.map(c => `<div style="padding:8px 0;border-bottom:1px solid var(--line)"><b>${esc(c.name)}</b> <span class="small mute">${esc(c.country||'')}</span>${c.startupName ? `<div>${esc(c.startupName)}</div>` : ''}${c.team ? `<div class="small mute">${esc(c.team)}</div>` : ''}</div>`).join('') : `<p>${esc(t('noneYet'))}</p>`}<p class="small mute">${esc(t('showMeH'))}</p><a href="#community" class="small">${esc(t('community'))} →</a></div></div>` : joinBox()); };

V.community = () => { const clubs = me.clubs || [];
 return head(t('community'), t('commP')) + (reg() ? `<div class="card" style="margin-bottom:18px"><label class="check"><input type="checkbox" data-chg="showMe"${me.showInCommunity?' checked':''}><span>${esc(t('showMe'))}<br><span class="small mute" style="font-weight:400">${esc(t('showMeH'))}</span></span></label></div>` : '') + `
 <h2 style="font-size:26px">${esc(t('clubs'))}</h2><div class="grid2">${[['speaking','speakingP'],['debate','debateP']].map(([k,p]) => `<div class="card"><h3>${esc(t(k))}</h3><p>${esc(t(p))}</p><div class="foot">${!reg() ? `<a class="btn sm" href="#register">${esc(t('joinClub'))}</a>` : clubs.includes(k) ? `<span class="pill ok">${esc(t('member'))}</span><button type="button" class="btn ghost sm" data-act="club" data-id="${k}">${esc(t('leaveClub'))}</button>` : `<button type="button" class="btn sm" data-act="club" data-id="${k}">${esc(t('joinClub'))}</button>`}${admin ? `<span class="small mute">${esc(t('membersN', members.filter(m => (m.clubs||[]).includes(k)).length))}</span>` : ''}</div></div>`).join('')}</div>
 <div class="sec2"><h2>${esc(t('tMembers'))}</h2><input type="search" id="commQ" placeholder="${esc(t('search'))}" value="${esc(ui.q)}" style="margin-bottom:16px;max-width:460px"><div id="commList">${commList()}</div></div>`; };
function commList() { const q = ui.q.trim().toLowerCase();
 const list = community.filter(c => !q || [c.name,c.country,c.skills,c.about,(c.directions||[]).map(dirName).join(' ')].join(' ').toLowerCase().includes(q));
 return list.length ? `<div class="cards">${list.map(c => { const nm = String(c.name||'').split(' '); return `<div class="card"><div style="display:flex;gap:12px;align-items:center">${avatar({firstName:nm[0],lastName:nm[1],photo:c.photo})}<div><h3 style="font-size:18px">${esc(c.name)}</h3><span class="small mute">${esc(c.country||'')}</span></div></div>${c.about ? `<p>${esc(c.about)}</p>` : ''}${c.skills ? `<p class="small"><b>${esc(t('skills'))}:</b> ${esc(c.skills)}</p>` : ''}<div>${(c.directions||[]).map(dirChip).join('')}${c.lookingTeam ? `<span class="pill ok">${esc(t('lookingTeam'))}</span>` : ''}</div></div>`; }).join('')}</div>` : `<div class="empty">${esc(t('noMembers'))}</div>`; }

V.research = () => { const r = me.research || {};
 return head(t('research'), t('researchP')) + `<div class="grid2" style="align-items:start"><div class="card"><h3>${esc(t('rGuide'))}</h3><ol style="margin:0;padding-inline-start:20px;display:grid;gap:8px">${T.rSteps[LI].map(s => `<li>${esc(s)}</li>`).join('')}</ol><div class="foot"><a href="#assistant" class="btn ghost sm">${esc(t('assistant'))}</a><a href="#mentors" class="btn ghost sm">${esc(t('mentors'))}</a></div></div>
 ${reg() ? `<form class="form card" data-form="research"><h3>${esc(t('rForm'))}</h3><label class="f">${esc(t('rTopic'))} *<input type="text" name="topic" value="${esc(r.topic||'')}" required></label><label class="f">${esc(t('rField'))}<input type="text" name="field" value="${esc(r.field||'')}"></label><label class="f">${esc(t('rNeed'))}<textarea name="need">${esc(r.need||'')}</textarea></label><div style="display:flex;gap:12px;align-items:center"><button class="btn">${esc(t('submit'))}</button><span class="msgline" data-msg></span></div></form>` : joinBox()}</div>`; };

V.partners = () => head(t('partners'), t('partnersP')) + (C.partners.length ? `<div class="cards">${C.partners.map(p => `<div class="card"><span class="pill">${esc(p.type||'')}</span><h3>${esc(p.name)}</h3><p>${esc(p.desc||'')}</p>${safeUrl(p.link) ? `<div class="foot"><a href="${safeUrl(p.link)}" target="_blank" rel="noopener">${esc(t('open'))} ↗</a></div>` : ''}</div>`).join('')}</div>${sampleNote(C.partners)}` : `<div class="empty">${esc(t('noPartners'))}</div>`) +
 `<div class="card" style="margin-top:24px;flex-direction:row;justify-content:space-between;align-items:center;flex-wrap:wrap"><div><h3>${esc(t('becomePartner'))}</h3><p>${esc(t('becomePartnerP'))}</p></div><a class="btn" href="#contact">${esc(t('contact'))}</a></div>`;

V.contact = () => head(t('contact'), t('contactP')) + (reg() ? `<div class="grid2" style="align-items:start"><form class="form card" data-form="contact"><label class="f">${esc(t('subject'))} *<input type="text" name="subject" required></label><label class="f">${esc(t('message'))} *<textarea name="text" required></textarea></label><div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap"><button class="btn">${esc(t('send'))}</button><span class="msgline" data-msg></span></div></form>
 <div class="card"><h3>${esc(t('myMessages'))}</h3>${(me.messages||[]).length ? [...me.messages].reverse().map(m => `<div style="padding:8px 0;border-bottom:1px solid var(--line)"><b>${esc(m.subject)}</b><div class="small mute">${esc(new Date(m.at).toLocaleString(LOCALES[LI]))}</div><p style="margin:4px 0 0;white-space:pre-line">${esc(m.text)}</p></div>`).join('') : `<p>${esc(t('noneYet'))}</p>`}</div></div>` : joinBox());

V.assistant = () => head(t('assistant'), t('aiP'), chat.length ? `<button type="button" class="btn ghost sm" data-act="newChat">${esc(t('newChat'))}</button>` : '') + `<div style="max-width:860px"><div class="log" id="log" aria-live="polite">${logHtml()}</div>
 <div class="chips">${T.chips[LI].map(c => `<button type="button" data-act="chip">${esc(c)}</button>`).join('')}</div>
 <form class="ask" data-form="ask"><textarea name="q" id="q" placeholder="${esc(t('askPh'))}" rows="2"></textarea><button class="btn" id="askBtn"${ui.busy?' disabled':''}>${esc(t('send'))}</button></form>
 <p class="small mute">${esc(sample === false ? t('aiOff') : t('aiNote'))}</p><a class="btn ghost sm" href="#aitools" style="margin-top:8px">${esc(t('moreAI'))} →</a></div>`;
const logHtml = () => [{role:'assistant',content:t('aiHello')}, ...chat].map(m => `<div class="msg ${m.role==='user'?'u':'a'}">${esc(m.content)}</div>`).join('');


/* ---------- calculators ---------- */
const SYS = ['five','uz100','us','us4','pct','de','ects'];
const US = {'A+':4,'A':4,'A-':3.7,'B+':3.3,'B':3,'B-':2.7,'C+':2.3,'C':2,'C-':1.7,'D+':1.3,'D':1,'F':0};
const ECTS = {A:4,B:3.5,C:3,D:2.5,E:2,F:0};
const PCT = [[93,4],[90,3.7],[87,3.3],[83,3],[80,2.7],[77,2.3],[73,2],[70,1.7],[67,1.3],[65,1],[0,0]];
const num = v => { const n = parseFloat(String(v).replace(',', '.')); return isFinite(n) ? n : null; };
function toGpa(sys, v) {
 if (v === '' || v == null) return null;
 if (sys === 'us') return v in US ? US[v] : null;
 if (sys === 'ects') return v in ECTS ? ECTS[v] : null;
 const n = num(v); if (n === null) return null;
 if (sys === 'us4') return n >= 0 && n <= 4.3 ? Math.min(n, 4) : null;
 if (sys === 'five') return ({5:4,4:3,3:2,2:0,1:0})[Math.round(n)] ?? null;
 if (sys === 'uz100') return n < 0 || n > 100 ? null : n >= 86 ? 4 : n >= 71 ? 3 : n >= 55 ? 2 : 0;
 if (sys === 'pct') return n < 0 || n > 100 ? null : PCT.find(([c]) => n >= c)[1];
 if (sys === 'de') return n < 1 || n > 6 ? null : n <= 4 ? Math.min(4, 5 - n) : 0;
 return null;
}
const gradeInput = (sys, val, attrs) => {
 const opt = ks => `<select ${attrs}><option value="">—</option>${ks.map(k => `<option${String(val)===String(k)?' selected':''}>${k}</option>`).join('')}</select>`;
 if (sys === 'us') return opt(Object.keys(US)); if (sys === 'ects') return opt(Object.keys(ECTS)); if (sys === 'five') return opt([5,4,3,2]);
 const r = {us4:'0 – 4.0', uz100:'0 – 100', pct:'0 – 100', de:'1.0 – 5.0'}[sys];
 return `<input type="text" inputmode="decimal" ${attrs} value="${esc(val)}" placeholder="${r}">`;
};
function equivalents(g) {
 const letter = g >= 3.85 ? 'A' : g >= 3.5 ? 'A-' : g >= 3.15 ? 'B+' : g >= 2.85 ? 'B' : g >= 2.5 ? 'B-' : g >= 2.15 ? 'C+' : g >= 1.85 ? 'C' : g >= 1.5 ? 'C-' : g >= 1.15 ? 'D+' : g >= .85 ? 'D' : 'F';
 const pct = {A:'93–100','A-':'90–92','B+':'87–89',B:'83–86','B-':'80–82','C+':'77–79',C:'73–76','C-':'70–72','D+':'67–69',D:'65–66',F:'< 65'}[letter];
 const de = g >= 1 ? (5 - g).toFixed(1) : '5.0';
 const ects = g >= 3.75 ? 'A' : g >= 3.25 ? 'B' : g >= 2.75 ? 'C' : g >= 2.25 ? 'D' : g >= 1.75 ? 'E' : 'F';
 const uk = [['First (1st)','First (1st)','First (1st)'],['Upper second (2:1)','Upper second (2:1)','Upper second (2:1)'],['Lower second (2:2)','Lower second (2:2)','Lower second (2:2)'],['Third (3rd)','Third (3rd)','Third (3rd)'],['Fail','Fail','Fail']][g >= 3.7 ? 0 : g >= 3.3 ? 1 : g >= 3 ? 2 : g >= 2 ? 3 : 4][LI];
 const five = Math.max(2, Math.min(5, 1 + g)).toFixed(2);
 const rows = [['sys_us', letter],['sys_pct', pct + '%'],['sys_five', five],['sys_de', de],['sys_ects', ects],['sys_uk', uk]];
 return `<div class="eqv">${rows.map(([k, v]) => `<div><span>${esc(t(k))}</span><b>${esc(v)}</b></div>`).join('')}</div><p class="small mute" style="margin:10px 0 0">${esc(t('approx'))}</p>`;
}
function gpaOut() {
 let sum = 0, cr = 0;
 ui.courses.forEach(c => { const g = toGpa(ui.gsys, c.g), w = num(c.c) ?? (c.g !== '' ? 1 : null); if (g !== null && w > 0) { sum += g * w; cr += w; } });
 if (!cr) return `<p class="mute" style="margin:0">${esc(t('enterGrades'))}</p>`;
 const g = sum / cr;
 return `<span class="small" style="color:#C7B7A3">${esc(t('yourGpa'))}</span><span class="big">${g.toFixed(2)}</span><div class="bar" style="background:#6D2932"><i style="width:${g/4*100}%;background:#E8D8C4"></i></div><span class="small" style="color:#C7B7A3">${esc(t('totalCr'))}: ${+cr.toFixed(2)}</span>`;
}
function gpaEq() { let sum = 0, cr = 0; ui.courses.forEach(c => { const g = toGpa(ui.gsys, c.g), w = num(c.c) ?? (c.g !== '' ? 1 : null); if (g !== null && w > 0) { sum += g * w; cr += w; } }); return cr ? equivalents(sum / cr) : ''; }
const BANDS = { l:[[39,9],[37,8.5],[35,8],[32,7.5],[30,7],[26,6.5],[23,6],[18,5.5],[16,5],[13,4.5],[10,4],[8,3.5],[6,3],[4,2.5],[0,0]], r:[[39,9],[37,8.5],[35,8],[33,7.5],[30,7],[27,6.5],[23,6],[19,5.5],[15,5],[13,4.5],[10,4],[8,3.5],[6,3],[4,2.5],[0,0]] };
const rawBand = (k, v) => { const n = num(v); if (n === null || n < 0 || n > 40) return null; return BANDS[k].find(([c]) => n >= c)[1]; };
function ieltsOut() { const I = ui.ielts, xs = ['l','r','w','s'].map(k => num(I[k])).filter(x => x !== null && x >= 0 && x <= 9);
 const ov = xs.length === 4 ? Math.round(xs.reduce((a, b) => a + b, 0) / 4 * 2) / 2 : null;
 const rl = rawBand('l', I.rl), rr = rawBand('r', I.rr);
 return { ov: ov === null ? '—' : ov.toFixed(1), rl: rl === null ? '—' : rl.toFixed(1), rr: rr === null ? '—' : rr.toFixed(1) }; }
V.calc = () => {
 const tabs = `<div class="tabs">${['gpa','conv','ielts'].map(k => `<button type="button" data-act="calcTab" data-v="${k}" class="${ui.calcTab===k?'on':''}">${esc(t({gpa:'tGpa',conv:'tConv',ielts:'tIelts'}[k]))}</button>`).join('')}</div>`;
 let body = '';
 if (ui.calcTab === 'gpa') body = `<div class="calcGrid"><div class="card" id="gpaForm">
  <div class="upl"><span class="uplIc">${svg('news')}</span><div style="flex:1"><b>${esc(t('uplT'))}</b><p class="small mute" style="margin:2px 0 10px">${esc(t('uplP'))}</p>
   <label class="btn sm${ui.upl.busy?' dis':''}">${esc(ui.upl.busy ? t('uplReading') : t('uplBtn'))}<input type="file" id="trIn" accept="application/pdf,image/*" multiple${ui.upl.busy?' disabled':''}></label>
   <p class="small msgline" id="uplMsg" aria-live="polite" style="margin:8px 0 0">${esc(ui.upl.msg)}</p></div></div>
  <label class="f">${esc(t('gSystem'))}<select data-calc="gsys">${SYS.map(k => `<option value="${k}"${ui.gsys===k?' selected':''}>${esc(t('sys_'+k))}</option>`).join('')}</select></label>
  <div class="crs crsHead"><span>${esc(t('course'))}</span><span>${esc(t('credits'))}</span><span>${esc(t('grade'))}</span><span></span></div>
  ${ui.courses.map((c, i) => `<div class="crs"><input type="text" data-row="${i}" data-k="n" value="${esc(c.n)}" placeholder="${esc(t('coursePh'))}" aria-label="${esc(t('course'))}"><input type="text" inputmode="decimal" data-row="${i}" data-k="c" value="${esc(c.c)}" placeholder="1" aria-label="${esc(t('credits'))}">${gradeInput(ui.gsys, c.g, `data-row="${i}" data-k="g" aria-label="${esc(t('grade'))}"`)}<button type="button" class="x" data-act="rmCourse" data-i="${i}" aria-label="${esc(t('rm'))}">×</button></div>`).join('')}
  <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center"><button type="button" class="btn ghost sm" data-act="addCourse">${esc(t('addCourse'))}</button>${reg() ? `<button type="button" class="btn sm" data-act="saveGpa">${esc(t('saveGpa'))}</button><span class="msgline" id="gpaMsg"></span>` : ''}</div>
 </div><div class="calcSide"><div class="result" id="gpaOut">${gpaOut()}</div><div class="card"><h3>${esc(t('equiv'))}</h3><div id="gpaEq">${gpaEq() || `<p class="mute" style="margin:0">${esc(t('enterGrades'))}</p>`}</div></div></div></div>`;
 if (ui.calcTab === 'conv') { const g = toGpa(ui.csys, ui.cval);
  body = `<div class="calcGrid"><div class="card"><label class="f">${esc(t('gSystem'))}<select data-calc="csys">${SYS.map(k => `<option value="${k}"${ui.csys===k?' selected':''}>${esc(t('sys_'+k))}</option>`).join('')}</select></label><label class="f">${esc(t('cValue'))}${gradeInput(ui.csys, ui.cval, 'data-calc="cval"')}</label></div>
  <div class="calcSide"><div class="result" id="convOut">${g === null ? `<p class="mute" style="margin:0">${esc(t('enterGrades'))}</p>` : `<span class="small" style="color:#C7B7A3">${esc(t('sys_us4'))}</span><span class="big">${g.toFixed(2)}</span>`}</div><div class="card"><h3>${esc(t('equiv'))}</h3><div id="convEq">${g === null ? '' : equivalents(g)}</div></div></div></div>`; }
 if (ui.calcTab === 'ielts') { const o = ieltsOut(), I = ui.ielts;
  const f = (k, l) => `<label class="f">${esc(t(l))}<input type="text" inputmode="decimal" data-ielts="${k}" value="${esc(I[k])}" placeholder="0 – 9"></label>`;
  body = `<div class="calcGrid"><div class="card"><p class="mute" style="margin:0">${esc(t('ieltsP'))}</p><div class="fr">${f('l','listening')}${f('r','reading')}</div><div class="fr">${f('w','writing')}${f('s','speaking')}</div>
   <h3 style="margin-top:10px">${esc(t('rawT'))}</h3><div class="fr"><label class="f">${esc(t('rawL'))}<input type="text" inputmode="numeric" data-ielts="rl" value="${esc(I.rl)}" placeholder="0 – 40"></label><label class="f">${esc(t('rawR'))}<input type="text" inputmode="numeric" data-ielts="rr" value="${esc(I.rr)}" placeholder="0 – 40"></label></div><p class="small mute" style="margin:0">${esc(t('rawNote'))}</p></div>
   <div class="calcSide"><div class="result"><span class="small" style="color:#C7B7A3">${esc(t('overall'))}</span><span class="big" id="ieOv">${o.ov}</span></div><div class="card"><div class="eqv"><div><span>${esc(t('rawL'))}</span><b id="ieRl">${o.rl}</b></div><div><span>${esc(t('rawR'))}</span><b id="ieRr">${o.rr}</b></div></div></div></div></div>`; }
 return head(t('calc'), t('calcP')) + tabs + body;
};
function calcInput(el) {
 if (el.dataset.row !== undefined) { ui.courses[+el.dataset.row][el.dataset.k] = el.value; const o = $('gpaOut'); if (o) o.innerHTML = gpaOut(); const e = $('gpaEq'); if (e) e.innerHTML = gpaEq() || `<p class="mute" style="margin:0">${esc(t('enterGrades'))}</p>`; return true; }
 if (el.dataset.calc === 'gsys') { ui.gsys = el.value; ui.courses = ui.courses.map(c => ({...c, g:''})); render(true); return true; }
 if (el.dataset.calc === 'csys') { ui.csys = el.value; ui.cval = ''; render(true); return true; }
 if (el.dataset.calc === 'cval') { ui.cval = el.value; const g = toGpa(ui.csys, ui.cval); $('convOut').innerHTML = g === null ? `<p class="mute" style="margin:0">${esc(t('enterGrades'))}</p>` : `<span class="small" style="color:#C7B7A3">${esc(t('sys_us4'))}</span><span class="big">${g.toFixed(2)}</span>`; $('convEq').innerHTML = g === null ? '' : equivalents(g); return true; }
 if (el.dataset.ielts) { ui.ielts[el.dataset.ielts] = el.value; const o = ieltsOut(); $('ieOv').textContent = o.ov; $('ieRl').textContent = o.rl; $('ieRr').textContent = o.rr; return true; }
 return false;
}


/* ---------- reading a grades document (PDF / photo) with the AI ---------- */
const PDFJS = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/';
let pdfLib = null;
async function loadPdfJs() {
 if (pdfLib) return pdfLib;
 const add = src => new Promise((res, rej) => { const sc = document.createElement('script'); sc.src = src; sc.onload = res; sc.onerror = rej; document.head.append(sc); });
 await add(PDFJS + 'pdf.worker.min.js'); await add(PDFJS + 'pdf.min.js');
 pdfLib = window.pdfjsLib; pdfLib.GlobalWorkerOptions.workerSrc = PDFJS + 'pdf.worker.min.js'; return pdfLib;
}
const canvasBlob = c => new Promise(r => c.toBlob(r, 'image/jpeg', .85));
async function fileToImages(f, left) {
 if (f.type === 'application/pdf' || /\.pdf$/i.test(f.name)) {
  const lib = await loadPdfJs(), pdf = await lib.getDocument({ data: new Uint8Array(await f.arrayBuffer()) }).promise, out = [];
  for (let i = 1; i <= Math.min(pdf.numPages, left); i++) { const pg = await pdf.getPage(i), v0 = pg.getViewport({scale:1}), v = pg.getViewport({ scale: Math.min(2.2, 1800 / Math.max(v0.width, v0.height)) });
   const c = document.createElement('canvas'); c.width = v.width; c.height = v.height; const cx = c.getContext('2d'); cx.fillStyle = '#fff'; cx.fillRect(0, 0, c.width, c.height);
   await pg.render({ canvasContext: cx, viewport: v }).promise; out.push(await canvasBlob(c)); }
  return { imgs: out, cut: pdf.numPages > left };
 }
 const bmp = await createImageBitmap(f), k = Math.min(1, 1800 / Math.max(bmp.width, bmp.height)), c = document.createElement('canvas');
 c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k); c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
 return { imgs: [await canvasBlob(c)], cut: false };
}
const EXTRACT = `You read academic grade documents: university transcripts, diploma supplements, school certificates (attestat / shahodatnoma) with or without an apostille, report cards. They may be in Uzbek (Latin or Cyrillic), Russian, English or another language.
Extract every subject with its FINAL grade. Reply with JSON only, no other text:
{"system": "five" | "uz100" | "us" | "us4" | "pct" | "de" | "ects" | null, "courses": [{"n": "subject name as written", "c": credits or hours as a number, or null, "g": "grade"}]}
Systems: five = marks 2–5 (CIS / Uzbekistan schools; отлично/a'lo=5, хорошо/yaxshi=4, удовлетворительно/qoniqarli=3, неудовлетворительно/qoniqarsiz=2); uz100 = 0–100 points (Uzbek universities); us = letters A+ to F; us4 = numeric 0–4; pct = percentages; de = German 1.0–5.0; ects = ECTS letters A–F.
Write every g in the chosen system's format: five -> "5","4","3","2"; us -> "A","A-","B+"…; ects -> "A"…"F"; numbers as plain numbers. If a subject shows both points and a letter or mark, use the system most of the document uses.
Ignore apostille stamps, seals, signatures, registration numbers, totals and overall averages. Skip pass/fail-only subjects (зачёт / sinov / pass). If there are no grades, return {"system": null, "courses": []}.`;
function parseJsonLoose(x) { if (x && typeof x === 'object') return x; const m = String(x || '').match(/\{[\s\S]*\}/); try { return m ? JSON.parse(m[0]) : null; } catch (e) { return null; } }
async function readTranscript(files) {
 const setMsg = m => { ui.upl.msg = m; const el = $('uplMsg'); if (el) el.textContent = m; };
 if (!sample) { setMsg(t('uplOff')); return; }
 let lim = null; try { lim = await sample.limits?.(); } catch (e) {}
 if (lim && !lim.images) { setMsg(t('uplOff')); return; }
 ui.upl.busy = true; ui.upl.msg = ''; render(true); setMsg(t('uplReading'));
 try {
  let imgs = [], cut = false;
  for (const f of files) { if (imgs.length >= 6) { cut = true; break; } const r = await fileToImages(f, 6 - imgs.length); imgs = imgs.concat(r.imgs); cut = cut || r.cut; }
  if (!imgs.length) throw new Error('empty');
  let out = null;
  try { out = sample.json ? await sample.json(EXTRACT, { images: imgs, modelTier: 'default' }) : null; } catch (e) { if (e?.code === 'not_granted') throw e; out = null; }
  if (!out) { const r = await sample(EXTRACT, { images: imgs, modelTier: 'default' }); out = parseJsonLoose(r.text); } else out = parseJsonLoose(out);
  const sys = SYS.includes(out?.system) ? out.system : null;
  const list = (Array.isArray(out?.courses) ? out.courses : []).filter(c => c && c.n).slice(0, 80)
   .map(c => ({ n: String(c.n).slice(0, 120), c: c.c == null || c.c === '' ? '' : String(c.c), g: c.g == null ? '' : String(c.g).trim().toUpperCase().replace(/^([A-F][+-]?)$/, '$1') }));
  ui.upl.busy = false;
  if (!sys || !list.length) { ui.upl.msg = t('uplNone'); render(true); return; }
  ui.gsys = sys;
  ui.courses = list.map(c => ({ ...c, g: toGpa(sys, c.g) === null ? '' : (sys === 'five' ? String(Math.round(num(c.g))) : c.g) }));
  ui.upl.msg = t('uplFound', list.length) + (cut ? ' ' + t('uplPages') : '');
  render(true);
 } catch (e) {
  ui.upl.busy = false; ui.upl.msg = e?.code === 'not_granted' ? t('uplOff') : t('uplErr'); render(true);
 }
}


/* ---------- free AI models directory ---------- */
const AIT = [
 {n:'Google Gemini', by:'Google', url:'https://gemini.google.com', u:['study','write','research','lang'], d:['All-round study help: explanations, essay feedback, summaries of YouTube videos and Google Docs.','Универсальная помощь в учёбе: объяснения, отзывы на эссе, конспекты видео YouTube и Google Docs.','Universal o‘quv yordami: tushuntirishlar, insho bo‘yicha fikr, YouTube videolari va Google Docs xulosalari.']},
 {n:'NotebookLM', by:'Google', url:'https://notebooklm.google.com', u:['study','research'], d:['Upload your lecture notes or PDFs and get summaries, quizzes, flashcards and audio overviews based only on your sources.','Загрузите конспекты или PDF — получите конспекты, тесты, карточки и аудиообзоры только по вашим материалам.','Ma’ruza yozuvlari yoki PDF yuklang — faqat o‘z manbalaringiz asosida xulosa, test, kartochka va audio sharh oling.']},
 {n:'ChatGPT', by:'OpenAI', url:'https://chatgpt.com', u:['study','write','code','lang'], d:['The best-known assistant: explanations, writing practice, brainstorming and step-by-step help.','Самый известный помощник: объяснения, тренировка письма, мозговой штурм и пошаговая помощь.','Eng mashhur yordamchi: tushuntirishlar, yozish mashqi, g‘oyalar va bosqichma-bosqich yordam.']},
 {n:'Claude', by:'Anthropic', url:'https://claude.ai', u:['write','code','research'], d:['Strong at long texts and careful writing: reading big documents, CV and motivation letter feedback, coding.','Силён в длинных текстах и аккуратном письме: чтение больших документов, отзывы на CV и мотивационные письма, программирование.','Uzun matn va puxta yozishda kuchli: katta hujjatlarni o‘qish, CV va motivatsion xat bo‘yicha fikr, dasturlash.']},
 {n:'Microsoft Copilot', by:'Microsoft', url:'https://copilot.microsoft.com', u:['study','write'], d:['Quizzes, flashcards and voice study; works well with Word and PowerPoint.','Тесты, карточки и голосовые занятия; удобно вместе с Word и PowerPoint.','Testlar, kartochkalar va ovozli mashg‘ulotlar; Word va PowerPoint bilan qulay.']},
 {n:'DeepSeek', by:'DeepSeek', url:'https://chat.deepseek.com', u:['math','code'], d:['Very good at math, logic and programming — a useful second opinion to check another AI’s answer.','Очень хорош в математике, логике и программировании — полезное «второе мнение» для проверки ответа другого ИИ.','Matematika, mantiq va dasturlashda juda yaxshi — boshqa SI javobini tekshirish uchun foydali «ikkinchi fikr».']},
 {n:'Qwen Chat', by:'Alibaba', url:'https://chat.qwen.ai', u:['lang','math','code'], d:['Free multilingual chat that handles many languages well, plus math and coding.','Бесплатный многоязычный чат: хорошо работает с разными языками, математикой и кодом.','Bepul ko‘p tilli chat: turli tillar, matematika va kod bilan yaxshi ishlaydi.']},
 {n:'Le Chat', by:'Mistral AI', url:'https://chat.mistral.ai', u:['write','research'], d:['Fast answers and web search from a European AI company with a focus on privacy.','Быстрые ответы и поиск в интернете от европейской ИИ‑компании с упором на приватность.','Maxfiylikka e’tibor beruvchi Yevropa SI kompaniyasidan tezkor javoblar va internet qidiruvi.']},
 {n:'Perplexity', by:'Perplexity', url:'https://www.perplexity.ai', u:['research'], d:['Research with sources: every answer links to the websites it used, so you can check the facts.','Поиск с источниками: каждый ответ ссылается на сайты, которые использовал, — факты можно проверить.','Manbali qidiruv: har bir javob foydalangan saytlarga havola beradi — faktlarni tekshirish mumkin.']}];
const UT = ['all','study','write','math','research','code','lang'];
V.aitools = () => { const list = AIT.filter(a => ui.aiTab === 'all' || a.u.includes(ui.aiTab));
 return head(t('aitools'), t('aitoolsP')) + `<div class="tabs">${UT.map(k => `<button type="button" data-act="aiTab" data-v="${k}" class="${ui.aiTab===k?'on':''}">${esc(t('u_'+k))}</button>`).join('')}</div>
 <div class="cards">
  ${ui.aiTab === 'all' ? `<div class="card hi"><span class="aimono" style="background:#E8D8C4;color:#561C24">${svg('assistant')}</span><span class="pill" style="align-self:flex-start;background:#6D2932;color:#E8D8C4">${esc(t('builtIn'))}</span><h3 style="color:#F6EEE4">YLA AI Assistant</h3><p style="color:#E8D8C4">${esc(t('builtInP'))}</p><div class="foot"><a class="btn sm" href="#assistant" style="background:#E8D8C4;color:#561C24">${esc(t('ctaAI'))}</a></div></div>` : ''}
  ${list.map(a => `<div class="card"><div style="display:flex;gap:12px;align-items:center"><span class="aimono">${esc(a.n.split(' ').map(w => w[0]).join('').slice(0,2))}</span><div><h3 style="font-size:20px">${esc(a.n)}</h3><span class="small mute">${esc(t('by'))} ${esc(a.by)}</span></div></div>
   <div>${a.u.map(k => `<span class="chip">${esc(t('u_'+k))}</span>`).join('')}</div><p>${esc(a.d[LI])}</p>
   <div class="foot"><a class="btn sm" href="${safeUrl(a.url)}" target="_blank" rel="noopener">${esc(t('open'))} ↗</a><span class="pill">${esc(t('freeTag'))}</span></div></div>`).join('')}
 </div><p class="note" style="margin-top:20px">${esc(t('aiRules'))}</p>`; };

/* ---------- admin ---------- */
V.admin = () => { if (!admin) return head(t('admin')) + `<div class="empty">—</div>`;
 const tabs = `<div class="tabs">${['members','inbox','content','site'].map(k => `<button type="button" data-act="adTab" data-v="${k}" class="${ui.adTab===k?'on':''}">${esc(k === 'site' ? ['Site text & photos','Тексты и фото','Matn va suratlar'][LI] : t('t'+k[0].toUpperCase()+k.slice(1)))}</button>`).join('')}</div>`;
 return head(t('admin'), t('adminP')) + tabs + (ui.adTab === 'members' ? adMembers() : ui.adTab === 'inbox' ? adInbox() : ui.adTab === 'site' ? '<div id="adSite"></div>' : adContent()); };
const regMembers = () => members.filter(m => m.registeredAt).sort((a,b) => (b.submitted||0) - (a.submitted||0));
const stSel = (id, field, key, keys, cur, pre) => `<select data-st="${esc(id)}" data-field="${field}" data-key="${esc(key||'')}">${selectOpts(keys, cur, pre)}</select>`;
function adMembers() { const list = regMembers();
 return `<p class="small mute">${esc(t('membersN', list.length))}</p><div class="tw"><table><thead><tr><th>${esc(t('thMember'))}</th><th>${esc(t('thContact'))}</th><th>${esc(t('thDirs'))}</th><th>${esc(t('thGoal'))}</th><th>${esc(t('status'))}</th></tr></thead><tbody>
 ${list.map(m => `<tr><td><div style="display:flex;gap:10px;align-items:center">${avatar(m)}<div><b>${esc(fullName(m))}</b><div class="small mute">${esc(m.age)} · ${esc(m.country)}</div></div></div></td><td>${esc(m.email)}<div class="small mute">${esc(m.format||'')}</div></td><td>${(m.directions||[]).map(dirChip).join('')}</td><td>${esc(m.goal||'')}${m.skills ? `<div class="small mute">${esc(m.skills)}</div>` : ''}</td><td>${stSel(m._id,'status','',['new','work','done'],m.status||'new','st_')}</td></tr>`).join('') || `<tr><td colspan="5" class="mute">${esc(t('noneYet'))}</td></tr>`}</tbody></table></div>`; }
function adInbox() { const ms = regMembers(), rows = [];
 const block = (title, head, body) => `<div class="sec2"><h2 style="font-size:24px">${esc(title)}</h2><div class="tw"><table><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${body || `<tr><td colspan="${head.length}" class="mute">${esc(t('noneYet'))}</td></tr>`}</tbody></table></div></div>`;
 const who = m => `<b>${esc(fullName(m))}</b><div class="small mute">${esc(m.email)}</div>`;
 const vol = ms.flatMap(m => Object.entries(m.vol||{}).map(([id,v]) => `<tr><td>${who(m)}</td><td>${esc(C.volunteering.find(x=>x.id===id)?.title || id)}</td><td>${stSel(m._id,'vol',id,['applied','approved','rejected','completed'],v.status,'v_')}</td></tr>`)).join('');
 const men = ms.flatMap(m => Object.entries(m.mentorReqs||{}).map(([id,r]) => `<tr><td>${who(m)}</td><td>${esc(C.mentors.find(x=>x.id===id)?.name || id)}</td><td>${esc(r.msg)}</td><td>${stSel(m._id,'mentorReqs',id,['pending','scheduled','done'],r.status||'pending','m_')}</td></tr>`)).join('');
 const su = ms.filter(m => m.startup?.name).map(m => `<tr><td>${who(m)}</td><td><b>${esc(m.startup.name)}</b><div class="small">${esc(m.startup.problem||'')}</div><div class="small mute">${esc(m.startup.solution||'')}</div></td><td>${esc(t('st_'+(m.startup.stage||'idea')))}${m.startup.incubator ? ' · incubator' : ''}${m.startup.team ? `<div class="small mute">${esc(m.startup.team)}</div>` : ''}</td><td>${stSel(m._id,'startup','',['submitted','review','accepted','declined'],m.startup.status||'submitted','s_')}</td></tr>`).join('');
 const rs = ms.filter(m => m.research?.topic).map(m => `<tr><td>${who(m)}</td><td>${esc(m.research.topic)}</td><td>${esc(m.research.field||'')}</td><td>${esc(m.research.need||'')}</td></tr>`).join('');
 const msg = ms.flatMap(m => (m.messages||[]).map(x => ({m,x}))).sort((a,b) => b.x.at - a.x.at).map(({m,x}) => `<tr><td>${who(m)}</td><td>${esc(new Date(x.at).toLocaleString(LOCALES[LI]))}</td><td><b>${esc(x.subject)}</b><div style="white-space:pre-line">${esc(x.text)}</div></td></tr>`).join('');
 const ev = upcoming().map(e => { const ps = ms.filter(m => (m.events||[]).includes(e.id)); return `<tr><td><b>${esc(e.title)}</b><div class="small mute">${esc(fmt(e.date))}</div></td><td>${ps.length}</td><td>${ps.map(p => esc(fullName(p))).join(', ')}</td></tr>`; }).join('');
 return block(t('events'), [t('f_title'), '#', t('tMembers')], ev) + block(t('volunteering'), [t('thMember'), t('f_title'), t('status')], vol) + block(t('mentors'), [t('thMember'), t('mentors'), t('message'), t('status')], men)
  + block(t('startup'), [t('thMember'), t('sName'), t('sStage'), t('status')], su) + block(t('research'), [t('thMember'), t('rTopic'), t('rField'), t('rNeed')], rs) + block(t('contact'), [t('thMember'), t('f_date'), t('message')], msg); }
function adContent() { const col = ui.adCol, list = C[col], ed = ui.edit;
 const label = x => x.title || x.name || x.id;
 const field = ([k, type], it) => { const v = esc(it[k] ?? ''), L = esc(t('f_'+k));
  if (type === 'area') return `<label class="f">${L}<textarea name="${k}">${v}</textarea></label>`;
  if (type === 'dir') return `<label class="f">${L}<select name="${k}"><option value="">—</option>${D.map(d => `<option value="${d.id}"${it[k]===d.id?' selected':''}>${esc(d.n)}</option>`).join('')}</select></label>`;
  if (type === 'otype') return `<label class="f">${L}<select name="${k}">${selectOpts(OTYPES, it[k]||'program', 'o_')}</select></label>`;
  return `<label class="f">${L}<input type="${type==='url'?'url':type}" name="${k}" value="${v}"${k==='title'||k==='name'?' required':''}></label>`; };
 return `<div class="tabs">${COLS.map(c => `<button type="button" data-act="adCol" data-v="${c}" class="${col===c?'on':''}">${esc(t(c))} (${C[c].length})</button>`).join('')}</div>
 <div class="grid2" style="align-items:start"><div class="card"><div style="display:flex;justify-content:space-between;align-items:center;gap:10px"><h3>${esc(t(col))}</h3><button type="button" class="btn sm" data-act="edit" data-id="">${esc(t('addNew'))}</button></div>
  ${list.map(x => `<div style="display:flex;justify-content:space-between;gap:8px;align-items:center;padding:8px 0;border-bottom:1px solid var(--line)"><span><b>${esc(label(x))}</b>${x.date||x.deadline ? `<div class="small mute">${esc(fmt(x.date||x.deadline))}</div>` : ''}${x.sample ? `<span class="pill">sample</span>` : ''}</span><span style="display:flex;gap:6px;flex:none"><button type="button" class="btn ghost sm" data-act="edit" data-id="${esc(x.id)}">${esc(t('edit'))}</button><button type="button" class="btn ghost sm" data-act="del" data-id="${esc(x.id)}">${esc(ui.delArm===x.id ? t('sure') : t('del'))}</button></span></div>`).join('') || `<p>${esc(t('noneYet'))}</p>`}</div>
  ${ed ? `<form class="form card" data-form="content">${SCH[col].map(f => field(f, ed.item)).join('')}<div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap"><button class="btn">${esc(t('save'))}</button><button type="button" class="btn ghost" data-act="edit" data-id="__close">${esc(t('cancel'))}</button><span class="msgline" data-msg></span></div></form>` : ''}</div>`; }


/* ---------- motion ---------- */
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
let rvObs = null;
function animateIn(root, again) {
 if (calm() || !('IntersectionObserver' in window)) return;
 rvObs?.disconnect();
 rvObs = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('shown'); rvObs.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: .08 });
 const sel = root.id === 'landing' ? '.sec .in>div,.sec .in>.center,.dirs>.dir,.steps>.step,.li,.dsteps li,.dev,.band>*,footer .in>div' : '.cards>*,.grid2>*,.grid3>*,.calcGrid>*,.pick>*,.tw,.sec2';
 const els = root.querySelectorAll(sel), seen = new Map();
 const vh = innerHeight;
 els.forEach(el => { const p = el.parentElement, k = (seen.get(p) || 0); seen.set(p, k + 1);
  if (again && el.getBoundingClientRect().top < vh) return;
  el.style.transitionDelay = again ? '0ms' : Math.min(k, 7) * 70 + 'ms'; el.classList.add('rv'); rvObs.observe(el); });
 if (again) return;
 root.querySelectorAll('[data-count]').forEach(el => { const to = +el.dataset.count, suf = el.dataset.suf || ''; if (!to) return; const t0 = performance.now();
  const step = now => { const k = Math.min(1, (now - t0) / 900), v = Math.round(to * (1 - Math.pow(1 - k, 3))); el.textContent = v + suf; if (k < 1) requestAnimationFrame(step); }; el.textContent = '0' + suf; requestAnimationFrame(step); });
 const m = $('main'); if (m) { m.classList.remove('enter'); void m.offsetWidth; m.classList.add('enter'); }
}


/* ---------- доступ только после регистрации ----------
   Пока человек не зарегистрировался, он видит заголовок раздела и
   приглашение вступить. Открыты только главная страница и сама форма
   регистрации; на главной по-прежнему показаны ближайшие мероприятия и
   новости, чтобы было видно, ради чего вступать. */
const GATED = ['calc','aitools','assistant','mentors','opportunities','volunteering','community',
                'events','news','programs','startup','research','partners','contact'];
const gate = (route, title, sub) => head(title, sub) + joinBox();

/* ---------- render ---------- */
let pending = false;
const route = () => { const r = location.hash.slice(1); return ROUTES.includes(r) ? r : 'home'; };
function render(keepScroll) {
 const r = route();
 document.documentElement.lang = LANGS[LI];
 if (r === 'home') { $('landing').innerHTML = landing(); startDemoTimer(); $('landing').hidden = false; $('cabinet').hidden = true; $('cabinet').innerHTML = ''; }
 else { const vv = (GATED.includes(r) && !reg()) ? gate(r, t(r), '') : (V[r] || V.dashboard)();
  $('cabinet').innerHTML = shell(r, vv); $('cabinet').hidden = false; $('landing').hidden = true; $('landing').innerHTML = ''; const lg = $('log'); if (lg) lg.scrollTop = lg.scrollHeight; }
 if (!keepScroll) window.scrollTo(0, 0);
 animateIn(r === 'home' ? $('landing') : $('cabinet'), keepScroll);
}
const typing = () => { const a = document.activeElement; return a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) && a.type !== 'checkbox'; };
function soft() { if (typing() || ui.edit) { pending = true; return; } render(true); }
document.addEventListener('focusout', () => setTimeout(() => { if (pending && !typing() && !ui.edit) { pending = false; render(true); } }, 50));
addEventListener('hashchange', () => { ui.edit = null; ui.openMentor = null; render(); });

/* ---------- saving ---------- */
let wq = Promise.resolve();
const msg = (form, text) => { const el = form?.querySelector('[data-msg]'); if (el) el.textContent = text; };
function saveMe(patch, form) {
 if (ui.demo) { me = {...me, ...patch}; msg(form, t('demoSaved')); return Promise.resolve(true); }
 if (!db || !uid) { msg(form, t('signInNote')); return Promise.resolve(false); }
 const first = !meLoaded || !me.registeredAt && patch.registeredAt;
 me = {...me, ...patch}; msg(form, t('saving'));
 return wq = wq.then(async () => {
  try { if (first) await db.doc('members/' + uid).set(me); else await db.doc('members/' + uid).update(patch); meLoaded = true; msg(form, t('saved')); return true; }
  catch (e) { msg(form, t('err')); return false; }
 });
}
function syncCard() {
 if (ui.demo || !db || !uid) return;
 const ref = db.doc('community/' + uid);
 wq = wq.then(() => (me.showInCommunity ? ref.set({ name: fullName(me), country: me.country||'', skills: me.skills||'', about: String(me.aboutMe||'').slice(0,240), directions: me.directions||[], photo: me.photo||'', lookingTeam: !!me.startup?.looking, startupName: me.startup?.looking ? me.startup.name||'' : '', team: me.startup?.looking ? me.startup.team||'' : '', updatedAt: Date.now() }) : ref.delete()).catch(() => {}));
}
const fd = f => Object.fromEntries(new FormData(f));

const contactOf = v => ({
 email: String(v.email||'').trim(),
 phone: String(v.phone||'').trim(),
 telegram: String(v.telegram||'').trim().replace(/^@+/,'')
});
const contactOk = c => /.+@.+\..+/.test(c.email) || c.phone.replace(/\D/g,'').length >= 7 || c.telegram.length >= 3;

const FORM = {
 async register(f) { const v = fd(f), dirs = [...f.querySelectorAll('input[name=dir]:checked')].map(x => x.value);
  const c = contactOf(v);
  if (!v.firstName.trim() || !v.lastName.trim() || !contactOk(c)) { msg(f, t('need')); return; }
  const patch = { firstName:v.firstName.trim(), lastName:v.lastName.trim(), email:c.email, phone:c.phone, telegram:c.telegram,
   directions:dirs, submitted:Date.now(), status:'new', registeredAt:Date.now() };
  if (await saveMe(patch, f)) { ui.draftPhoto = undefined; location.hash = '#dashboard'; } },
 async profile(f) { const v = fd(f);
  const c = contactOf(v);
  if (!v.firstName.trim() || !v.lastName.trim() || !contactOk(c)) { msg(f, t('need')); return; }
  const patch = { firstName:v.firstName.trim(), lastName:v.lastName.trim(), age:v.age ? Number(v.age) : '', country:(v.country||'').trim(), email:c.email, phone:c.phone, telegram:c.telegram, aboutMe:(v.aboutMe||'').trim(), skills:(v.skills||'').trim(), achievements:(v.achievements||'').trim() };
  if (ui.draftPhoto !== undefined) patch.photo = ui.draftPhoto;
  if (await saveMe(patch, f)) { ui.draftPhoto = undefined; syncCard(); render(true); msg(document.querySelector('form[data-form=profile]'), t('saved')); } },
 async programs(f) { const v = fd(f), dirs = [...f.querySelectorAll('input[name=dir]:checked')].map(x => x.value);
  if (!dirs.length) { msg(f, t('need')); return; }
  if (await saveMe({ directions:dirs, goal:v.goal.trim(), format:v.format, submitted:Date.now(), status: me.status === 'done' ? 'new' : (me.status||'new') }, f)) { syncCard(); } },
 async mentor(f) { const text = fd(f).msg.trim(); if (!text) return; const id = f.dataset.id;
  if (await saveMe({ mentorReqs: {...(me.mentorReqs||{}), [id]: {msg:text, status:'pending', at:Date.now()}} }, f)) { ui.openMentor = null; render(true); } },
 async startup(f) { const v = fd(f); if (!v.name.trim()) return;
  const s = { name:v.name.trim(), problem:v.problem.trim(), solution:v.solution.trim(), stage:v.stage, team:v.team.trim(), incubator:!!v.incubator, looking:!!v.looking, status: me.startup?.status || 'submitted', at:Date.now() };
  if (await saveMe({ startup:s }, f)) { if (s.looking && !me.showInCommunity) await saveMe({ showInCommunity:true }); syncCard(); } },
 async research(f) { const v = fd(f); if (!v.topic.trim()) return; await saveMe({ research:{ topic:v.topic.trim(), field:v.field.trim(), need:v.need.trim(), at:Date.now() } }, f); },
 async contact(f) { const v = fd(f); if (!v.subject.trim() || !v.text.trim()) return;
  if (await saveMe({ messages:[...(me.messages||[]), {subject:v.subject.trim(), text:v.text.trim(), at:Date.now()}].slice(-30) }, f)) { render(true); msg(document.querySelector('form[data-form=contact]'), t('msgSent')); } },
 ask(f) { const q = f.q.value; f.q.value = ''; ask(q); },
 async content(f) { const v = fd(f), col = ui.adCol, id = ui.edit.id || uidGen();
  const item = {}; SCH[col].forEach(([k]) => item[k] = String(v[k] ?? '').trim());
  if (item.link && !/^https:\/\//i.test(item.link)) item.link = '';
  try { msg(f, t('saving')); await db.doc(col + '/' + id).set({...item, updatedAt:Date.now()}); ui.edit = null; render(true); } catch (e) { msg(f, t('err')); } }
};

const ACT = {
 lang(el) { LI = +el.dataset.l; try { localStorage.setItem('yla-lang', LANGS[LI]); } catch(e) {} render(true); },
 rmPhoto() { ui.draftPhoto = ''; keepForm(); },
 evTab(el) { ui.evTab = el.dataset.v; render(true); }, oppTab(el) { ui.oppTab = el.dataset.v; render(true); },
 adTab(el) { ui.adTab = el.dataset.v; ui.edit = null; render(true); }, adCol(el) { ui.adCol = el.dataset.v; ui.edit = null; ui.delArm = null; render(true); },
 async evToggle(el) { const id = el.dataset.id, cur = me.events||[]; await saveMe({ events: cur.includes(id) ? cur.filter(x => x !== id) : [...cur, id] }); render(true); },
 async volApply(el) { await saveMe({ vol: {...(me.vol||{}), [el.dataset.id]: {status:'applied', at:Date.now()}} }); render(true); },
 mentorOpen(el) { ui.openMentor = el.dataset.id || null; render(true); },
 async club(el) { const k = el.dataset.id, cur = me.clubs||[]; await saveMe({ clubs: cur.includes(k) ? cur.filter(x => x !== k) : [...cur, k] }); render(true); },
 cert(el) { const v = C.volunteering.find(x => x.id === el.dataset.id); if (!v) return; const d = $('dlg');
  d.innerHTML = `<div class="cert"><span class="crest" aria-hidden="true"></span><p class="kick" style="color:#6D2932">YLA PROJECT</p><h2>${esc(t('certT'))}</h2><span class="nm">${esc(fullName(me))}</span><p style="max-width:440px;margin:0">${esc(t('certP'))}</p><h3 style="margin:0">«${esc(v.title)}»</h3><p class="small" style="color:#765a54">${esc(fmt(today()))}</p><button type="button" class="btn" data-act="closeDlg" style="background:#561C24;color:#F6EEE4">${esc(t('close'))}</button></div>`;
  d.showModal(); },
 closeDlg() { $('dlg').close(); },
 async dlCard() { const m = $('cardMsg'); try { const blob = await drawCardPng(); await downloads.save({ filename: memberId(me) + '.png', data: blob }); if (m) m.textContent = t('saved'); } catch (e) { if (m) m.textContent = e?.code === 'declined' ? '' : t('dlFail'); } },
 async copyId() { const m = $('cardMsg'); try { await navigator.clipboard.writeText(memberId(me)); if (m) m.textContent = t('copied'); } catch (e) { if (m) m.textContent = memberId(me); } },
 async installApp() { try { const r = await desk.install.request(); if (r === 'installed') { deskState = 'installed'; render(true); } } catch (e) {} },
 async openApp() { try { await desk.install.open(); } catch (e) {} },
 aiTab(el) { ui.aiTab = el.dataset.v; render(true); },
 calcTab(el) { ui.calcTab = el.dataset.v; render(true); },
 addCourse() { ui.courses.push({n:'',c:'',g:''}); render(true); const ins = document.querySelectorAll('[data-row][data-k="n"]'); ins[ins.length-1]?.focus(); },
 rmCourse(el) { ui.courses.splice(+el.dataset.i, 1); if (!ui.courses.length) ui.courses.push({n:'',c:'',g:''}); render(true); },
 async saveGpa() { const ok = await saveMe({ gpa: { sys: ui.gsys, courses: ui.courses.filter(c => c.n || c.g), at: Date.now() } }); const m = $('gpaMsg'); if (m) m.textContent = ok ? (ui.demo ? t('demoSaved') : t('saved')) : t('err'); },
 demoStep(el) { const v = el.dataset.i; setDemo(v === 'prev' ? ui.demoStep - 1 : v === 'next' ? ui.demoStep + 1 : +v); startDemoTimer(); },
 startDemo() { if (!ui.demo) { realMe = me; me = JSON.parse(JSON.stringify(DEMO_ME)); ui.demo = true; } location.hash = '#dashboard'; render(); },
 exitDemo() { ui.demo = false; me = realMe || {}; realMe = null; location.hash = '#home'; render(); },
 joinReal() { ui.demo = false; me = realMe || {}; realMe = null; location.hash = '#register'; render(); },
 menu(el) { const h = $('top'); const o = h.classList.toggle('open'); el.setAttribute('aria-expanded', o); },
 side() { const sh = $('shell'); const o = sh.classList.toggle('open'); sh.querySelector('.dock button')?.setAttribute('aria-expanded', o); },
 chip(el) { ask(el.textContent); }, newChat() { chat = []; render(true); },
 edit(el) { const id = el.dataset.id; if (id === '__close') ui.edit = null; else ui.edit = { id: id || null, item: id ? {...C[ui.adCol].find(x => x.id === id)} : {} }; render(true); },
 async del(el) { const id = el.dataset.id; if (ui.delArm !== id) { ui.delArm = id; render(true); return; } ui.delArm = null; try { await db.doc(ui.adCol + '/' + id).delete(); } catch(e) {} render(true); }
};
function keepForm() { // re-render the profile/register form keeping typed values
 const f = document.querySelector('form[data-form=register],form[data-form=profile]'); const v = f ? fd(f) : {};
 const dirs = f ? [...f.querySelectorAll('input[name=dir]:checked')].map(x => x.value) : null;
 const saved = {...me}; Object.assign(me, v); if (dirs) me.directions = dirs; render(true); me = saved; }

document.addEventListener('click', e => { const a = e.target.closest('[data-act]'); if (a && ACT[a.dataset.act]) { e.preventDefault(); ACT[a.dataset.act](a, e); } });
document.addEventListener('submit', e => { const f = e.target.closest('form[data-form]'); if (f && FORM[f.dataset.form]) { e.preventDefault(); FORM[f.dataset.form](f); } });
document.addEventListener('keydown', e => { if (e.target.id === 'q' && e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); e.target.form.requestSubmit(); } });
document.addEventListener('input', e => { if (e.target.tagName !== 'SELECT' && calcInput(e.target)) return; if (e.target.id === 'commQ') { ui.q = e.target.value; $('commList').innerHTML = commList(); } });
document.addEventListener('change', async e => {
 const el = e.target;
 if (el.tagName === 'SELECT' && calcInput(el)) return;
 if (el.name === 'dir') el.closest('.pk')?.classList.toggle('sel', el.checked);
 if (el.id === 'photoIn' && el.files[0]) { const img = new Image(), url = URL.createObjectURL(el.files[0]);
  img.onload = () => { const c = document.createElement('canvas'), S = 220, m = Math.min(img.width, img.height); c.width = c.height = S; c.getContext('2d').drawImage(img, (img.width-m)/2, (img.height-m)/2, m, m, 0, 0, S, S); ui.draftPhoto = c.toDataURL('image/jpeg', .82); URL.revokeObjectURL(url); keepForm(); }; img.src = url; }
 if (el.id === 'trIn' && el.files.length) { readTranscript([...el.files]); return; }
 if (el.dataset.chg === 'showMe') { await saveMe({ showInCommunity: el.checked }); syncCard(); }
 if (el.dataset.st) { const m = members.find(x => x._id === el.dataset.st); if (!m || !db) return; const f = el.dataset.field, k = el.dataset.key; let patch;
  if (f === 'status') patch = { status: el.value };
  else if (f === 'startup') patch = { startup: {...m.startup, status: el.value} };
  else patch = { [f]: {...(m[f]||{}), [k]: {...(m[f]?.[k]||{}), status: el.value}} };
  try { await db.doc('members/' + el.dataset.st).update(patch); } catch(x) { el.value = f === 'status' ? (m.status||'new') : el.value; } }
});

/* ---------- AI assistant ---------- */
function sys() {
 const prof = reg() ? `Member: ${fullName(me)}, age ${me.age}, from ${me.country}. About: ${me.aboutMe||'-'}. Skills: ${me.skills||'-'}. Achievements: ${me.achievements||'-'}. Chosen directions: ${(me.directions||[]).map(dirName).join(', ')||'none'}. Goal: ${me.goal||'-'}. Registered events: ${upcoming().filter(e => (me.events||[]).includes(e.id)).map(e => e.title).join(', ')||'none'}.` : 'The visitor has not joined YLA yet; invite them to register via "Join YLA" when relevant.';
 const ev = upcoming().slice(0,8).map(e => `${e.title} (${e.date}${e.place ? ', ' + e.place : ''})`).join('; ') || 'none listed';
 const op = C.opportunities.slice(0,10).map(o => `${o.title} [${o.type}${o.deadline ? ', deadline ' + o.deadline : ''}]`).join('; ') || 'none listed';
 const vo = C.volunteering.slice(0,8).map(v => v.title).join('; ') || 'none listed';
 return `You are the AI assistant of YLA PROJECT (Youth Leadership & Advancement), a youth platform. Help young people with study planning, university and scholarship preparation (IELTS, SAT), startup ideas, leadership, public speaking, debate, CVs and research, and help them navigate the site.
Site sections: My Dashboard, My Profile, Programs (choose directions and send a request), Mentors (request a consultation), Opportunities, Startup & Innovation (submit idea, incubator, find team), Research, Events (online registration), Volunteering (apply, certificates), Community (directory, Speaking Club, Debate Club), YLA News, Partners, Contact Us.
YLA directions: ${D.map(d => d.n + ' — ' + d.d[0]).join('; ')}.
Upcoming events: ${ev}. Opportunities: ${op}. Volunteering: ${vo}.
${prof}
Be warm, practical and concise; plain text with short paragraphs or simple lists, no markdown headings. Always reply in ${['English','Russian','Uzbek (Latin script)'][LI]} unless the user writes in another language. Never invent YLA events or opportunities that are not listed above.`;
}
async function ask(q) {
 q = String(q||'').trim(); if (!q || ui.busy) return;
 /* на статическом сайте работает ключ посетителя, подключённый в этом браузере */
 const own = window.YLA_AI && window.YLA_AI.hasKey();
 if (!sample && own) {
  ui.busy = true; chat.push({role:'user',content:q});
  const hist = chat.slice(-16); chat.push({role:'assistant',content:'…'}); render(true);
  try { chat[chat.length-1].content = await window.YLA_AI.send(hist); }
  catch (e) {
   const m = String(e && e.message || '');
   chat[chat.length-1].content =
     m === 'bad-key' ? ['The key was not accepted. Reconnect it below.','Ключ не принят. Подключите его заново ниже.','Kalit qabul qilinmadi. Uni quyida qayta ulang.'][LI]
   : m === 'rate'    ? ['Too many requests. Wait a minute and try again.','Слишком много запросов. Подождите минуту и повторите.','Juda ko‘p so‘rov. Bir daqiqa kuting.'][LI]
   : ['Could not get an answer: ','Не удалось получить ответ: ','Javob olinmadi: '][LI] + m;
  }
  finally { ui.busy = false; if (route() === 'assistant') render(true); }
  return;
 }
 if (!sample) { chat.push({role:'user',content:q}, {role:'assistant',content:t('aiOff')}); render(true); return; }
 ui.busy = true; chat.push({role:'user',content:q}); const msgs = chat.slice(-16); chat.push({role:'assistant',content:'…'}); render(true);
 const bubble = () => $('log')?.lastElementChild;
 try { const r = await sample([{role:'user',content:sys() + '\n\n(The conversation follows.)'},{role:'assistant',content:'Understood.'}, ...msgs], { cache:false, onText: ({text}) => { chat[chat.length-1].content = text; const b = bubble(); if (b) { b.textContent = text; $('log').scrollTop = 1e9; } } });
  chat[chat.length-1].content = r.text; }
 catch (e) { chat[chat.length-1].content = e?.code === 'not_granted' ? t('aiOff') : (e?.text || t('err')); }
 finally { ui.busy = false; if (route() === 'assistant') render(true); }
}

/* ---------- boot ---------- */
render();
(async () => {
 claude.use('downloads').then(d => { downloads = d; if (d && route() !== 'home') render(true); });
 claude.use('desktop').then(async d => { desk = d; if (d?.app?.dock) { try { const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'); x.fillStyle = '#561C24'; x.beginPath(); x.roundRect ? x.roundRect(0,0,256,256,56) : x.rect(0,0,256,256); x.fill(); const im = new Image(); im.src = 'logo-cream.png'; await new Promise(r => { im.onload = r; im.onerror = r; }); if (im.width) x.drawImage(im, 38, 38, 180, 180); d.app.dock.setIcon(c.toDataURL('image/png')).catch(() => {}); } catch(e) {} } try { deskState = (await d?.install?.state()) || 'unavailable'; } catch(e) { deskState = 'unavailable'; } if (deskState !== 'unavailable') render(true); });
 claude.use('sample').then(s => { sample = s || false; if (route() === 'assistant') render(true); });
 const [d, u] = await Promise.all([claude.use('db'), claude.use('user')]);
 db = d; user = u;
 if (!db) { render(true); return; }
 COLS.forEach(c => db.collection(c).onSnapshot(q => { C[c] = q.docs.map(x => ({...x.data(), id:x.id})); soft(); }, () => {}));
 db.collection('community').onSnapshot(q => { community = q.docs.map(x => ({...x.data(), id:x.id})); if (route() === 'community') { const l = $('commList'); if (l) l.innerHTML = commList(); } else soft(); }, () => {});
 uid = user ? await user.id() : null;
 admin = user ? await user.canEdit().catch(() => false) : false;
 if (uid) db.doc('members/' + uid).onSnapshot(s => { const d = s.exists ? {...s.data()} : {}; meLoaded = s.exists; if (ui.demo) realMe = d; else { me = d; if (d.gpa?.courses?.length && !ui.gpaLoaded) { ui.gpaLoaded = true; ui.gsys = d.gpa.sys || ui.gsys; ui.courses = d.gpa.courses.map(c => ({n:c.n||'',c:c.c||'',g:c.g||''})); } } soft(); }, () => {});
 if (admin) db.collection('members').onSnapshot(q => { members = q.docs.map(x => ({...x.data(), _id:x.id})); soft(); }, () => {});
 render(true);
})();
}
