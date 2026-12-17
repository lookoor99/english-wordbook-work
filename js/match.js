/* 在句子里找词条（单词或短语，含常见变形）。浏览器和 tools/*.js（Node）共用同一份逻辑。
 *
 * 单词：识别复数、过去式、进行时、比较级和常见不规则变化（fix → fixed，build → built）。
 * 短语：第一个词可以变形（hop on a call → hopped on a call），最后一个词可以加复数（story point → story points），
 *       词条里的 someone / something 可以替换成 1–3 个任意词（keep someone posted → keep the team posted），
 *       开头的 be 可以省略或变形（be based in → I'm based in / she is based in）。
 */
(function (root) {
  'use strict';
  const TOKEN = /[A-Za-z0-9][A-Za-z0-9'’-]*/g;
  const norm = (s) => String(s || '').trim().toLowerCase().replace(/[’‘`]/g, "'").replace(/\s+/g, ' ');

  // 常见不规则变化
  const IRREGULAR = {
    be: ['am', 'is', 'are', 'was', 'were', 'been', 'being', "'m", "'re", "'s"], have: ['has', 'had', 'having'], do: ['does', 'did', 'done', 'doing'],
    go: ['goes', 'went', 'gone', 'going'], come: ['came', 'coming'], get: ['got', 'gotten', 'getting'], give: ['gave', 'given', 'giving'], take: ['took', 'taken', 'taking'],
    make: ['made', 'making'], see: ['saw', 'seen'], say: ['said'], know: ['knew', 'known'], think: ['thought'], tell: ['told'], find: ['found'],
    write: ['wrote', 'written'], read: ['read'], speak: ['spoke', 'spoken'], buy: ['bought'], bring: ['brought'], teach: ['taught'], catch: ['caught'],
    sell: ['sold'], sit: ['sat'], stand: ['stood'], understand: ['understood'], feel: ['felt'], keep: ['kept'], leave: ['left'],
    meet: ['met'], pay: ['paid'], lose: ['lost'], send: ['sent'], spend: ['spent'], build: ['built'], hold: ['held'], hear: ['heard'], mean: ['meant'],
    begin: ['began', 'begun'], run: ['ran', 'running'], drive: ['drove', 'driven'], rise: ['rose', 'risen'], grow: ['grew', 'grown'], throw: ['threw', 'thrown'],
    draw: ['drew', 'drawn'], show: ['shown'], break: ['broke', 'broken'], choose: ['chose', 'chosen'], forget: ['forgot', 'forgotten'], freeze: ['froze', 'frozen'],
    fall: ['fell', 'fallen'], hide: ['hid', 'hidden'], shake: ['shook', 'shaken'], lead: ['led'], deal: ['dealt'], win: ['won'], stick: ['stuck'],
    burn: ['burnt'], learn: ['learnt'], undertake: ['undertook', 'undertaken'], become: ['became'], arise: ['arose', 'arisen'], withdraw: ['withdrew', 'withdrawn'],
    hit: ['hitting'], put: ['putting'], cut: ['cutting'], let: ['letting'], set: ['setting'], quit: ['quitting'], shut: ['shutting'], upset: ['upsetting'],
    mistake: ['mistook', 'mistaken'], overcome: ['overcame'], overtake: ['overtook', 'overtaken'], rewrite: ['rewrote', 'rewritten'], override: ['overrode', 'overridden'],
    child: ['children'], man: ['men'], woman: ['women'], person: ['people'], index: ['indices', 'indexes'], analysis: ['analyses'],
    good: ['better', 'best'], bad: ['worse', 'worst'], far: ['farther', 'further'], many: ['more', 'most'], much: ['more', 'most'], little: ['less', 'least'],
    can: ['could'], will: ['would', "'ll"], would: ["'d"], shall: ['should'], may: ['might'],
    i: ['me', 'my', 'mine', 'myself'], he: ['him', 'his'], she: ['her', 'hers'], we: ['us', 'our'], they: ['them', 'their'],
  };

  const irr = (w) => (Object.prototype.hasOwnProperty.call(IRREGULAR, w) ? IRREGULAR[w] : []);

  /** 一个单词的常见变形 */
  function wordForms(word) {
    const w = norm(word);
    const forms = new Set([w]);
    const vowels = 'aeiou';
    const last = w.slice(-1);
    const prev = w.slice(-2, -1);
    ['s', 'es', 'ed', 'd', 'ing', 'er', 'est', 'ly', "'s"].forEach((s) => forms.add(w + s));
    if (last === 'e') { forms.add(w.slice(0, -1) + 'ing'); forms.add(w + 'r'); forms.add(w + 'st'); }
    if (last === 'y' && !vowels.includes(prev)) {
      const b = w.slice(0, -1);
      ['ies', 'ied', 'ier', 'iest', 'ily'].forEach((s) => forms.add(b + s));
    }
    if (w.endsWith('ie')) forms.add(w.slice(0, -2) + 'ying');
    if (w.endsWith('f')) forms.add(w.slice(0, -1) + 'ves');
    if (w.endsWith('fe')) forms.add(w.slice(0, -2) + 'ves');
    if (/[^aeiou][aeiou][bdgklmnprt]$/.test(w)) ['ed', 'ing', 'er', 'est'].forEach((s) => forms.add(w + last + s));
    if (w.endsWith('man') && w.length > 3) forms.add(w.slice(0, -3) + 'men'); // middleman → middlemen
    if (w.endsWith('ic')) { forms.add(w + 'ked'); forms.add(w + 'king'); }
    if (w.endsWith('le')) forms.add(w.slice(0, -1) + 'y');
    irr(w).forEach((x) => forms.add(x));
    return forms;
  }

  /** 文本切成单词：{t: 规范化后的词, s: 起点, e: 终点} */
  function tokens(text) {
    const out = [];
    for (const m of String(text).matchAll(TOKEN)) {
      let raw = m[0].replace(/['’-]+$/, '');
      out.push({ t: norm(raw), s: m.index, e: m.index + raw.length });
    }
    return out;
  }

  const WILD = '*';
  const PLACEHOLDER = new Set(['someone', 'somebody', 'something', 'sb', 'sth']);
  const POSS = new Set(['my', 'your', 'his', 'her', 'our', 'their', 'its']);
  const OBJ = new Set(['it', 'this', 'that', 'them', 'him', 'her', 'me', 'us', 'you', 'everything', 'everyone', 'things']);
  const INFLECT = /^(n|v|adj|num)\b/; // 只有实词才考虑变形，避免 so → sos 之类的误判

  /** 把词条编译成匹配规则：每一位是一个可接受写法的集合，或通配符 */
  const cache = new Map();
  function compile(term, pos) {
    const key = term + '\u0000' + (pos || '');
    if (cache.has(key)) return cache.get(key);
    const toks = tokens(term).map((x) => x.t);
    let slots;
    if (toks.length === 1) {
      const w = toks[0];
      const set = INFLECT.test(pos || '') && w.length > 2 ? wordForms(w) : new Set([w, ...irr(w)]);
      if (/^abbr/.test(pos || '')) { set.add(w + 's'); set.add(w + "'s"); } // DMs、PRs
      slots = [set];
    } else {
      slots = toks.map((t, i) => {
        if (PLACEHOLDER.has(t)) return WILD;
        if (POSS.has(t)) return POSS; // share your screen → share my screen
        if (i === 0 && t.length > 1) return wordForms(t);
        if (i === toks.length - 1) {
          const last = new Set([t, t + 's', t + 'es', t + "'s"]);
          if (/[^aeiou]y$/.test(t)) last.add(t.slice(0, -1) + 'ies'); // user story → user stories
          return last;
        }
        return new Set([t, ...irr(t)]);
      });
      // 两个词的动词短语，中间可以插一个代词宾语：take offline → take this offline，narrow down → narrow it down
      if (toks.length === 2 && slots[1] !== WILD) slots = { alt: [slots, [slots[0], OBJ, slots[1]]] };
      // 开头的 be 可以省略：be based in → (I'm) based in
      else if (toks[0] === 'be' && toks.length > 2) slots = { alt: [slots, slots.slice(1)] };
    }
    const rule = slots.alt ? slots.alt : [slots];
    cache.set(key, rule);
    return rule;
  }

  // 缩写：I'd rather 里的 'd 可以算 would，we're 里的 're 可以算 are
  const has = (set, t) => {
    if (set.has(t)) return true;
    const m = t.match(/^(.+)('(?:s|re|ll|ve|d|m))$/);
    return !!m && (set.has(m[1]) || set.has(m[2]));
  };

  // 从第 i 个词开始匹配，返回匹配结束的下一个位置，失败返回 -1
  function matchAt(toks, i, slots, k) {
    if (k === slots.length) return i;
    const s = slots[k];
    if (s === WILD) {
      for (let n = 1; n <= 3 && i + n <= toks.length; n++) {
        const r = matchAt(toks, i + n, slots, k + 1);
        if (r >= 0) return r;
      }
      return -1;
    }
    if (i >= toks.length || !has(s, toks[i].t)) return -1;
    return matchAt(toks, i + 1, slots, k + 1);
  }

  /** 找出文本里所有出现的词条 -> [{start, end, text}] */
  function findAll(text, term, pos, toks) {
    toks = toks || tokens(text);
    const out = [];
    for (const slots of compile(term, pos)) {
      for (let i = 0; i < toks.length; i++) {
        const j = matchAt(toks, i, slots, 0);
        if (j > i) {
          const start = toks[i].s, end = toks[j - 1].e;
          if (!out.some((o) => start < o.end && end > o.start)) out.push({ start, end, text: text.slice(start, end) });
          i = j - 1;
        }
      }
    }
    return out.sort((a, b) => a.start - b.start);
  }

  /** 第一次出现的位置；单词找不到时，退而求其次找共享较长前缀的词（analysis / analyses） */
  function find(text, term, pos) {
    const toks = tokens(text);
    const hit = findAll(text, term, pos, toks)[0];
    if (hit) return hit;
    const t = tokens(term);
    if (t.length === 1 && t[0].t.length >= 5) {
      const stem = t[0].t.slice(0, Math.max(4, t[0].t.length - 2));
      const c = toks.find((x) => x.t.startsWith(stem));
      if (c) return { start: c.s, end: c.e, text: text.slice(c.s, c.e) };
    }
    return null;
  }

  /** 一段文本里同时标出多个词条（长的短语优先），返回不重叠的区间 [{start, end, text, term}] */
  function markAll(text, entries) {
    const toks = tokens(text);
    const sorted = entries.slice().sort((a, b) => tokens(b.w).length - tokens(a.w).length || b.w.length - a.w.length);
    const out = [];
    for (const e of sorted) {
      for (const h of findAll(text, e.w, e.pos, toks)) {
        if (!out.some((o) => h.start < o.end && h.end > o.start)) out.push(Object.assign(h, { term: e.w }));
      }
    }
    return out.sort((a, b) => a.start - b.start);
  }

  const api = { norm, wordForms, IRREGULAR, tokens, find, findAll, markAll };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else Object.assign((root.App = root.App || {}), { match: api, norm, wordForms, IRREGULAR });
})(typeof window !== 'undefined' ? window : globalThis);
