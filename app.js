/* Điều hướng bằng hash (#/reading) vì GitHub Pages không hỗ trợ rewrite đường dẫn */
const app = document.getElementById('app');
const vn = s => `<span class="vn">${s}</span>`;
const shields = n => Array.from({length: 5}, (_, i) => `<span class="${i < n ? '' : 'off'}" aria-hidden="true">🛡️</span>`).join('');

function home() {
  const d = Store.load();
  const cards = Object.entries(SKILLS).map(([k, s]) => {
    const got = Math.min(5, Object.keys(d.done).filter(id => id.startsWith(k)).length);
    return `<a class="card" style="--c:${s.color}" href="#/${k}"><div class="big" aria-hidden="true">${s.icon}</div>
      <h2>${s.name}</h2>${vn(s.vn)}<div class="shields" role="img" aria-label="${got} of 5 shields">${shields(got)}</div></a>`;
  }).join('');
  return `<section class="hero"><span class="cloud" style="left:48%;top:8%" aria-hidden="true">☁️</span>
    <div><h1>Learning English with Ms. Trang</h1>
    <p>Practise listening, speaking, reading and writing for Cambridge A2 Flyers.</p>
    ${vn('Luyện đủ 4 kỹ năng để thi Cambridge A2 Flyers.')}
    <div class="stats"><span class="chip">⭐ ${d.stars} stars</span><span class="chip">🔥 ${d.streak}-day streak</span></div>
    <p style="margin-top:1rem"><a class="btn go" href="#/start">Start learning</a></p></div>${MASCOT}</section>
    <h2 style="margin-top:1.5rem">Choose a skill</h2><div class="grid" style="margin-top:.5rem">${cards}</div>
    <div class="note"><strong>Test</strong> – mock tests are coming soon. ${vn('Đề thi thử sẽ có ở giai đoạn 6.')}</div>`;
}

function skill(k) {
  const s = SKILLS[k];
  const rows = s.parts.map(([p, t, v]) => `<div class="part" style="--c:${s.color}">
    <div><h3>${p}: ${t}</h3>${vn(v)}</div><button class="btn" disabled>Soon</button></div>`).join('');
  return `<a class="back" href="#/overview">← Overview</a>
    <h1 class="skill-head" style="--c:${s.color}">${s.icon} ${s.name}</h1>${vn(s.vn)}${rows}
    <div class="note">Practice for this skill arrives in stage ${s.stage}. ${vn('Bài luyện cho kỹ năng này sẽ có ở giai đoạn ' + s.stage + '.')}</div>`;
}

function start() {
  const order = ['reading', 'writing', 'listening', 'speaking'];
  return `<a class="back" href="#/overview">← Overview</a><h1>Start learning</h1>${vn('Bắt đầu học – đi theo thứ tự này nhé!')}
  <ol class="path">` + order.map(k => { const s = SKILLS[k];
    return `<li><a href="#/${k}" style="--c:${s.color}"><span class="ico" aria-hidden="true">${s.icon}</span><span><strong>${s.name}</strong>${vn(s.vn)}</span></a></li>`; }).join('') + `</ol>`;
}
function vocab() {
  return `<a class="back" href="#/overview">← Overview</a><h1>Vocabulary</h1>${vn('Từ vựng theo chủ đề Flyers')}
  <div class="grid">` + VOCAB_TOPICS.map(([i, t, v], n) => `<div class="card" style="--c:${['#2F6FED','#E8780C','#1E7A40','#7B3FC8','#D6336C'][n % 5]};min-height:8rem">
    <div class="big" aria-hidden="true">${i}</div><h2>${t}</h2>${vn(v)}</div>`).join('') + `</div>
  <div class="note">Flashcards and word games arrive in stage 5. ${vn('Flashcard và trò chơi từ vựng sẽ có ở giai đoạn 5.')}</div>`;
}
function test() {
  return `<a class="back" href="#/overview">← Overview</a><h1>Test</h1>${vn('Đề thi thử')}
  <div class="note">Full mock tests with a timer and shields arrive in stage 6. ${vn('Đề thi thử có đồng hồ và khiên sẽ có ở giai đoạn 6.')}</div>`;
}
function extra() {
  return `<a class="back" href="#/overview">← Overview</a><h1>Extra practice</h1>${vn('Bài tập bổ trợ')}` +
    EXTRA.map(([t, v]) => `<div class="part" style="--c:#1B2A41"><div><h3>${t}</h3>${vn(v)}</div><button class="btn" disabled>Soon</button></div>`).join('');
}

function progress() {
  const d = Store.load();
  return `<a class="back" href="#/overview">← Overview</a><h1>My progress</h1>${vn('Tiến độ của tôi')}
    <div class="stats"><span class="chip">⭐ ${d.stars} stars</span><span class="chip">🔥 ${d.streak}-day streak</span>
    <span class="chip">📝 ${d.mistakes.length} mistakes saved</span></div>
    <div class="note">Your progress is saved on this device only. ${vn('Tiến độ chỉ lưu trên thiết bị này.')}</div>`;
}

function route() {
  const k = (location.hash.replace('#/', '') || '').split('/')[0];
  app.innerHTML = SKILLS[k] ? skill(k) : k === 'extra' ? extra() : k === 'start' ? start() : k === 'vocabulary' ? vocab() : k === 'test' ? test() : k === 'progress' ? progress() : home();
  document.querySelectorAll('.top nav a').forEach(a =>
    a.toggleAttribute('aria-current', a.getAttribute('href') === '#/' + (k || 'overview')));
  document.title = (SKILLS[k] ? SKILLS[k].name + ' – ' : '') + 'Learning English with Ms. Trang';
  app.focus({preventScroll: true}); window.scrollTo(0, 0);
}

const vi = document.getElementById('viToggle');
function applyVi() { const on = Store.load().vi; document.body.classList.toggle('no-vi', !on); vi.setAttribute('aria-pressed', on); }
vi.onclick = () => { const d = Store.load(); d.vi = !d.vi; Store.save(d); applyVi(); };
window.addEventListener('hashchange', route);
applyVi(); route();

/* Lời chào mở đầu – hiện một lần mỗi lần mở web */
(function () {
  try { if (sessionStorage.getItem('welcomed')) return; } catch (e) {}
  const el = document.createElement('div'); el.id = 'splash'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'Welcome');
  el.innerHTML = `<div>${MASCOT}<h1>Your English adventure starts here!</h1>${vn('Cuộc phiêu lưu tiếng Anh của bạn bắt đầu từ đây!')}
    <p><button class="btn go" id="splashGo">Start learning</button></p></div>`;
  document.body.appendChild(el);
  const btn = el.querySelector('button'); btn.focus();
  btn.onclick = () => { el.remove(); try { sessionStorage.setItem('welcomed', '1'); } catch (e) {} location.hash = '#/start'; };
})();
