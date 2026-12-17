#!/usr/bin/env node
/* 把 content/units/*.txt 校验并生成 js/data.js 和 js/dialogue-text.js
 *
 *   node tools/build.js                 校验全部单元并生成
 *   node tools/build.js --check         只校验，不生成
 *   node tools/build.js --check 12 20   只校验第 12–20 单元
 *   node tools/build.js --partial       单元没写全时也生成（调试用）
 *
 * 单元文件格式见 content/AUTHORING.md。
 */
'use strict';
const fs = require('fs');
const path = require('path');
const M = require('../js/match.js');

const ROOT = path.join(__dirname, '..');
const UNIT_DIR = path.join(ROOT, 'content', 'units');
const args = process.argv.slice(2);
const CHECK_ONLY = args.includes('--check');
const nums = args.filter((a) => /^\d+$/.test(a)).map(Number);
const FROM = nums[0] || 1;
const TO = nums[1] || nums[0] || 9999;

const CATS = {
  '👋': '自我介绍与社交', '🗓️': '时间与日程', '💬': '沟通与表达', '🤝': '会议与协作', '📝': '邮件与写作',
  '🙂': '情绪与评价', '🔗': '逻辑与连接', '📈': '数字与趋势', '🏠': '远程工作与生活',
  '🧑‍💻': '编码与工具', '🐞': '调试与测试', '🚀': '部署与运维', '🏗️': '架构与设计', '🔐': '安全',
  '⛓️': '区块链基础', '📜': '智能合约', '💸': '代币与 DeFi', '🌐': 'Web3 社区与行业',
  '💼': '求职与面试', '🧾': '自由职业与商务',
};
const POS = /^(n|v|adj|adv|prep|conj|pron|num|interj|phr|abbr|det)\.(\s*\/\s*(n|v|adj|adv|prep|conj|phr|abbr)\.)*$/;

const STAGES = [
  { id: 1, name: '职场基础', from: 1, to: 30, desc: '远程团队里每天都要用的通用词和短语：自我介绍、约会议、听不懂时怎么问、Slack 消息、礼貌地同意和反对、闲聊。全部放在工作场景里学，学完就能开口。' },
  { id: 2, name: '开发协作', from: 31, to: 60, desc: '站会、Sprint、需求、Code Review、调试、测试、部署、事故、架构、API、文档……海外开发团队每天的英文，学完能跟上技术讨论。' },
  { id: 3, name: 'Web3', from: 61, to: 75, desc: '区块链、钱包、交易和 Gas、智能合约、代币、DeFi、L2、安全审计、DApp 集成、DAO 和社区黑话，以及怎么给不懂技术的客户讲清楚。' },
  { id: 4, name: '求职与接单', from: 76, to: 90, desc: '简历、LinkedIn、面试（行为 / 算法 / 系统设计）、谈薪，以及自由职业从写提案、需求沟通、报价、合同到交付收款的全流程。' },
];

// ---------------- 读取大纲 ----------------
const syllabus = {};
fs.readFileSync(path.join(ROOT, 'content', 'syllabus.txt'), 'utf8').split(/\r?\n/).forEach((l) => {
  const m = l.match(/^(\d+) \| (.+?) \| (.+)$/);
  if (m) syllabus[+m[1]] = { title: m[2], entries: m[3].split(/;\s+/).map((s) => s.trim()).filter(Boolean) };
});

// ---------------- 解析单元文件 ----------------
const cut = (s) => s.split('|').map((x) => x.trim());
function parseUnit(file) {
  const text = fs.readFileSync(file, 'utf8').replace(/^﻿/, '');
  const errors = [];
  const unit = { d: 0, title: '', groups: [], dialogue: [] };
  let g = null;
  let inDialogue = false;
  text.split(/\r?\n/).forEach((raw, i) => {
    const t = raw.trim();
    const where = `${path.basename(file)}:${i + 1}`;
    if (inDialogue) { if (t) unit.dialogue.push(t); return; }
    if (!t || t.startsWith('//')) return;
    let m;
    if ((m = t.match(/^=UNIT\s+(\d+)\s*\|\s*(.+)$/))) { unit.d = +m[1]; unit.title = m[2].trim(); }
    else if ((m = t.match(/^=GROUP\s+(.+)$/))) {
      const [icon, cat, title] = cut(m[1]);
      g = { icon, cat, title, tips: [], fams: [], words: [] };
      unit.groups.push(g);
    } else if (t === '=DIALOGUE') inDialogue = true;
    else if (!g) errors.push(`${where} 缺少 =GROUP：${t}`);
    else if (t.startsWith('tip:')) g.tips.push(t.slice(4).trim());
    else if (t.startsWith('fam:')) g.fams.push(...t.slice(4).split(/[；;]/).map((x) => x.trim()).filter(Boolean));
    else if (t.startsWith('w:')) {
      const f = cut(t.slice(2));
      if (f.length !== 7) errors.push(`${where} 词条应有 7 个字段，实际 ${f.length} 个：${t}`);
      g.words.push({ w: f[0], ipa: f[1] || '', pos: f[2] || '', mean: f[3] || '', note: f[4] || '', en: f[5] || '', zh: f[6] || '', where });
    } else errors.push(`${where} 无法识别：${t}`);
  });
  return { unit, errors };
}

// ---------------- 校验 ----------------
function checkUnit(unit, file) {
  const E = [];
  const W = [];
  const d = unit.d;
  const name = path.basename(file);
  if (!d) { E.push(`${name} 缺少 =UNIT 行`); return { E, W }; }
  if (!name.includes(String(d).padStart(3, '0'))) E.push(`${name} 文件名和单元号 ${d} 不一致`);
  const syl = syllabus[d];
  if (!syl) E.push(`${name} 大纲里没有第 ${d} 单元`);
  const all = unit.groups.flatMap((g) => g.words);

  // 词条和大纲一致
  if (syl) {
    const want = new Set(syl.entries.map(M.norm));
    const got = new Set(all.map((x) => M.norm(x.w)));
    syl.entries.forEach((x) => { if (!got.has(M.norm(x))) E.push(`第 ${d} 单元缺少大纲词条：${x}`); });
    all.forEach((x) => { if (!want.has(M.norm(x.w))) E.push(`第 ${d} 单元多出大纲以外的词条：${x.w}（${x.where}）`); });
  }
  const seen = new Set();
  all.forEach((x) => { const k = M.norm(x.w); if (seen.has(k)) E.push(`第 ${d} 单元重复词条：${x.w}`); seen.add(k); });

  // 分组
  if (unit.groups.length < 2 || unit.groups.length > 5) W.push(`第 ${d} 单元有 ${unit.groups.length} 个小场景（建议 2–5 个）`);
  unit.groups.forEach((g) => {
    if (CATS[g.icon] !== g.cat) E.push(`第 ${d} 单元「${g.title}」的分类不在列表里：${g.icon} ${g.cat}`);
    if (!g.title) E.push(`第 ${d} 单元有小场景缺少标题`);
    if (!g.tips.length) E.push(`第 ${d} 单元「${g.title}」缺少 tip`);
    if (g.words.length < 3 || g.words.length > 9) W.push(`第 ${d} 单元「${g.title}」有 ${g.words.length} 个词（建议 3–9 个）`);
  });

  // 词条字段
  all.forEach((x) => {
    const at = `${x.w}（${x.where}）`;
    const multi = M.tokens(x.w).length > 1;
    if (!multi && !/^\/.+\/$/.test(x.ipa)) E.push(`音标缺失或格式不对（应为 /.../）：${at}`);
    if (multi && x.ipa && !/^\/.+\/$/.test(x.ipa)) E.push(`音标格式不对（应为 /.../ 或留空）：${at}`);
    if (!POS.test(x.pos)) E.push(`词性写法不对「${x.pos}」：${at}`);
    if (!x.mean || !/[一-龥]/.test(x.mean)) E.push(`缺少中文释义：${at}`);
    if (!x.en || !/[.?!"”)]$/.test(x.en)) E.push(`例句缺失或没有结尾标点：${at}`);
    if (/[一-龥]/.test(x.en)) E.push(`英文例句里有中文：${at}`);
    if (!x.zh || !/[一-龥]/.test(x.zh)) E.push(`例句缺少中文翻译：${at}`);
    if (x.en && !M.find(x.en, x.w, x.pos)) E.push(`例句里找不到词条本身：${at} → ${x.en}`);
  });

  // 对话
  const dl = unit.dialogue;
  const head = dl[0] && dl[0].match(/^#(\d+)\s+(.+?)\s*\|\s*(.+)$/);
  if (!head) E.push(`第 ${d} 单元对话缺少标题行「#${d} 标题 | 场景」`);
  else if (+head[1] !== d) E.push(`第 ${d} 单元对话标题的单元号是 ${head[1]}`);
  if (!dl.some((l) => /^@\s*[^,]+,\s*\S+/.test(l))) E.push(`第 ${d} 单元对话缺少角色行「@ 名字, 名字」`);
  const lines = dl.filter((l) => /^[AB]:/.test(l));
  const acts = dl.filter((l) => l.startsWith('~')).length;
  const pats = dl.filter((l) => l.startsWith('*'));
  if (lines.length < 16 || lines.length > 34) W.push(`第 ${d} 单元对话有 ${lines.length} 句台词（建议 18–28 句）`);
  if (acts < 1) E.push(`第 ${d} 单元对话至少需要 1 个「~ 幕标题」（共 2 幕以上）`);
  if (pats.length < 3 || pats.length > 6) W.push(`第 ${d} 单元有 ${pats.length} 个句型（建议 3–5 个）`);
  pats.forEach((p) => { if (cut(p.slice(1)).length !== 4) E.push(`第 ${d} 单元句型应有 4 个字段：${p}`); });
  if (!dl.some((l) => l.startsWith('!'))) E.push(`第 ${d} 单元对话缺少记忆画面「! ...」`);
  dl.forEach((l) => {
    if (/^(#|@|~|\*|!)/.test(l)) return;
    if (!/^[AB]:/.test(l)) { E.push(`第 ${d} 单元对话无法识别：${l}`); return; }
    const [en, zh] = cut(l.slice(2));
    if (!zh || !/[一-龥]/.test(zh)) E.push(`第 ${d} 单元台词缺少中文：${l}`);
    if ((en.match(/\{/g) || []).length !== (en.match(/\}/g) || []).length) E.push(`第 ${d} 单元台词花括号不配对：${l}`);
    if (/[一-龥]/.test(en)) E.push(`第 ${d} 单元英文台词里有中文：${l}`);
  });
  const script = lines.map((l) => cut(l.slice(2))[0].replace(/[{}]/g, '')).join('\n');
  const used = new Set(M.markAll(script, all).map((h) => h.term));
  const missing = all.filter((x) => !used.has(x.w)).map((x) => x.w);
  if (missing.length) E.push(`第 ${d} 单元对话里没用到：${missing.join('、')}`);
  return { E, W };
}

// ---------------- 主流程 ----------------
const files = fs.existsSync(UNIT_DIR) ? fs.readdirSync(UNIT_DIR).filter((f) => /^u\d{3}\.txt$/.test(f)).sort() : [];
const units = [];
let errCount = 0;
let warnCount = 0;
for (const f of files) {
  const n = +f.slice(1, 4);
  const file = path.join(UNIT_DIR, f);
  const { unit, errors } = parseUnit(file);
  units.push(unit);
  if (n < FROM || n > TO) continue;
  const { E, W } = checkUnit(unit, file);
  [...errors, ...E].forEach((e) => console.log('❌ ' + e));
  W.forEach((w) => console.log('⚠️  ' + w));
  errCount += errors.length + E.length;
  warnCount += W.length;
}
// 跨单元重复
const owner = new Map();
units.forEach((u) => u.groups.forEach((g) => g.words.forEach((x) => {
  const k = M.norm(x.w);
  if (owner.has(k) && owner.get(k) !== u.d) { console.log(`❌ 词条重复：${x.w}（第 ${owner.get(k)} 和第 ${u.d} 单元）`); errCount++; }
  else owner.set(k, u.d);
})));
const inRange = units.filter((u) => u.d >= FROM && u.d <= TO);
console.log(`\n校验了 ${inRange.length} 个单元，${inRange.reduce((a, u) => a + u.groups.reduce((b, g) => b + g.words.length, 0), 0)} 个词条：${errCount} 个错误，${warnCount} 个提醒。`);

if (CHECK_ONLY) process.exit(errCount ? 1 : 0);
if (errCount) { console.log('有错误，没有生成文件。'); process.exit(1); }
const missingUnits = Object.keys(syllabus).map(Number).filter((n) => !units.some((u) => u.d === n));
if (missingUnits.length && !args.includes('--partial')) { console.log(`还缺这些单元：${missingUnits.join(', ')}，没有生成文件。`); process.exit(1); }

// ---------------- 生成 js/data.js ----------------
units.sort((a, b) => a.d - b.d);
const WB = { version: new Date().toISOString(), stages: [], days: [], groups: [], words: [], removed: [], affixes: [], intro: {} };
units.forEach((u) => {
  const st = STAGES.find((s) => u.d >= s.from && u.d <= s.to);
  const day = { d: u.d, s: st.id, n: 0, title: syllabus[u.d].title, groups: [] };
  u.groups.forEach((g) => {
    const gid = WB.groups.length;
    const ids = g.words.map((x) => {
      WB.words.push([x.w, x.ipa, x.pos, x.mean, x.note, x.en, x.zh, M.tokens(x.w).length > 1 ? 1 : 0, gid]);
      return WB.words.length - 1;
    });
    WB.groups.push({ id: gid, d: u.d, icon: g.icon, cat: g.cat, title: g.title, tips: g.tips, fams: g.fams, words: ids });
    day.groups.push(gid);
    day.n += ids.length;
  });
  WB.days.push(day);
});
WB.stages = STAGES.filter((s) => WB.days.some((d) => d.s === s.id)).map((s) => ({ id: s.id, name: s.name, desc: s.desc, days: WB.days.filter((d) => d.s === s.id).map((d) => d.d) }));
WB.affixes = [
  ['re-', '再、重新', 'refactor, rebase, redeploy'], ['un-', '不、取消', 'unblock, undefined, unmute'], ['de-', '去掉、反向', 'deprecate, decouple, debug'],
  ['dis-', '不、分开', 'disagree, disconnect'], ['over-', '过度', 'overengineering, overestimate, overpromise'], ['under-', '不足', 'underestimate, underdeliver'],
  ['pre-', '预先', 'prerequisite, preview'], ['multi-', '多', 'multisig, multichain'], ['de- / decentral-', '去中心', 'decentralized, DeFi'],
  ['-able / -ible', '能…的', 'maintainable, scalable, upgradeable'], ['-tion / -sion', '变名词', 'deployment → migration, decision'], ['-ment', '变名词', 'deployment, requirement'],
  ['-er / -or', '做…的人/物', 'reviewer, validator, contributor'], ['-ize', '变动词', 'optimize, prioritize, sanitize'], ['-less', '没有…的', 'serverless, trustless, gasless'],
  ['-ity', '变名词（性质）', 'scalability, liquidity, availability'],
];
WB.intro = {
  design: [
    '按职业需求重新编写：不是通用词表，而是一名转型 Web3、想接海外远程工作和自由职业的资深 Web 开发者，每天开会、写消息、看代码、谈客户时真正会用到的词和短语。',
    '四个阶段循序渐进：职场基础（能开口）→ 开发协作（跟得上技术讨论）→ Web3（懂行业、能讲清楚）→ 求职与接单（能拿到工作、谈下价钱）。',
    '短语和单词一样重要：on the same page、circle back、keep someone posted、give or take……母语者开会时大量使用这类固定说法，所以它们和单词一起作为词条来背。',
    '每个单元一段情景对话：站会、Code Review、事故复盘、客户沟通、面试……单元里的每个词条都在对话里用到，台词是母语同事真实会说的话，不是课本腔。',
    '💡 提示里写的是「怎么用」：常见搭配、容易说错的中式英语、正式和口语的区别、发音提醒，而不只是中文意思。',
    '例句都和工作有关：Slack 消息、PR 描述、会议发言、邮件、面试回答，可以直接拿去用。',
  ],
  howto: [
    '先看 💡 提示，知道这个词在什么场合用。',
    '点 🔊 听发音，看着音标大声读 3 遍。',
    '例句跟读 2 遍：听一句、暂停、模仿语调。',
    '练对话：先通读，再遮住英文看中文说英文，最后选一个角色跟读演一遍。',
    '测一测：拼写和听写最能检验是不是真的会。',
  ],
  advice: '每天 1 个单元（约 17 个词条 + 1 段对话），大约 40–60 分钟，3 个月学完。宁可慢一点，也要把对话真正说出口。',
};
const header = `/* 单词数据：由 tools/build.js 根据 content/units/*.txt 生成，不要手工修改（${WB.words.length} 个词条 · ${WB.days.length} 个单元） */\n`;
fs.writeFileSync(path.join(ROOT, 'js', 'data.js'), header + 'window.WORDBOOK = ' + JSON.stringify(WB) + ';\n');

// ---------------- 生成 js/dialogue-text.js ----------------
const esc = (s) => s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
const dlg = units.map((u) => u.dialogue.join('\n')).join('\n');
fs.writeFileSync(path.join(ROOT, 'js', 'dialogue-text.js'),
  '/* 情景对话文本：由 tools/build.js 根据 content/units/*.txt 生成，不要手工修改。格式说明见 js/dialogue-data.js */\n'
  + 'window.DIALOGUE_TEXT = [`\n' + esc(dlg) + '\n`];\n');
console.log(`已生成 js/data.js（${WB.words.length} 个词条，${WB.days.length} 个单元）和 js/dialogue-text.js。`);
