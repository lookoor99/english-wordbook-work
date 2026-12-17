/* 情景对话：解析 js/dialogue-text.js 里的文本，提供查询与单词标记
 *
 * 文本格式（每个单元一段，可直接手工修改）：
 *   （源文件在 content/units/*.txt，由 tools/build.js 生成 js/dialogue-text.js）
 *   #单元号 标题 | 场景说明
 *   @ 角色A的名字, 角色B的名字
 *   A: 英文台词，{花括号} 里是重点短语 | 中文翻译
 *   ~ 新一幕的标题（后面的台词属于这一幕）
 *   * 句型 | 中文意思 | 例句 | 例句翻译
 *   ! 记忆画面（中文里夹英文单词，单词会自动变成可点击）
 */
(function () {
  'use strict';
  const App = window.App;
  const { esc } = App;
  const cut = (s) => s.split('|').map((x) => x.trim());

  const list = [];
  const map = {};
  let cur = null;
  (window.DIALOGUE_TEXT || []).join('\n').split('\n').forEach((raw) => {
    const t = raw.trim();
    if (!t) return;
    const body = t.slice(1).trim();
    let m;
    if ((m = t.match(/^#(\d+)\s+(.*)$/))) {
      const [title, scene] = cut(m[2]);
      cur = { d: +m[1], title, scene, roles: ['A', 'B'], lines: [], acts: {}, patterns: [], memory: '' };
      list.push(cur);
      map[cur.d] = cur;
    } else if (!cur) {
      console.warn('对话数据：缺少单元标题', t);
    } else if (t[0] === '@') {
      cur.roles = body.split(',').map((x) => x.trim());
    } else if ((m = t.match(/^([AB]):\s*(.*)$/))) {
      const [en, zh] = cut(m[2]);
      cur.lines.push({ r: m[1] === 'A' ? 0 : 1, en, zh: zh || '' });
    } else if (t[0] === '~') {
      if (cur.lines.length) cur.acts[0] = cur.acts[0] || cur.title;
      cur.acts[cur.lines.length] = body; // 台词序号 -> 幕标题
    } else if (t[0] === '*') {
      const [p, zh, ex, exZh] = cut(body);
      cur.patterns.push({ p, zh, ex, exZh });
    } else if (t[0] === '!') {
      cur.memory = body;
    } else {
      console.warn('对话数据：无法识别', t);
    }
  });
  list.sort((a, b) => a.d - b.d);

  const plain = (s) => s.replace(/[{}]/g, '');

  // ---------------- 找出文本里属于本单元的词条（单词和短语，含变形，见 js/match.js） ----------------
  const entryCache = {};
  const unitEntries = (d) => entryCache[d] || (entryCache[d] = App.DAY_MAP[d].wordIds.map((id) => App.WORDS[id]));

  /** 把文本转成 HTML，本单元的词条可点击查看详情 */
  function mark(text, d) {
    let out = '';
    let pos = 0;
    for (const h of App.match.markAll(text, unitEntries(d))) {
      out += esc(text.slice(pos, h.start)) + `<span class="dw" data-detail="${esc(h.term)}">${esc(h.text)}</span>`;
      pos = h.end;
    }
    return out + esc(text.slice(pos));
  }
  /** 台词 HTML：{短语} 高亮；blank=true 时短语先遮住，点击揭开。
   *  词条在去掉花括号的文本上匹配，所以跨越花括号的短语也能标出来 */
  function lineHtml(en, d, blank) {
    const hits = App.match.markAll(plain(en), unitEntries(d));
    const openDw = (h) => `<span class="dw" data-detail="${esc(h.term)}">`;
    let out = '';
    let pi = 0; // 在去掉花括号的文本里的位置
    let hi = 0;
    let cur = null;
    for (let i = 0; i < en.length; i++) {
      const ch = en[i];
      if (cur && pi === cur.end) { out += '</span>'; cur = null; }
      if (ch === '{' || ch === '}') {
        if (cur) out += '</span>';
        out += ch === '{' ? `<span class="phrase ${blank ? 'masked' : ''}">` : '</span>';
        if (cur) out += openDw(cur);
        continue;
      }
      if (!cur && hi < hits.length && hits[hi].start === pi) { cur = hits[hi++]; out += openDw(cur); }
      out += esc(ch);
      pi++;
    }
    if (cur) out += '</span>';
    return out;
  }
  /** 本单元词条在台词里出现了哪些 */
  function usedWords(d) {
    const dlg = map[d];
    const used = new Set();
    if (!dlg) return used;
    const script = dlg.lines.map((l) => plain(l.en)).join('\n');
    App.match.markAll(script, unitEntries(d)).forEach((h) => used.add(h.term));
    return used;
  }

  App.dialogue = { list, get: (d) => map[d], plain, mark, lineHtml, usedWords };
})();
