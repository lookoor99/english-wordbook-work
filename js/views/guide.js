/* 学习方法 / 使用说明 */
(function () {
  'use strict';
  const App = window.App;
  const { esc, store } = App;
  App.views = App.views || {};

  // 每个阶段学完后要达成的「能做到」目标
  const MILESTONES = [
    '能用 30 秒介绍自己；开会听不懂时敢开口请对方重复；能用英文发 Slack 消息、约会议、请假。',
    '能在站会上用 3 句话说清进度；能用英文写 commit message、PR 描述和 Code Review 评论；能描述一个 bug 的复现步骤。',
    '能用英文讲清楚钱包、Gas、合约、DeFi 是怎么回事；能看懂审计报告和 Discord 里的讨论；能给不懂技术的客户解释 Web3。',
    '能完成一次英文模拟面试（自我介绍 + STAR 故事 + 边写代码边讲）；能写一份 Upwork 提案；能在电话里报价、谈范围、说“不”。',
  ];

  const AI_PROMPT = `You are my English speaking partner. I'm a senior web developer from China moving into Web3, and my English is at a beginner level.
Let's role-play: you are my [teammate / tech lead / client / interviewer], and the scene is [a daily standup / a code review call / a discovery call / a job interview].
Rules: use simple, natural English; ask me one question at a time; after each of my answers, first reply naturally, then show "Better way to say it:" with a more natural version of my sentence.`;

  App.views.guide = {
    title: '学习方法',
    render(el) {
      const WB = App.WB;
      const st = store.settings();
      const p = store.plan();
      const per = p.per;
      let acc = 0;
      const rows = WB.stages.map((s, i) => {
        const from = acc + 1;
        acc += s.days.length;
        const words = s.days.reduce((a, d) => a + App.DAY_MAP[d].n, 0);
        return `<tr><td class="nowrap">第 ${Math.ceil(from / per)}–${Math.ceil(acc / per)} 天</td>
          <td><b>${esc(s.name)}</b>（第 ${s.days[0]}–${s.days[s.days.length - 1]} 单元，${words} 个词条）<br><span class="small muted">${esc(s.desc)}</span></td>
          <td class="small">${esc(MILESTONES[i] || '')}</td></tr>`;
      }).join('');

      el.innerHTML = `
        <div class="card">
          <h1>📖 这套词书是为谁写的、怎么用</h1>
          <p>为一名<b>转型 Web3、想接海外远程工作 / 自由职业的资深 Web 开发者</b>编写，共 <b>${WB.days.length}</b> 个单元、<b>${App.WORDS.length}</b> 个词条（其中 ${App.WORDS.filter((w) => w.isPhrase).length} 个是固定短语），每个单元配一段工作场景对话。</p>
          <div class="tip-box">
            <b>目标不是“认识单词”，而是“开口能用”。</b>你技术词汇的阅读已经不差，真正卡住的是：开会听不懂、想说说不出、写出来是中式英语。
            所以每个词条都放在真实的工作句子里，每个单元都有一段可以照着演的对话。<b>每天 1 个单元，3 个月走完从“能开口”到“能接单”的全过程。</b>
          </div>
        </div>

        <div class="card">
          <h2>🗺️ 路线图（当前设置：每天 ${per} 个单元）</h2>
          <div class="table-wrap"><table class="tbl">
            <tr><th>时间</th><th>内容</th><th>学完后应该能做到</th></tr>
            ${rows}
          </table></div>
          <p class="small muted mt">可以在 <a href="#/settings">设置</a> 里修改开始日期和每天单元数。工作忙的时候宁可放慢，也不要跳过对话练习。</p>
        </div>

        <div class="card">
          <h2>⏰ 每天 40–60 分钟的流程</h2>
          <ol>
            <li><b>📗 看词条（15 分钟）</b>：在<a href="#/">今日任务</a>里点“开始学”。先读每组的 💡 提示，知道这个词<b>在什么场合用、怎么搭配</b>；每个词条点 🔊 听两遍，大声跟读；例句也读出来。</li>
            <li><b>🎭 练对话（20 分钟）</b>：打开本单元的<a href="#/dialogue">情景对话</a>。① 通读一遍，看懂；② 点“连读”只听不看；③ 选“遮住英文”，看中文说英文；④ 选一个角色，跟着连读把自己的台词说出来。紫色的地道说法要整句背。</li>
            <li><b>✍️ 测一测（10 分钟）</b>：做一轮“混合题型”，重点做<b>拼写和听写</b>。写不出来的词，说的时候也想不起来。</li>
            <li><b>🗣️ 用出来（5–10 分钟）</b>：用当天的词条说一段或写一段和<b>你自己</b>有关的话（见下面的“输出练习”），然后在单元页点“全部标为已学”。</li>
          </ol>
        </div>

        <div class="card">
          <h2>🗣️ 输出练习：把学到的变成你自己的</h2>
          <ul class="plain">
            <li><b>跟读（shadowing）</b>：对话里的每一句都是母语同事的真实说法。听一句、暂停、模仿语调和节奏。语速可以在<a href="#/settings">设置</a>里调慢，熟了再调快。</li>
            <li><b>每天写一条英文站会消息</b>（3 句就够）：<br><code>Yesterday: I fixed the wallet connection bug. Today: I'm working on the swap page. Blockers: none for now.</code></li>
            <li><b>工作里“顺手”用英文</b>：git commit、PR 描述、代码注释、给自己的 TODO 都用英文写。第 37 单元有 PR 描述模板。</li>
            <li><b>每周录一次音</b>：用 1 分钟介绍你本周做的事，回放听自己哪里卡住，下周再录一次对比。</li>
            <li><b>不要追求完美</b>：海外团队一半人不是母语者，对方听懂就是成功。先求“说出来”，再求“说得好”。</li>
          </ul>
        </div>

        <div class="card">
          <h2>🤖 和 AI 做角色扮演</h2>
          <p class="small">每个对话页都有“复制给 AI 陪练”。也可以复制下面这段提示词，把方括号里的内容换成当天单元的场景，用语音模式练效果最好：</p>
          <pre class="small" style="white-space:pre-wrap;background:var(--panel-2);padding:10px;border-radius:8px">${esc(AI_PROMPT)}</pre>
          <button class="btn sm" id="copyPrompt">📋 复制提示词</button>
        </div>

        <div class="card">
          <h2>🆘 会议救命句（先背这几句）</h2>
          <div class="table-wrap"><table class="tbl">
            ${[
              ['Sorry, could you say that again?', '不好意思，能再说一遍吗？'],
              ['Sorry, you broke up a bit. Could you repeat the last part?', '你刚才声音断了，能重复一下最后那部分吗？'],
              ['Just to make sure I understand, you mean ...?', '我确认一下我理解对了，你的意思是……？'],
              ['Could you type that in the chat?', '能把那个打在聊天框里吗？'],
              ['Let me think about it and get back to you.', '我想一下，晚点回复你。'],
              ['Can we take this offline?', '这个我们会后单独聊吧？'],
              ['Quick update from my side: ...', '我这边简单同步一下：……'],
              ["I don't have anything else. Back to you.", '我这边没别的了，交给你。'],
            ].map(([en, zh]) => `<tr><td><a href="javascript:void 0" data-speak="${esc(en)}">${esc(en)}</a></td><td class="small">${esc(zh)}</td></tr>`).join('')}
          </table></div>
        </div>

        <div class="card">
          <h2>✅ 已学、⭐ 收藏和 ❌ 错题</h2>
          <ul class="plain">
            <li><b>已学</b>：点词条旁边的 ✓，或在单元页一次标记整个单元；测试答对的词条也会自动算已学。</li>
            <li><b>收藏</b>：点 ☆ 收藏想重点记的词条，在<a href="#/words/star">词库 → 收藏</a>里查看，也可以只测收藏的词条。</li>
            <li><b>错题</b>：测试做错的词条会进入<a href="#/words/err">错题本</a>，再次答对就会减掉。</li>
            <li><b>💬 短语</b>：标了 💬 的是固定短语（如 on the same page、circle back），要整体记，拼写题里空格也算。</li>
          </ul>
        </div>

        <div class="card">
          <h2>📐 这套内容是怎么设计的</h2>
          <ol>${WB.intro.design.map((x) => `<li class="small">${esc(x)}</li>`).join('')}</ol>
        </div>

        <div class="card">
          <h2>🔤 技术英语里常见的前缀 / 后缀</h2>
          <p class="small muted">认识词缀，看到长单词就能猜出意思：de + couple = 解耦，trust + less = 不需要信任的。</p>
          <div class="table-wrap"><table class="tbl">
            <tr><th>前缀 / 后缀</th><th>意思 / 作用</th><th>例子</th></tr>
            ${WB.affixes.map((a) => `<tr><td><b>${esc(a[0])}</b></td><td>${esc(a[1])}</td><td>${esc(a[2]).split(', ').map((x) => `<a href="javascript:void 0" data-speak="${esc(x)}">${esc(x)}</a>`).join(', ')}</td></tr>`).join('')}
          </table></div>
        </div>

        <div class="card">
          <h2>⌨️ 快捷键</h2>
          <div class="table-wrap"><table class="tbl">
            <tr><th>页面</th><th>按键</th><th>作用</th></tr>
            <tr><td>测试</td><td><span class="kbd">1</span>–<span class="kbd">4</span></td><td>选择选项</td></tr>
            <tr><td></td><td><span class="kbd">Enter</span></td><td>提交 / 下一题</td></tr>
          </table></div>
        </div>
        <p class="center small muted">当前计划：从 ${esc(st.startDate)} 开始，每天 ${per} 个单元，预计 ${p.planEnd} 完成。Let's get started! 💪</p>`;

      el.querySelector('#copyPrompt').addEventListener('click', async () => {
        App.toast((await App.copyText(AI_PROMPT)) ? '已复制，粘贴给 AI 就能开始练' : '复制失败，请手动选择文字复制');
      });
    },
  };
})();
