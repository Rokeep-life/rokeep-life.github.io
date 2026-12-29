// 每個 app 共用：Ro logo、意見連結、使用統計。用法：<body data-app="eat"> 再載入這個檔案
{
const RO = {
  stats: 'https://script.google.com/macros/s/AKfycbyEa0YonGc1TfJbP2sQgilfHQJJQ-rcrm1KXcoze4At23iP3BnUNydZ5jj3sPbUJWSYjg/exec',
  threads: 'https://www.threads.com/@rokeep.life'
};
const app = document.body.dataset.app;
const logo = '<svg viewBox="0 0 200 200" width="46" height="46" role="img" aria-label="Ro"><path d="M22 30C60 14 142 12 176 27c14 34 13 106 2 145-38 16-118 17-157 3C8 138 9 66 22 30Z" fill="#ff5a36"/><g fill="none" stroke="#fff" stroke-width="17" stroke-linecap="round" stroke-linejoin="round"><path d="M52 145C54 118 53 86 51 57c26-9 51-3 50 19-1 20-24 27-47 27 17 11 33 26 46 42"/><path d="M143 95c-19 0-27 14-26 29 1 14 11 23 26 22 15 0 25-10 25-25 0-16-9-27-25-26Z"/></g><g fill="#fff"><circle cx="136" cy="117" r="4.5"/><circle cx="150" cy="117" r="4.5"/></g><path d="M135 127c4 5 11 5 15 0" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/></svg>';
const foot = document.createElement('footer');
foot.className = 'ro';
foot.innerHTML = `${logo}<p>Ro 隨手做的。覺得哪裡怪，<a href="${RO.threads}" target="_blank" rel="noopener">到 Threads 跟我說</a>${RO.stats ? '<br><small>只記打開次數和使用時間，不記你選了什麼</small>' : ''}</p>`;
document.body.append(foot);

const rnd = () => Math.random().toString(36).slice(2, 12).padEnd(10, '0');
const sid = rnd();
let vid = sid;
try { vid = localStorage.getItem('ro-v') || sid; localStorage.setItem('ro-v', vid); } catch {}
const send = (event, sec = 0) => {
  if (!RO.stats) return;
  navigator.sendBeacon(RO.stats, new Blob([JSON.stringify({ app, event, sid, vid, sec })], { type: 'text/plain' }));
};
// 只算畫面真的開著的時間
let from = document.hidden ? 0 : Date.now();
const flush = () => { if (from) { const s = Math.round((Date.now() - from) / 1000); from = 0; if (s > 0) send('time', s); } };
document.addEventListener('visibilitychange', () => { if (document.hidden) flush(); else from = Date.now(); });
addEventListener('pagehide', flush);
send('open');
window.Ro = { done: () => send('done') };
}
