// 畫面和互動。內容在 lessons.js 和 terms.js。
{
  const VERSION = '1.1.0';
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const inClaude = !!window.claude; // 在 Claude 裡預覽時，不能下載，也不用檢查版本

  // 記在瀏覽器裡的小事。讀不到也要能用
  const mem = {};
  const get = (k, d) => { try { return JSON.parse(localStorage.getItem('vibe101-' + k)) ?? mem[k] ?? d; } catch { return mem[k] ?? d; } };
  const set = (k, v) => { mem[k] = v; try { localStorage.setItem('vibe101-' + k, JSON.stringify(v)); } catch {} };
  const doneList = () => { const d = get('done', []); return Array.isArray(d) ? d : []; };

  $('ver').textContent = 'v' + VERSION;

  // 語言：選過就照選的，沒選過就看裝置的語言清單有沒有中文。兩種語言的內容形狀相同，都放進 D
  const { EN } = window;
  const EN_TERMS = window.TERMS.map(t => { const [name, alt, def, eg] = EN.TERMS[t[0]]; return [t[0], name, alt, t[3], t[4], def, eg, t[7]]; });
  const ZH_UI = Object.fromEntries([...document.querySelectorAll('[data-t]')].map(e => [e.dataset.t, e.innerHTML]));
  let lang = get('lang', null);
  if (lang !== 'zh' && lang !== 'en') lang = (navigator.languages || [navigator.language || '']).some(l => /^zh/i.test(l)) ? 'zh' : 'en';
  const _ = (zh, en) => lang === 'en' ? en : zh;
  let D, TERMS, CATS, LESSONS, PARTS, T;
  const alt = t => t[2] && t[2] !== t[1] ? t[2] : '';
  const example = v => `examples/${_('', 'en-')}v${v}.html`;
  const useLang = () => {
    D = lang === 'en' ? { ...EN, TERMS: EN_TERMS } : window;
    ({ TERMS, CATS, LESSONS, PARTS } = D);
    T = new Map(TERMS.map(t => [t[0], t]));
    document.documentElement.lang = _('zh-Hant', 'en');
    document.querySelectorAll('[data-t]').forEach(e => { e.innerHTML = _(ZH_UI, EN.UI)[e.dataset.t]; });
    $('lang').textContent = _('English', '中文'); $('lang').lang = _('en', 'zh-Hant');
    $('ver').setAttribute('aria-label', _('網站版本 ', 'Site version ') + VERSION);
    document.querySelector('nav').setAttribute('aria-label', _('主要選單', 'Main menu'));
    $('heroapp').title = _('今天吃什麼，可以實際操作的範例', "What's for dinner, a working example");
    $('vers').setAttribute('aria-label', _('看不同版本', 'Choose a version'));
    $('q').placeholder = _('輸入中文或英文，例如 API', 'Type a word, such as API');
    $('cats').setAttribute('aria-label', _('分類', 'Categories'));
    $('codebox').placeholder = _('<!DOCTYPE html> 開頭的那一大段', 'The long block that starts with <!DOCTYPE html>');
    $('tryframe').title = _('試跑結果', 'Test result');
  };

  const termBtn = (id, text) => `<button type="button" class="term" data-term="${id}">${text || T.get(id)[1]}</button>`;
  // 英文句子中間的詞用小寫開頭，縮寫和專有名稱除外
  const mid = w => lang === 'en' && /^[A-Z][a-z]/.test(w) && !/^(Java|Git|Node|Python|Markdown)/.test(w) ? w[0].toLowerCase() + w.slice(1) : w;
  const fill = html => html.replace(/\[\[([^\]|]+)(?:\|([^\]]*))?\]\]/g, (m, id, text) => termBtn(id, text || mid(T.get(id)[1])));

  // 首頁
  const SAID = () => lang === 'en' ? [
    'You tell the AI: "Make a big button that picks one of 8 meals when I press it."',
    'Then: "Let me add and remove meals." Careful, this version has a bug in it. You will catch it in lesson 6.',
    'You report it: "When the list is empty I get a strange word. Tell me to add a meal instead."',
    'And then: "When I close it and come back, my meals should still be there."',
  ] : [
    '你對 AI 說：「做一個大按鈕，按下去就從 8 道菜裡抽一道。」',
    '接著說：「讓我自己加菜和刪菜。」注意，這一版藏了一個 bug，第 6 課會抓到它。',
    '回報問題：「清單刪光後會出現怪字，請改成提醒我先加一道菜。」',
    '再說：「關掉再打開，我加的菜要還在。」',
  ];
  let heroV = 1;
  const showVer = n => {
    heroV = n;
    $('vers').innerHTML = [1, 2, 3, 4].map(i => `<button type="button" data-ver="${i}" aria-pressed="${i === n}">${_(`第 ${i} 版`, `v${i}`)}</button>`).join('');
    $('said').textContent = SAID()[n - 1];
    if (!$('heroapp').src.endsWith(example(n))) $('heroapp').src = example(n);
  };
  $('vers').onclick = e => { const n = +e.target.dataset.ver; if (n) { showVer(n); $('vers').children[n - 1].focus(); } };

  const menu = () => {
    const done = doneList();
    $('menu').innerHTML = PARTS.map(([name, desc], p) => `<div class="part"><h3>${name}</h3><p>${desc}</p><ol>${LESSONS.filter(l => l.part === p).map(l => `<li><a href="#${l.id}"><span class="lname">${_(`第 ${l.n} 課　`, `${l.n}. `)}${l.title}</span><span class="lgoal">${l.goal}</span></a><button type="button" class="tick" data-tick="${l.n}" aria-pressed="${done.includes(l.n)}" aria-label="${_(`第 ${l.n} 課學完了`, `Lesson ${l.n} done`)}"><i></i></button></li>`).join('')}</ol></div>`).join('');
    $('count').textContent = done.length ? _(`你已經完成 ${done.length} 課。`, ` You have finished ${done.length}.`) : '';
    const next = LESSONS.find(l => !done.includes(l.n));
    $('start').textContent = !done.length ? _('從第 1 課開始', 'Start with lesson 1') : next ? _(`繼續第 ${next.n} 課`, `Go on to lesson ${next.n}`) : _('全部學完了，複習名詞', 'All done. Review the words');
    $('start').href = next ? '#' + next.id : '#terms';
  };
  $('menu').onclick = e => {
    const b = e.target.closest('[data-tick]'); if (!b) return;
    const n = +b.dataset.tick, d = doneList();
    set('done', d.includes(n) ? d.filter(x => x !== n) : [...d, n]); menu();
    $('menu').querySelector(`[data-tick="${n}"]`).focus();
  };

  // 小工具：每一個都畫在自己的 div 裡
  const W = {
    prompt: el => { el.innerHTML = `<div class="rowlist">${D.PROMPT_PARTS.map(([a, b]) => `<div><b>${a}</b><span>${b}</span></div>`).join('')}</div>`; },
    restaurant: el => { el.innerHTML = `<div class="rowlist">${D.RESTAURANT.map(([a, b, c]) => `<div><b>${a}</b><span>${b}${_('：', ': ')}${c}</span></div>`).join('')}</div>`; },
    flow: el => { el.innerHTML = `<ol class="flow">${D.FLOW.map(([a, b]) => `<li><b>${a}</b>${b}</li>`).join('')}</ol>`; },
    github: el => { el.innerHTML = `<div class="rowlist">${D.GITHUB.map(([a, b, c]) => `<div><b>${a}</b><span>${b}${_('：', ': ')}${c}</span></div>`).join('')}</div>`; },
    talk: el => { el.innerHTML = D.TALK.map(([a, b]) => `<details><summary>${a}</summary><p>${b}</p></details>`).join(''); },
    loop: el => {
      let n = 1; const L = D.LOOP;
      const draw = focus => {
        el.innerHTML = `<div class="log"><ol aria-live="polite">${L.slice(0, n).map(([who, what, text]) => `<li class="${who === _('你', 'You') ? 'me' : ''}"><b>${who}${_('：', ': ')}${what}</b>${text}</li>`).join('')}</ol><button type="button" class="btn">${n < L.length ? _('下一步', 'Next step') : _('從頭再看一次', 'Watch again')}</button></div>`;
        const b = el.querySelector('button'); b.onclick = () => { n = n < L.length ? n + 1 : 1; draw(true); }; if (focus) b.focus({ preventScroll: n === 1 });
      };
      draw();
    },
    permit: el => {
      let i = 0, right = 0, ans = null; const Q = D.PERMIT;
      const draw = focus => {
        if (i >= Q.length) {
          el.innerHTML = `<div class="quizcard"><p class="ask">${_(`${Q.length} 題答對 ${right} 題`, `${right} out of ${Q.length} right`)}</p><p>${_('不用背答案。記得一句話就好：會刪除、會公開、會花錢或看不懂的，先停下來問。', 'No need to memorize the answers. If it deletes, publishes, spends money or makes no sense to you, stop and ask.')}</p><button type="button" class="btn">${_('再練習一次', 'Practice again')}</button></div>`;
          el.querySelector('button').onclick = () => { i = right = 0; ans = null; draw(true); };
        } else {
          const [q, ok, why] = Q[i], cls = v => ans === null ? '' : v === ok ? 'yes' : v === ans ? 'no' : '';
          el.innerHTML = `<div class="quizcard"><p>${_(`第 ${i + 1} 題，共 ${Q.length} 題。agent 問你可不可以：`, `${i + 1} of ${Q.length}. Your agent asks to:`)}</p><p class="ask">${q}</p><div class="opts two"><button type="button" data-v="1" class="${cls(1)}" ${ans !== null ? 'disabled' : ''}>${_('可以同意', 'Approve')}</button><button type="button" data-v="0" class="${cls(0)}" ${ans !== null ? 'disabled' : ''}>${_('先停下來', 'Stop and ask')}</button></div>${ans === null ? '' : `<p class="why ${ans === ok ? '' : 'bad'}" role="status"><b>${ans === ok ? _('答對了。', 'Right. ') : _('再想一下。', 'Think again. ')}</b>${why}</p><button type="button" class="btn" data-next>${i + 1 < Q.length ? _('下一題', 'Next') : _('看結果', 'See result')}</button>`}</div>`;
          el.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { ans = +b.dataset.v; if (ans === ok) right++; draw(true); });
          const nx = el.querySelector('[data-next]'); if (nx) nx.onclick = () => { i++; ans = null; draw(true); };
        }
        if (focus) (el.querySelector('[data-next]') || el.querySelector('button')).focus({ preventScroll: true });
      };
      draw();
    },
    git: el => {
      let back = false; const G = D.GITLOG;
      const draw = focus => {
        const list = back ? G.slice(0, -1) : G;
        el.innerHTML = `<ol class="git">${list.map(([a, b], i) => `<li class="${!back && i === G.length - 1 ? 'broke' : ''}">${a}<small>${b}</small></li>`).join('')}</ol><p role="status">${back ? _('回到第 4 版了，按鈕也回來了。', 'You are back at version 4, and so is the button.') : _('最後一次改壞了。沒關係，前面每一版都還在。', 'The last change broke it. No problem, every earlier version is still there.')}</p><button type="button" class="btn">${back ? _('再看一次', 'Show me again') : _('回到上一個存檔點', 'Go back one save point')}</button>`;
        const b = el.querySelector('button'); b.onclick = () => { back = !back; draw(true); }; if (focus) b.focus({ preventScroll: true });
      };
      draw();
    },
    final: el => {
      const got = get('final', []);
      el.innerHTML = `<ul class="check">${D.FINAL.map((t, i) => `<li><label><input type="checkbox" id="f${i}" ${got.includes(i) ? 'checked' : ''}><span>${t}</span></label></li>`).join('')}</ul>`;
      el.onchange = () => set('final', [...el.querySelectorAll('input')].flatMap((c, i) => c.checked ? [i] : []));
    },
  };

  // 小測驗
  const quiz = (el, items) => {
    el.innerHTML = items.map(([q, opts], i) => `<div class="quizcard"><p class="ask">${q}</p><div class="opts" data-q="${i}">${opts.map((o, j) => `<button type="button" data-o="${j}">${esc(o)}</button>`).join('')}</div><p class="why" role="status" hidden></p></div>`).join('');
    el.onclick = e => {
      const b = e.target.closest('[data-o]'); if (!b) return;
      const box = b.parentNode, [, , right, why] = items[+box.dataset.q], ok = +b.dataset.o === right;
      box.querySelectorAll('button').forEach(x => x.classList.remove('no'));
      b.classList.add(ok ? 'yes' : 'no');
      if (ok) box.querySelectorAll('button').forEach(x => x.disabled = true);
      const w = box.nextElementSibling; w.hidden = false; w.className = 'why' + (ok ? '' : ' bad');
      w.innerHTML = ok ? `<b>${_('答對了。', 'Right. ')}</b>${why}` : _('<b>還不是這個。</b>再選一次看看。', '<b>Not this one. </b>Try again.');
    };
  };

  // 二選一的分頁
  const setPick = root => root.querySelectorAll('.pick').forEach(p => {
    const kind = p.dataset.kind, def = kind === 'os' ? (/Win/.test(navigator.userAgent) ? 'win' : 'mac') : 'gpt', now = get(kind, def);
    p.querySelectorAll('[data-pick]').forEach(b => b.setAttribute('aria-pressed', b.dataset.pick === kind + ':' + now));
    p.querySelectorAll('[data-pane]').forEach(x => x.hidden = x.dataset.pane !== now);
  });

  // 一課
  const lesson = n => {
    const l = LESSONS[n - 1], next = LESSONS[n], prev = LESSONS[n - 2], words = TERMS.filter(t => t[7] === n), el = $('v-lesson');
    el.innerHTML = `<div class="lhead"><div class="in"><p><a href="#home">${_('課程', 'Lessons')}</a>　${_(`${PARTS[l.part][0]}，第 ${n} 課，共 ${LESSONS.length} 課`, `${PARTS[l.part][0]}, lesson ${n} of ${LESSONS.length}`)}</p><h1 tabindex="-1">${l.title}</h1><p>${_('這一課的目標：', 'Goal: ')}${l.goal}</p><div class="bar" aria-hidden="true"><i style="width:${n / LESSONS.length * 100}%"></i></div></div></div>
<div class="band" style="padding-top:8px"><article class="body">${fill(l.html)}
<section class="end"><h2>${_('檢查一下', 'Check yourself')}</h2><div class="quiz"></div>
<h2>${_('這一課的詞', 'Words in this lesson')}</h2><p>${_('點一下複習。', 'Tap one to review it.')}</p><div class="chips">${words.map(t => `<button type="button" data-term="${t[0]}">${esc(t[1])}${lang === 'zh' && alt(t) ? ` ${esc(alt(t).split(',')[0])}` : ''}</button>`).join('')}</div></section>
<p class="go">${prev ? `<a class="btn line" href="#${prev.id}">${_('上一課', 'Previous')}</a>` : ''}<a class="btn" data-done="${n}" href="#${next ? next.id : 'home'}">${next ? _(`學會了，到第 ${next.n} 課`, `Got it, on to lesson ${next.n}`) : _('完成整個課程', 'Finish the course')}</a></p></article></div>`;
    el.querySelectorAll('.demo').forEach(d => d.classList.add(d.querySelector('iframe').getAttribute('src').match(/v\d/)[0]));
    el.querySelectorAll('[data-widget]').forEach(w => W[w.dataset.widget](w));
    quiz(el.querySelector('.quiz'), l.quiz);
    setPick(el);
  };

  // 名詞表
  let cat = 'core';
  const entry = t => `<div id="term-${t[0]}"><dt>${esc(t[1])}<span lang="en">${esc(alt(t))}</span>${t[4] ? `<em>${_('先學', 'Learn first')}</em>` : ''}</dt><dd>${esc(t[5])}</dd><dd class="eg">${_('例如：', 'Example: ')}${esc(t[6])}<br><a href="#lesson-${t[7]}">${_(`在第 ${t[7]} 課`, `Lesson ${t[7]}`)}</a></dd></div>`;
  const glossary = () => {
    const q = $('q').value.trim().toLowerCase();
    const list = TERMS.filter(t => q ? (t[1] + ' ' + t[2] + ' ' + t[5] + ' ' + t[6]).toLowerCase().includes(q) : cat === 'all' || (cat === 'core' ? t[4] : t[3] === cat));
    if (q) { const s = t => (t[1].toLowerCase() === q || t[2].toLowerCase().split(', ').includes(q)) ? 0 : (t[1] + ' ' + t[2]).toLowerCase().includes(q) ? 1 : 2; list.sort((a, b) => s(a) - s(b)); }
    $('cats').innerHTML = [['core', _('先學', 'Learn first')], ['all', _('全部', 'All')], ...Object.entries(CATS)].map(([k, n]) => `<button type="button" data-cat="${k}" aria-pressed="${!q && k === cat}">${n}</button>`).join('');
    $('found').textContent = list.length ? _(`${list.length} 個詞`, list.length === 1 ? '1 word' : `${list.length} words`) : _('沒有找到。換個說法，或用英文找找看。也可以把這個詞貼給 AI，請它用一句白話解釋。', 'Nothing found. Try another word, or ask an AI to explain it in one plain sentence.');
    $('glossary').innerHTML = q ? `<dl class="tlist">${list.map(entry).join('')}</dl>` : Object.entries(CATS).map(([k, n]) => { const g = list.filter(t => t[3] === k); return g.length ? `<h2>${n}</h2><dl class="tlist">${g.map(entry).join('')}</dl>` : ''; }).join('');
  };
  $('q').oninput = glossary;
  $('cats').onclick = e => { const k = e.target.dataset.cat; if (k) { cat = k; $('q').value = ''; glossary(); $('cats').querySelector(`[data-cat="${k}"]`).focus(); } };

  // 考考我
  const drill = (go, last) => {
    const el = $('drill');
    if (!go) { el.innerHTML = `<p class="ask">${_('想知道自己記得多少？', 'How much do you remember?')}</p><p>${_('給你一句解釋，你來選是哪一個詞。', 'You get an explanation and choose the word that fits.')}</p><button type="button" class="btn">${_('考考我', 'Quiz me')}</button>`; el.querySelector('button').onclick = () => drill(true); return; }
    const core = TERMS.filter(t => t[4]), pickOne = a => a[Math.floor(Math.random() * a.length)];
    const t = pickOne(core.filter(x => x[0] !== last)), others = core.filter(x => x[3] === t[3] && x !== t).sort(() => Math.random() - .5).slice(0, 2), opts = [t, ...others].sort(() => Math.random() - .5);
    el.innerHTML = `<p class="ask">${esc(t[5])}</p><div class="opts">${opts.map(o => `<button type="button" data-id="${o[0]}">${esc(o[1])}</button>`).join('')}</div><p class="why" role="status" hidden></p>`;
    el.querySelectorAll('[data-id]').forEach(b => b.onclick = () => {
      const ok = b.dataset.id === t[0]; el.querySelectorAll('[data-id]').forEach(x => { x.disabled = true; if (x.dataset.id === t[0]) x.classList.add('yes'); }); if (!ok) b.classList.add('no');
      const w = el.querySelector('.why'); w.hidden = false; w.className = 'why' + (ok ? '' : ' bad'); w.innerHTML = `<b>${ok ? _('答對了。', 'Right. ') : _(`是「${esc(t[1])}」。`, `It is "${esc(t[1])}". `)}</b>${lang === 'zh' && alt(t) ? `英文是 ${esc(alt(t))}。` : ''}${esc(t[6])}`;
      const n = document.createElement('button'); n.type = 'button'; n.className = 'btn'; n.textContent = _('再一題', 'Another one'); n.onclick = () => drill(true, t[0]); el.append(n); n.focus({ preventScroll: true });
    });
    el.querySelector('button').focus({ preventScroll: true });
  };

  // 名詞小視窗
  const pop = $('pop');
  const openTerm = id => {
    const t = T.get(id); if (!t) return;
    $('popin').innerHTML = `<h2 id="pt">${esc(t[1])}</h2>${alt(t) ? `<p class="en" lang="en">${esc(alt(t))}</p>` : ''}<p>${esc(t[5])}</p><p class="eg">${_('例如：', 'Example: ')}${esc(t[6])}</p><p class="row"><button type="button" class="btn" data-close>${_('知道了', 'Got it')}</button><a class="btn line" href="#term-${t[0]}">${_('到名詞表', 'Open in glossary')}</a></p>`;
    if (pop.showModal) { if (!pop.open) pop.showModal(); } else pop.setAttribute('open', '');
  };
  const closePop = () => { if (pop.open) pop.close ? pop.close() : pop.removeAttribute('open'); };
  pop.onclick = e => { if (e.target === pop || e.target.closest('[data-close]')) closePop(); };

  // 變成檔案
  const clean = s => { const m = s.match(/```[a-z]*\s*\n([\s\S]*?)```/i); return (m ? m[1] : s).trim(); };
  const look = s => !s ? _('還沒有貼上程式碼。', 'Nothing pasted yet.') : !/<[a-z!]/i.test(s) ? _('這看起來不是網頁的程式碼。它應該有很多像 <html> 這樣的角括號。', 'This does not look like the code of a web page. It should be full of angle brackets, like <html>.') : !/<\/html>\s*$/i.test(s) ? _('結尾沒有 </html>，可能沒有複製完整。可以回去按「複製」再貼一次，或請 AI 重新給你完整的檔案。', 'It does not end with </html>, so part of it may be missing. Copy it again, or ask the AI for the complete file.') : '';
  const say = m => { $('toolmsg').textContent = m; };
  $('run').onclick = () => { const s = clean($('codebox').value), m = look(s); say(m || _('沒看到明顯的問題，下面是試跑的結果。', 'No obvious problems. Here is how it runs.')); $('trybox').hidden = !/<[a-z!]/i.test(s); if (!$('trybox').hidden) $('tryframe').srcdoc = s; };
  $('dl').onclick = () => {
    const s = clean($('codebox').value), m = look(s);
    if (!/<[a-z!]/i.test(s)) return say(m);
    if (inClaude) return say(_('這裡是 Claude 裡的預覽頁，不能下載檔案。到正式網站就可以。', 'This is the preview inside Claude, which cannot save files. It works on the public site.'));
    const a = document.createElement('a'), u = URL.createObjectURL(new Blob([s], { type: 'text/html' }));
    a.href = u; a.download = 'index.html'; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 5000);
    say((m ? m + ' ' : '') + _('已經開始下載。到「下載」資料夾找 index.html，再拖進 dinner。', 'Downloading. Find index.html in your Downloads folder and drag it into dinner.'));
  };
  $('clear').onclick = () => { $('codebox').value = ''; $('trybox').hidden = true; $('tryframe').srcdoc = ''; say(''); };

  const sources = () => {
    const h = [_('頁面', 'Page'), _('用在哪裡', 'What we used it for'), _('內容日期', 'As of')];
    $('srclist').innerHTML = `<table class="stack"><thead><tr>${h.map(x => `<th>${x}</th>`).join('')}</tr></thead><tbody>${window.SOURCES.map(([n, u, w, d], i) => { const [a, b, link = u] = lang === 'en' ? EN.SOURCES[i] : [n, w]; return `<tr><td data-l="${h[0]}"><a href="${link}">${a}</a></td><td data-l="${h[1]}">${b}</td><td data-l="${h[2]}">${d}</td></tr>`; }).join('')}</tbody></table>`;
  };
  $('forget').onclick = () => { for (const k of ['done', 'final', 'tool', 'os']) { delete mem[k]; try { localStorage.removeItem('vibe101-' + k); } catch {} } menu(); $('forgot').textContent = _('清除了。', 'Cleared.'); };

  // 整頁共用的點擊
  const copy = async (text, b) => {
    let ok = false;
    try { await navigator.clipboard.writeText(text); ok = true; } catch {
      const a = document.createElement('textarea'); a.value = text; a.style.cssText = 'position:fixed;opacity:0'; document.body.append(a); a.select(); try { ok = document.execCommand('copy'); } catch {} a.remove(); b.focus();
    }
    b.textContent = ok ? _('複製好了', 'Copied') : _('請手動選取', 'Select it by hand'); setTimeout(() => b.textContent = _('複製', 'Copy'), 2000);
  };
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-term]'); if (t) return openTerm(t.dataset.term);
    const c = e.target.closest('[data-copy]'); if (c) return copy(c.closest('.prompt').querySelector('pre').textContent, c);
    const p = e.target.closest('[data-pick]'); if (p) { const [k, v] = p.dataset.pick.split(':'); const y = p.getBoundingClientRect().top; set(k, v); setPick($('v-lesson')); scrollBy(0, p.getBoundingClientRect().top - y); return; }
    const d = e.target.closest('[data-done]'); if (d) { const n = +d.dataset.done, l = doneList(); if (!l.includes(n)) set('done', [...l, n]); }
  });

  // 換頁：網址後面的 #名字 決定看哪一頁
  let first = true;
  const route = () => {
    closePop();
    const h = location.hash.slice(1), m = h.match(/^lesson-(\d+)$/), n = m && LESSONS[m[1] - 1] ? +m[1] : 0, tm = h.match(/^term-(.+)$/);
    if (h === 'main') { $('main').focus(); return; }
    const v = n ? 'lesson' : tm || h === 'terms' ? 'terms' : h === 'tool' || h === 'sources' ? h : 'home';
    for (const x of ['home', 'lesson', 'terms', 'tool', 'sources']) $('v-' + x).hidden = x !== v;
    document.querySelectorAll('nav a').forEach(a => a.getAttribute('href') === '#' + (v === 'lesson' ? 'home' : v) ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
    if (n) lesson(n); else $('v-lesson').textContent = '';
    if (v === 'home') { menu(); showVer(heroV); }
    if (v === 'sources') sources();
    if (v === 'terms') { if (tm && T.has(tm[1])) { cat = 'all'; $('q').value = ''; } glossary(); drill(); }
    document.title = (n ? _(`第 ${n} 課　${LESSONS[n - 1].title}｜`, `${n}. ${LESSONS[n - 1].title} | `) : v === 'terms' ? _('名詞表｜', 'Glossary | ') : v === 'tool' ? _('變成檔案｜', 'Make a file | ') : v === 'sources' ? _('資料來源｜', 'Sources | ') : '') + _('Vibe coding 新手課', 'Vibe coding 101');
    const hit = tm && $('term-' + tm[1]);
    if (hit) { hit.classList.add('hit'); hit.scrollIntoView({ block: 'center' }); }
    else if (!first) { scrollTo(0, 0); const h1 = $('v-' + v).querySelector('h1'); h1.tabIndex = -1; h1.focus({ preventScroll: true }); }
    first = false;
  };
  addEventListener('hashchange', route);
  $('lang').onclick = () => { const y = scrollY; lang = _('en', 'zh'); set('lang', lang); useLang(); say(''); $('forgot').textContent = ''; first = true; route(); scrollTo(0, y); };
  useLang();
  route();

  // 永遠讀最新版：打開和切回來時，跳過快取看一下版本號，不同就重新載入
  const reload = v => { const u = new URL(location.href); u.searchParams.set('v', v); u.href === location.href ? location.reload() : location.replace(u); };
  let found = '';
  const fresh = async () => {
    if (inClaude || !/^https?:$/.test(location.protocol)) return;
    try {
      const { version } = await (await fetch('version.json?t=' + Date.now(), { cache: 'no-store' })).json();
      if (!/^\d+\.\d+\.\d+$/.test(version) || version === VERSION) return;
      found = version;
      const key = 'vibe101-try-' + version, tries = +(sessionStorage.getItem(key) || 0);
      // 正在貼程式碼或答題時不打斷，只提醒。同一版最多自動重來兩次
      if ($('codebox').value || document.querySelector('.why:not([hidden])') || tries >= 2) { $('newver').hidden = false; return; }
      sessionStorage.setItem(key, tries + 1); reload(version);
    } catch {}
  };
  $('renew').onclick = () => reload(found);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) fresh(); });
  fresh();
}
