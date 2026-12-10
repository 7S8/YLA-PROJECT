/* YLA PROJECT — публикация из админ-панели прямо в репозиторий.

   Как это работает: панель кладёт content.json в репозиторий через GitHub
   Contents API, и GitHub Pages пересобирает сайт. Никакого сервера у нас нет,
   поэтому запрос уходит прямо из браузера и ему нужен ваш токен доступа.

   Что важно понимать про токен:
   - по умолчанию он живёт только до закрытия вкладки (sessionStorage);
   - «запомнить» кладёт его в localStorage этого браузера, и тогда его может
     прочитать любой, кто сядет за этот компьютер и откроет инструменты
     разработчика. На общем компьютере так делать не стоит;
   - давайте ему доступ только к одному репозиторию и только Contents: RW;
   - на github.com его можно отозвать в любую секунду.
*/
(function () {
'use strict';

var REPO = '7S8/YLA-PROJECT';
var BRANCH = 'main';
var PATH = 'content.json';
var TK = 'yla-gh-token';
var AUTO = 'yla-gh-auto';

function readToken() {
  try {
    return sessionStorage.getItem(TK) || localStorage.getItem(TK) || '';
  } catch (e) { return ''; }
}
function writeToken(v, remember) {
  if (remember === undefined) remember = true;
  try {
    sessionStorage.removeItem(TK);
    localStorage.removeItem(TK);
    if (!v) return;
    if (remember) localStorage.setItem(TK, v);
    else sessionStorage.setItem(TK, v);
  } catch (e) {}
}
function remembered() {
  try { return !!localStorage.getItem(TK); } catch (e) { return false; }
}
function autoOn() {
  try { return localStorage.getItem(AUTO) === '1'; } catch (e) { return false; }
}
function setAuto(v) {
  try { v ? localStorage.setItem(AUTO, '1') : localStorage.removeItem(AUTO); } catch (e) {}
}

function api(path, opts) {
  opts = opts || {};
  var h = opts.headers || {};
  h['Authorization'] = 'Bearer ' + readToken();
  h['Accept'] = 'application/vnd.github+json';
  h['X-GitHub-Api-Version'] = '2022-11-28';
  opts.headers = h;
  return fetch('https://api.github.com' + path, opts);
}

function toBase64(str) {
  var arr = new TextEncoder().encode(str), bin = '';
  for (var i = 0; i < arr.length; i++) bin += String.fromCharCode(arr[i]);
  return btoa(bin);
}

function check() {
  if (!readToken()) return Promise.resolve({ok: false, why: 'Токен не задан.'});
  return api('/repos/' + REPO).then(function (r) {
    if (r.status === 404) return {ok: false, why: 'Репозиторий не виден этому токену. Проверьте Repository access.'};
    if (r.status === 401) return {ok: false, why: 'Токен недействителен или отозван.'};
    if (!r.ok) return {ok: false, why: 'GitHub ответил ошибкой ' + r.status + '.'};
    /* чтение прошло — проверяем, есть ли право записи, иначе публикация
       упадёт только в момент отправки */
    return r.json().then(function (j) {
      var p = j && j.permissions;
      if (p && p.push === false) {
        return {ok: false, why: 'Токен только на чтение. Нужно Permissions → Repository permissions → Contents: Read and write.'};
      }
      return {ok: true};
    }).catch(function () { return {ok: true}; });
  }).catch(function (e) {
    return {ok: false, why: 'Сеть недоступна: ' + e.message};
  });
}

/* отправить объект в репозиторий; возвращает {ok, why} */
function send(obj) {
  if (!readToken()) return Promise.resolve({ok: false, why: 'Сначала подключите GitHub.'});
  var body = JSON.stringify(obj, null, 1);
  return api('/repos/' + REPO + '/contents/' + PATH + '?ref=' + BRANCH)
    .then(function (r) { return r.status === 404 ? null : r.json(); })
    .then(function (cur) {
      var payload = {
        message: 'Обновление содержимого из админ-панели',
        content: toBase64(body),
        branch: BRANCH
      };
      if (cur && cur.sha) payload.sha = cur.sha;
      return api('/repos/' + REPO + '/contents/' + PATH, {
        method: 'PUT',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(payload)
      });
    })
    .then(function (r) {
      if (r.ok) return {ok: true, size: body.length};
      return r.json().catch(function () { return {}; }).then(function (j) {
        var why = (j && j.message) || ('ошибка ' + r.status);
        if (r.status === 401 || r.status === 403) why = 'У токена нет прав на запись в этот репозиторий.';
        if (r.status === 409 || r.status === 422) why = 'Файл на GitHub изменился. Обновите страницу и попробуйте снова.';
        if (r.status === 413) why = 'Слишком большой файл. Уменьшите количество фотографий.';
        return {ok: false, why: why};
      });
    })
    .catch(function (e) { return {ok: false, why: 'Сеть недоступна: ' + e.message}; });
}

window.YLA_PUBLISH = {
  repo: REPO,
  hasToken: function () { return !!readToken(); },
  remembered: remembered,
  setToken: writeToken,
  clearToken: function () { writeToken(''); },
  check: check,
  send: send,
  autoOn: autoOn,
  setAuto: setAuto
};

})();
