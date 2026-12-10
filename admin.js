/* YLA PROJECT — standalone admin panel.
   Reads and writes the same browser storage the site uses:
     yla-standalone-v1  — events, news, mentors, opportunities, volunteering, partners, members
     yla-content-v1     — page text and photos
   "Опубликовать" exports content.json; commit that file and every visitor
   sees the changes instead of just this browser. */
(function () {
'use strict';

/* ---------------- storage ---------------- */
var SKEY = 'yla-standalone-v1';
var CKEY = 'yla-content-v1';
var store = {}, content = {};
function load() {
  try { store = JSON.parse(localStorage.getItem(SKEY) || '{}') || {}; } catch (e) { store = {}; }
  try { content = JSON.parse(localStorage.getItem(CKEY) || '{}') || {}; } catch (e) { content = {}; }
}
function saveStore() { try { localStorage.setItem(SKEY, JSON.stringify(store)); } catch (e) { full(); } if (window.__snapReady) { snapshotSoon('автоматически'); autoPublishSoon(); } }
function saveContent() { try { localStorage.setItem(CKEY, JSON.stringify(content)); } catch (e) { full(); } if (window.__snapReady) { snapshotSoon('автоматически'); autoPublishSoon(); } }
function full() { alert('Хранилище браузера переполнено. Удалите часть фотографий или загружайте файлы меньшего размера.'); }
load();

function list(col) {
  return Object.keys(store)
    .filter(function (k) { return k.indexOf(col + '/') === 0 && k.split('/').length === 2; })
    .map(function (k) { var o = JSON.parse(JSON.stringify(store[k])); o.id = k.split('/')[1]; return o; });
}
function put(col, id, obj) { var o = JSON.parse(JSON.stringify(obj)); delete o.id; store[col + '/' + id] = o; saveStore(); }
function del(col, id) { delete store[col + '/' + id]; saveStore(); }
function newId() { return 'x' + Math.random().toString(36).slice(2, 9); }

/* ---------------- login ---------------- */
var SALT = 'yla-admin-v1:';
var U_HASH = '2550e2f721e42d8e43918613b32de1ef68b550d2972fb9be4e0551cff261fe82';
var P_HASH = 'd33bdc28409f6237ac7b0153e76565c909779b613121cffd42c43aaa8b93403a';
function sha(str) {
  if (!(window.crypto && crypto.subtle)) return Promise.resolve(null);
  return crypto.subtle.digest('SHA-256', new TextEncoder().encode(str)).then(function (b) {
    return Array.prototype.map.call(new Uint8Array(b), function (x) { return x.toString(16).padStart(2, '0'); }).join('');
  });
}
var loginEl = document.getElementById('login');
var appEl = document.getElementById('app');
function unlocked() { try { return sessionStorage.getItem('yla-admin-ok') === '1'; } catch (e) { return false; } }
function openApp() { loginEl.style.display = 'none'; appEl.classList.add('on'); go(localStorage.getItem('yla-admin-view') || 'site'); }

loginEl.querySelector('form').addEventListener('submit', function (ev) {
  ev.preventDefault();
  var f = ev.target, err = loginEl.querySelector('.err');
  Promise.all([sha(SALT + f.u.value.trim().toLowerCase()), sha(SALT + f.p.value)]).then(function (h) {
    if (h[0] === null) { err.textContent = 'Нужен https, иначе проверка пароля не работает.'; err.hidden = false; return; }
    if (h[0] === U_HASH && h[1] === P_HASH) {
      try { sessionStorage.setItem('yla-admin-ok', '1'); } catch (e) {}
      openApp();
    } else {
      err.textContent = 'Неверное имя пользователя или пароль.'; err.hidden = false;
      f.p.value = ''; f.p.focus();
    }
  });
});
document.getElementById('out').addEventListener('click', function () {
  try { sessionStorage.removeItem('yla-admin-ok'); } catch (e) {}
  location.reload();
});

/* theme */
var themeBtn = document.getElementById('theme');
function paintTheme() {
  var d = document.documentElement.getAttribute('data-theme') !== 'light';
  themeBtn.textContent = d ? 'Светлая тема' : 'Тёмная тема';
}
try { var th = localStorage.getItem('yla-theme'); if (th) document.documentElement.setAttribute('data-theme', th); } catch (e) {}
paintTheme();
themeBtn.addEventListener('click', function () {
  var next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', next);
  try { localStorage.setItem('yla-theme', next); } catch (e) {}
  paintTheme();
});

/* ---------------- schema ---------------- */
var DIRS = [['mentor','Менторство'],['lead','Лидерство'],['start','Стартапы'],['intl','Международное'],
            ['edu','Образование'],['net','Сообщество'],['res','Исследования'],['emp','Развитие']];
var OTYPES = [['competition','Конкурс'],['scholarship','Стипендия'],['internship','Стажировка'],['program','Программа']];
var SCH = {
  events:        [['title','Название','text'],['date','Дата','date'],['time','Время','time'],['place','Место','text'],['dir','Направление','dir'],['desc','Описание','area'],['results','Итоги','area']],
  news:          [['title','Заголовок','text'],['date','Дата','date'],['cat','Рубрика','text'],['body','Текст','area']],
  mentors:       [['name','Имя','text'],['field','Сфера','text'],['dir','Направление','dir'],['langs','Языки','text'],['bio','О менторе','area']],
  opportunities: [['title','Название','text'],['type','Тип','otype'],['deadline','Дедлайн','date'],['dir','Направление','dir'],['link','Ссылка','url'],['desc','Описание','area']],
  volunteering:  [['title','Название','text'],['deadline','Дедлайн','date'],['tasks','Задачи','area'],['req','Требования','area']],
  partners:      [['name','Название','text'],['type','Тип','text'],['link','Ссылка','url'],['desc','Описание','area']]
};
var TITLES = {
  site:'Тексты страницы', photos:'Фотографии', events:'Мероприятия', news:'Новости',
  mentors:'Менторы', opportunities:'Возможности', volunteering:'Волонтёрство',
  partners:'Партнёры', members:'Участники', publish:'Опубликовать', backups:'Резервные копии'
};
var SUBS = {
  site:'Заголовки и подписи на главной странице. Каждый язык редактируется отдельно.',
  photos:'Фото в шапке и галерея «Наша работа». Снимки уменьшаются до 1600px.',
  members:'Люди, зарегистрировавшиеся в этом браузере. Только просмотр.',
  publish:'Нажмите одну кнопку — и сайт обновится у всех.',
  backups:'Копии состояния сайта. Создаются автоматически и хранятся в этом браузере.'
};

/* ---------------- content helpers ---------------- */
function cText() { content.text = content.text || {}; return content.text; }
function cPhotos() { content.photos = content.photos || {}; return content.photos; }
function tGet(key, lang) { var t = cText()[key]; return (t && t[lang]) || ''; }
function tSet(key, lang, val) {
  var t = cText();
  if (!t[key]) t[key] = {};
  if (val) t[key][lang] = val; else delete t[key][lang];
  if (!Object.keys(t[key]).length) delete t[key];
  saveContent();
}

function shrink(file, maxW, cb) {
  var fr = new FileReader();
  fr.onload = function () {
    var im = new Image();
    im.onload = function () {
      var w = im.width, h = im.height;
      if (w > maxW) { h = Math.round(h * maxW / w); w = maxW; }
      var cv = document.createElement('canvas');
      cv.width = w; cv.height = h;
      cv.getContext('2d').drawImage(im, 0, 0, w, h);
      cb(cv.toDataURL('image/jpeg', 0.82));
    };
    im.onerror = function () { cb(null); };
    im.src = fr.result;
  };
  fr.onerror = function () { cb(null); };
  fr.readAsDataURL(file);
}

/* ---------------- views ---------------- */
var view = document.getElementById('view');
var cur = 'site';
var editing = null;

function el(tag, cls, text) {
  var e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text != null) e.textContent = text;
  return e;
}
function header(key, right) {
  var ph = el('div', 'ph');
  var l = el('div');
  l.appendChild(el('h1', null, TITLES[key]));
  if (SUBS[key]) l.appendChild(el('p', null, SUBS[key]));
  ph.appendChild(l);
  if (right) ph.appendChild(right);
  return ph;
}
function flash(node, text) {
  var m = node.querySelector('.msg') || node.appendChild(el('span', 'msg'));
  m.textContent = text || 'Сохранено';
  setTimeout(function () { m.textContent = ''; }, 1500);
}

/* --- page text --- */
var FIELDS = [
  ['hero.kick','Надпись над заголовком'],
  ['hero.a','Заголовок — первая часть'],
  ['hero.b','Заголовок — цветная часть'],
  ['hero.lede','Фраза под заголовком'],
  ['programs.kick','Надпись «Наши программы»'],
  ['programs.title','Заголовок программ'],
  ['programs.text','Абзац о программах'],
  ['steps.title','Заголовок «Три шага»'],
  ['tools.title','Заголовок «Инструменты»'],
  ['cta.title','Заголовок внизу страницы'],
  ['cta.text','Фраза внизу страницы']
];
var DIRIDS = ['mentor','lead','start','intl','edu','net','res','emp'];
var editLang = 'ru';

function viewSite() {
  view.innerHTML = '';
  var sel = el('label', 'f');
  sel.appendChild(el('span', null, 'Язык редактирования'));
  var s = el('select');
  [['en','English'],['ru','Русский'],['uz','O‘zbekcha']].forEach(function (o) {
    var op = el('option', null, o[1]); op.value = o[0]; s.appendChild(op);
  });
  s.value = editLang;
  s.addEventListener('change', function () { editLang = s.value; viewSite(); });
  sel.appendChild(s);
  sel.style.maxWidth = '240px';
  view.appendChild(header('site', sel));

  function block(title, items) {
    var c = el('div', 'card');
    c.appendChild(el('h3', null, title));
    var g = el('div', 'grid2');
    g.style.marginTop = '16px';
    items.forEach(function (f) {
      var lab = el('label', 'f');
      lab.appendChild(el('span', null, f[1]));
      var i = el('input'); i.type = 'text';
      i.value = tGet(f[0], editLang);
      i.placeholder = 'оставьте пустым — останется как есть';
      i.addEventListener('input', function () { tSet(f[0], editLang, i.value.trim()); flash(c); });
      lab.appendChild(i);
      g.appendChild(lab);
    });
    c.appendChild(g);
    c.appendChild(el('span', 'msg'));
    view.appendChild(c);
  }
  block('Главная страница', FIELDS);
  var dirItems = [];
  DIRIDS.forEach(function (id, n) {
    dirItems.push(['dir.' + id + '.name', (n + 1) + '. Название']);
    dirItems.push(['dir.' + id + '.tag', (n + 1) + '. Подпись']);
  });
  block('Восемь направлений', dirItems);
}

/* --- photos --- */
function viewPhotos() {
  view.innerHTML = '';
  view.appendChild(header('photos'));
  var c = el('div', 'card');
  c.appendChild(el('p', 'hint', 'Фото хранятся в этом браузере. Чтобы их увидели все, нажмите «Опубликовать» и добавьте файл в проект. В галерее держите примерно до 10 снимков.'));

  var p = cPhotos();

  var row1 = el('div', 'picRow');
  row1.appendChild(el('b', null, 'Фото в шапке'));
  var t1 = el('div', 'thumb big');
  if (p.hero) t1.style.backgroundImage = 'url("' + p.hero + '")';
  row1.appendChild(t1);
  var add1 = el('label', 'btn ghost sm', 'Выбрать файл');
  var in1 = el('input'); in1.type = 'file'; in1.accept = 'image/*'; in1.hidden = true;
  in1.addEventListener('change', function (e) {
    var f = e.target.files[0]; if (!f) return;
    shrink(f, 1600, function (url) { if (!url) return; p.hero = url; saveContent(); viewPhotos(); });
  });
  add1.appendChild(in1); row1.appendChild(add1);
  if (p.hero) {
    var rm1 = el('button', 'btn ghost sm', 'Удалить');
    rm1.type = 'button';
    rm1.addEventListener('click', function () { delete p.hero; saveContent(); viewPhotos(); });
    row1.appendChild(rm1);
  }
  c.appendChild(row1);

  var row2 = el('div', 'picRow');
  row2.appendChild(el('b', null, 'Галерея «Наша работа»'));
  var strip = el('div', 'strip');
  var work = p.work || [];
  work.forEach(function (src, n) {
    var t = el('div', 'thumb');
    t.style.backgroundImage = 'url("' + src + '")';
    var x = el('button', 'x', '×'); x.type = 'button';
    x.addEventListener('click', function () { work.splice(n, 1); p.work = work.length ? work : undefined; if (!work.length) delete p.work; saveContent(); viewPhotos(); });
    t.appendChild(x); strip.appendChild(t);
  });
  row2.appendChild(strip);
  var add2 = el('label', 'btn ghost sm', 'Добавить фото');
  var in2 = el('input'); in2.type = 'file'; in2.accept = 'image/*'; in2.multiple = true; in2.hidden = true;
  in2.addEventListener('change', function (e) {
    var files = Array.prototype.slice.call(e.target.files), left = files.length;
    if (!left) return;
    files.forEach(function (f) {
      shrink(f, 1600, function (url) {
        if (url) work.push(url);
        if (--left === 0) { p.work = work; saveContent(); viewPhotos(); }
      });
    });
  });
  add2.appendChild(in2); row2.appendChild(add2);
  c.appendChild(row2);
  view.appendChild(c);
}

/* --- collections --- */
function fieldInput(f, val) {
  var lab = el('label', 'f');
  lab.appendChild(el('span', null, f[1]));
  var i;
  if (f[2] === 'area') { i = el('textarea'); }
  else if (f[2] === 'dir') {
    i = el('select');
    var none = el('option', null, '—'); none.value = ''; i.appendChild(none);
    DIRS.forEach(function (d) { var o = el('option', null, d[1]); o.value = d[0]; i.appendChild(o); });
  } else if (f[2] === 'otype') {
    i = el('select');
    OTYPES.forEach(function (d) { var o = el('option', null, d[1]); o.value = d[0]; i.appendChild(o); });
  } else { i = el('input'); i.type = f[2] === 'url' ? 'url' : f[2] === 'date' ? 'date' : f[2] === 'time' ? 'text' : 'text'; }
  i.name = f[0];
  i.value = val == null ? '' : val;
  lab.appendChild(i);
  return lab;
}

function viewCol(col) {
  view.innerHTML = '';
  var addBtn = el('button', 'btn', '+ Добавить');
  addBtn.type = 'button';
  addBtn.addEventListener('click', function () { editing = {__new: true}; viewCol(col); });
  view.appendChild(header(col, editing ? null : addBtn));

  if (editing) {
    var c = el('div', 'card');
    c.appendChild(el('h3', null, editing.__new ? 'Новая запись' : 'Редактирование'));
    var form = el('form');
    var g = el('div', 'grid2'); g.style.margin = '16px 0';
    SCH[col].forEach(function (f) {
      var wrap = fieldInput(f, editing[f[0]]);
      if (f[2] === 'area') wrap.style.gridColumn = '1 / -1';
      g.appendChild(wrap);
    });
    form.appendChild(g);
    var bar = el('div', 'bar');
    var save = el('button', 'btn', 'Сохранить'); save.type = 'submit';
    var cancel = el('button', 'btn ghost', 'Отмена'); cancel.type = 'button';
    cancel.addEventListener('click', function () { editing = null; viewCol(col); });
    bar.appendChild(save); bar.appendChild(cancel);
    form.appendChild(bar);
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var obj = {};
      SCH[col].forEach(function (f) { obj[f[0]] = (form.elements[f[0]].value || '').trim(); });
      var first = SCH[col][0][0];
      if (!obj[first]) { alert('Заполните поле «' + SCH[col][0][1] + '».'); return; }
      put(col, editing.__new ? newId() : editing.id, obj);
      editing = null; viewCol(col);
    });
    c.appendChild(form);
    view.appendChild(c);
    return;
  }

  var items = list(col);
  var c2 = el('div', 'card');
  if (!items.length) { c2.appendChild(el('div', 'empty', 'Пока ничего нет. Нажмите «Добавить».')); }
  items.forEach(function (it) {
    var r = el('div', 'rec');
    var m = el('div', 'meta');
    var b = el('b', null, it.title || it.name || '(без названия)');
    if (it.sample) { var s = el('span', 'tagS', 'пример'); b.appendChild(s); }
    m.appendChild(b);
    var sub = [it.date || it.deadline, it.time, it.place, it.cat, it.field, it.type].filter(Boolean).join(' · ');
    if (sub) m.appendChild(el('span', null, sub));
    r.appendChild(m);
    var acts = el('div', 'acts');
    var ed = el('button', 'btn ghost sm', 'Изменить'); ed.type = 'button';
    ed.addEventListener('click', function () { editing = it; viewCol(col); });
    var rm = el('button', 'btn danger sm', 'Удалить'); rm.type = 'button';
    rm.addEventListener('click', function () {
      if (!confirm('Удалить «' + (it.title || it.name) + '»? Это нельзя отменить.')) return;
      del(col, it.id); viewCol(col);
    });
    acts.appendChild(ed); acts.appendChild(rm);
    r.appendChild(acts);
    c2.appendChild(r);
  });
  view.appendChild(c2);
}

/* --- members --- */
function viewMembers() {
  view.innerHTML = '';
  view.appendChild(header('members'));
  var items = list('members').filter(function (m) { return m.registeredAt; });
  var c = el('div', 'card');
  if (!items.length) c.appendChild(el('div', 'empty', 'В этом браузере ещё никто не зарегистрировался.'));
  items.forEach(function (m) {
    var r = el('div', 'rec');
    var meta = el('div', 'meta');
    meta.appendChild(el('b', null, [m.firstName, m.lastName].filter(Boolean).join(' ') || '(без имени)'));
    var sub = [m.email, m.phone, m.telegram ? '@' + m.telegram : '', m.country].filter(Boolean).join(' · ');
    meta.appendChild(el('span', null, sub));
    r.appendChild(meta);
    c.appendChild(r);
  });
  view.appendChild(c);
}

/* --- publish --- */
function viewPublish() {
  view.innerHTML = '';
  view.appendChild(header('publish'));
  var P = window.YLA_PUBLISH;

  /* --- одна кнопка на живой сайт --- */
  var box = el('div', 'pub');
  box.appendChild(el('h3', null, 'Опубликовать на сайт'));
  box.appendChild(el('p', null, 'Отправляет тексты, фотографии и все записи в проект на GitHub. Через минуту их видят все посетители. Скачивать и переносить файл не нужно.'));
  var goBtn = el('button', 'btn', 'Опубликовать сейчас'); goBtn.type = 'button';
  var st = el('span', 'msg'); st.style.display = 'block'; st.style.marginTop = '12px';
  goBtn.addEventListener('click', function () { doPublish(st, goBtn); });
  box.appendChild(goBtn);
  box.appendChild(st);
  if (!P || !P.hasToken()) {
    var warn = el('p', null, 'Сначала подключите GitHub в блоке ниже.');
    warn.style.margin = '10px 0 0'; warn.style.color = '#E8D8C4'; warn.style.fontSize = '14px';
    box.appendChild(warn);
  }
  view.appendChild(box);

  /* --- автосохранение --- */
  if (P && P.hasToken()) {
    var ca = el('div', 'card');
    ca.appendChild(el('h3', null, 'Публиковать автоматически'));
    ca.appendChild(el('p', 'hint', 'После каждого изменения панель подождёт полминуты и сама отправит всё на сайт. Удобно, но публикуется и то, что вы ещё не доделали.'));
    var lab = el('label');
    lab.style.display = 'flex'; lab.style.gap = '10px'; lab.style.alignItems = 'center';
    lab.style.fontWeight = '700'; lab.style.cursor = 'pointer';
    var cb = el('input'); cb.type = 'checkbox'; cb.checked = P.autoOn();
    cb.style.width = '20px'; cb.style.height = '20px'; cb.style.minHeight = '0';
    cb.addEventListener('change', function () { P.setAuto(cb.checked); go('publish'); });
    lab.appendChild(cb);
    lab.appendChild(el('span', null, 'Включить автопубликацию'));
    ca.appendChild(lab);
    var autoSt = el('span', 'msg'); autoSt.id = 'autoStatus';
    ca.appendChild(autoSt);
    view.appendChild(ca);
  }

  /* --- подключение --- */
  var cg = el('div', 'card');
  cg.appendChild(el('h3', null, 'Подключение к GitHub'));
  var has = P && P.hasToken();
  cg.appendChild(el('p', 'hint', has
    ? (P.remembered()
        ? 'Подключено. Токен сохранён, вводить заново не нужно.'
        : 'Подключено до закрытия браузера.')
    : 'Нужен токен доступа, иначе кнопка выше работать не будет. Делается один раз.'));

  if (!has) {
    var ol = el('ol');
    ol.style.color = 'var(--mute)'; ol.style.fontSize = '14px'; ol.style.lineHeight = '1.7';
    ['На github.com откройте Settings → Developer settings → Personal access tokens → Fine-grained tokens.',
     'Generate new token. В Repository access выберите Only select repositories и укажите YLA-PROJECT.',
     'В Permissions → Repository permissions поставьте Contents: Read and write. Больше ничего не включайте.',
     'Срок действия поставьте короткий, например 90 дней. Скопируйте токен и вставьте ниже.'
    ].forEach(function (t) { ol.appendChild(el('li', null, t)); });
    cg.appendChild(ol);
  }

  var labT = el('label', 'f');
  labT.style.maxWidth = '520px';
  labT.appendChild(el('span', null, has ? 'Заменить токен' : 'Токен доступа'));
  var ti = el('input'); ti.type = 'password'; ti.placeholder = 'github_pat_…';
  ti.autocomplete = 'off';
  labT.appendChild(ti);
  cg.appendChild(labT);

  var remLab = el('label');
  remLab.style.display = 'flex'; remLab.style.gap = '10px'; remLab.style.alignItems = 'center';
  remLab.style.margin = '12px 0'; remLab.style.fontSize = '14px'; remLab.style.cursor = 'pointer';
  var rem = el('input'); rem.type = 'checkbox'; rem.checked = true;
  rem.style.width = '19px'; rem.style.height = '19px'; rem.style.minHeight = '0';
  remLab.appendChild(rem);
  remLab.appendChild(el('span', null, 'Запомнить на этом компьютере'));
  cg.appendChild(remLab);

  var bar2 = el('div', 'bar');
  var saveT = el('button', 'btn sm', 'Подключить'); saveT.type = 'button';
  var st2 = el('span', 'msg');
  saveT.addEventListener('click', function () {
    var v = ti.value.trim();
    if (!v) { st2.style.color = 'var(--bad)'; st2.textContent = 'Вставьте токен.'; return; }
    P.setToken(v, rem.checked);
    ti.value = '';
    st2.style.color = 'var(--mute)'; st2.textContent = 'Проверяю…';
    P.check().then(function (r) {
      if (r.ok) {
        st2.style.color = 'var(--ok)';
        st2.textContent = 'Готово. Кнопка «Опубликовать сейчас» теперь работает.';
        setTimeout(function () { go('publish'); }, 1100);
      } else {
        P.clearToken();
        st2.style.color = 'var(--bad)';
        st2.textContent = r.why;
      }
    });
  });
  bar2.appendChild(saveT);
  if (has) {
    var rmT = el('button', 'btn danger sm', 'Отключить'); rmT.type = 'button';
    rmT.addEventListener('click', function () {
      if (!confirm('Удалить токен из этого браузера?')) return;
      P.clearToken(); P.setAuto(false); go('publish');
    });
    bar2.appendChild(rmT);
  }
  bar2.appendChild(st2);
  cg.appendChild(bar2);
  view.appendChild(cg);

  /* --- вручную --- */
  var c = el('div', 'card');
  c.appendChild(el('h3', null, 'Вручную, без GitHub'));
  c.appendChild(el('p', 'hint', 'Скачайте файл, положите рядом с index.html и сделайте git push.'));
  var dl = el('button', 'btn ghost sm', 'Скачать content.json'); dl.type = 'button';
  dl.addEventListener('click', function () {
    snapshotNow('перед выгрузкой');
    var a2 = el('a');
    a2.href = URL.createObjectURL(new Blob([JSON.stringify(exportObj(), null, 1)], {type: 'application/json'}));
    a2.download = 'content.json';
    document.body.appendChild(a2); a2.click(); a2.remove();
    setTimeout(function () { URL.revokeObjectURL(a2.href); }, 4000);
  });
  c.appendChild(dl);
  var imp = el('label', 'btn ghost sm', 'Загрузить content.json');
  imp.style.marginLeft = '10px';
  var fi = el('input'); fi.type = 'file'; fi.accept = 'application/json'; fi.hidden = true;
  fi.addEventListener('change', function (e) {
    var f = e.target.files[0]; if (!f) return;
    var fr = new FileReader();
    fr.onload = function () {
      try {
        snapshotNow('перед загрузкой файла');
        restoreSnap(JSON.parse(fr.result));
        alert('Файл загружен.');
        go('publish');
      } catch (err) { alert('Это не похоже на content.json'); }
    };
    fr.readAsText(f);
  });
  imp.appendChild(fi);
  c.appendChild(imp);
  view.appendChild(c);
}

/* общий путь публикации, используется кнопкой и автосохранением */
function doPublish(statusEl, btn) {
  var P = window.YLA_PUBLISH;
  if (!P) return;
  snapshotNow('перед публикацией');
  if (btn) btn.disabled = true;
  if (statusEl) { statusEl.style.color = 'var(--mute)'; statusEl.textContent = 'Публикую…'; }
  return P.send(exportObj()).then(function (r) {
    if (btn) btn.disabled = false;
    if (!statusEl) return r;
    if (r.ok) {
      statusEl.style.color = 'var(--ok)';
      statusEl.textContent = 'Опубликовано (' + bytes(r.size) + '). Сайт обновится у всех примерно через минуту.';
    } else {
      statusEl.style.color = 'var(--bad)';
      statusEl.textContent = 'Не удалось: ' + r.why;
    }
    return r;
  });
}

/* автопубликация: ждём, пока перестанут править, потом отправляем */
var autoTimer = null;
function autoPublishSoon() {
  var P = window.YLA_PUBLISH;
  if (!P || !P.hasToken() || !P.autoOn()) return;
  clearTimeout(autoTimer);
  autoTimer = setTimeout(function () {
    var el2 = document.getElementById('autoStatus');
    doPublish(el2 || null, null);
  }, 30000);
}

/* ================= BACKUPS ================= */
var BKEY = 'yla-backups-v1';
var BMAX = 12;
function backups() {
  try { return JSON.parse(localStorage.getItem(BKEY) || '[]') || []; } catch (e) { return []; }
}
function snapshotNow(label) {
  var snap = {at: Date.now(), label: label || '', body: exportObj()};
  var all = backups();
  var last = all[0];
  if (last && JSON.stringify(last.body) === JSON.stringify(snap.body)) return;
  all.unshift(snap);
  while (all.length > BMAX) all.pop();
  try { localStorage.setItem(BKEY, JSON.stringify(all)); }
  catch (e) {
    while (all.length > 3) all.pop();
    try { localStorage.setItem(BKEY, JSON.stringify(all)); } catch (e2) {}
  }
}
var snapTimer = null;
function snapshotSoon(label) {
  clearTimeout(snapTimer);
  snapTimer = setTimeout(function () { snapshotNow(label); }, 2500);
}
function restoreSnap(body) {
  content.text = body.text || {};
  content.photos = body.photos || {};
  saveContent();
  if (body.data) {
    Object.keys(SCH).forEach(function (col) {
      list(col).forEach(function (it) { del(col, it.id); });
      (body.data[col] || []).forEach(function (it) { put(col, it.id || newId(), it); });
    });
  }
}
function exportObj() {
  var out = {text: content.text || {}, photos: content.photos || {}, data: {}};
  Object.keys(SCH).forEach(function (col) { out.data[col] = list(col); });
  return out;
}
function bytes(n) {
  if (n < 1024) return n + ' Б';
  if (n < 1024 * 1024) return (n / 1024).toFixed(0) + ' КБ';
  return (n / 1048576).toFixed(1) + ' МБ';
}
function whenStr(ts) {
  var d = new Date(ts);
  return d.toLocaleString('ru-RU', {day:'2-digit', month:'2-digit', hour:'2-digit', minute:'2-digit'});
}

function viewBackups() {
  view.innerHTML = '';
  view.appendChild(header('backups'));

  var bar = el('div', 'card');
  bar.appendChild(el('h3', null, 'Сделать копию сейчас'));
  bar.appendChild(el('p', 'hint', 'Копии создаются сами при каждом изменении и перед публикацией. Хранятся последние ' + BMAX + ' в этом браузере.'));
  var b1 = el('button', 'btn sm', 'Сохранить копию'); b1.type = 'button';
  b1.addEventListener('click', function () { snapshotNow('вручную'); viewBackups(); });
  var b2 = el('button', 'btn ghost sm', 'Скачать копию файлом'); b2.type = 'button';
  b2.style.marginLeft = '10px';
  b2.addEventListener('click', function () {
    var body = JSON.stringify(exportObj(), null, 1);
    var a = el('a');
    a.href = URL.createObjectURL(new Blob([body], {type:'application/json'}));
    a.download = 'yla-backup-' + new Date().toISOString().slice(0, 10) + '.json';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
  });
  bar.appendChild(b1); bar.appendChild(b2);
  view.appendChild(bar);

  var all = backups();
  var c = el('div', 'card');
  if (!all.length) c.appendChild(el('div', 'empty', 'Копий пока нет.'));
  all.forEach(function (s, n) {
    var r = el('div', 'rec');
    var m = el('div', 'meta');
    var size = JSON.stringify(s.body).length;
    m.appendChild(el('b', null, whenStr(s.at) + (s.label ? ' — ' + s.label : '')));
    var counts = Object.keys(s.body.data || {}).map(function (k) { return k + ': ' + (s.body.data[k] || []).length; }).join(' · ');
    m.appendChild(el('span', null, bytes(size) + (counts ? ' · ' + counts : '')));
    r.appendChild(m);
    var acts = el('div', 'acts');
    var rb = el('button', 'btn ghost sm', 'Восстановить'); rb.type = 'button';
    rb.addEventListener('click', function () {
      if (!confirm('Вернуть состояние на ' + whenStr(s.at) + '? Текущие правки будут заменены.')) return;
      snapshotNow('перед восстановлением');
      restoreSnap(s.body);
      alert('Восстановлено.');
      go('site');
    });
    var db2 = el('button', 'btn ghost sm', 'Скачать'); db2.type = 'button';
    db2.addEventListener('click', function () {
      var a = el('a');
      a.href = URL.createObjectURL(new Blob([JSON.stringify(s.body, null, 1)], {type:'application/json'}));
      a.download = 'yla-backup-' + n + '.json';
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
    });
    acts.appendChild(rb); acts.appendChild(db2);
    r.appendChild(acts);
    c.appendChild(r);
  });
  view.appendChild(c);
}

/* ---------------- routing ---------------- */
function counts() {
  document.querySelectorAll('aside button.nav').forEach(function (b) {
    var v = b.dataset.v, i = b.querySelector('i');
    if (!i) return;
    if (v === 'members') i.textContent = String(list('members').filter(function (m) { return m.registeredAt; }).length);
    else if (v === 'backups') i.textContent = String(backups().length);
    else if (SCH[v]) i.textContent = String(list(v).length);
    else i.textContent = '';
  });
}
function go(v) {
  cur = v;
  try { localStorage.setItem('yla-admin-view', v); } catch (e) {}
  editing = null;
  document.querySelectorAll('aside button.nav').forEach(function (b) { b.classList.toggle('on', b.dataset.v === v); });
  if (v === 'site') viewSite();
  else if (v === 'photos') viewPhotos();
  else if (v === 'members') viewMembers();
  else if (v === 'publish') viewPublish();
  else if (v === 'backups') viewBackups();
  else if (SCH[v]) viewCol(v);
  else viewSite();
  counts();
  window.scrollTo(0, 0);
}
document.querySelectorAll('aside button.nav').forEach(function (b) {
  b.addEventListener('click', function () { go(b.dataset.v); });
});

window.__snapReady = false;
setTimeout(function () { window.__snapReady = true; }, 1500);

if (unlocked()) openApp();
else setTimeout(function () { var i = loginEl.querySelector('input'); if (i) i.focus(); }, 80);

})();
