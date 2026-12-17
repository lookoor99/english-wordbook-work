/* 情景对话文本：由 tools/build.js 根据 content/units/*.txt 生成，不要手工修改。格式说明见 js/dialogue-data.js */
window.DIALOGUE_TEXT = [`
#1 新团队的第一次视频会 | 你刚加入一个总部在柏林的远程团队，经理 Sarah 在周会开头请你做自我介绍。
@ Sarah, Kevin
A: Okay, before we {jump in}, I'd like to {introduce} someone. Kevin {joined} us this week. Kevin, {do you want to say hi}? | 好，开始之前我想介绍一个人。Kevin 这周加入了我们。Kevin，要不要跟大家打个招呼？
B: Sure. Hi everyone, I'm Kevin. {Nice to meet you} all! | 好的。大家好，我是 Kevin。很高兴认识大家！
A: {Great to have you here}. So, where are you based? | 欢迎欢迎。你在哪个城市？
B: I'm {based in} Hangzhou, China, so it's evening for me right now. | 我在中国杭州，所以我这边现在是晚上。
A: Thanks for staying late! Can you tell us {a bit about} your {background}? | 谢谢你这么晚还在！能简单说说你的背景吗？
B: Of course. I've been a web {developer} for about twelve years, mostly {frontend} and {backend} work with JavaScript and Java. | 当然。我做了大概十二年 Web 开发，主要用 JavaScript 和 Java 做前端和后端。
A: So you're basically {full-stack}. | 所以你基本上是全栈。
B: Yeah, {pretty much}. I {specialize in} dashboards and internal tools, you know, complex forms and lots of data. | 对，差不多。我擅长做仪表盘和内部工具，就是那种复杂表单、数据量很大的。
A: That's exactly what we need. Do you have any {experience} with Web3? | 这正是我们需要的。你有 Web3 方面的经验吗？
B: A little. I'm {currently} learning Solidity, and I built a small NFT project {on the side}. | 有一点。我目前在学 Solidity，业余时间做过一个小的 NFT 项目。
~ 说说新角色
A: Nice. So, {just so everyone knows}, Kevin's {role} is senior frontend {engineer}. | 不错。跟大家说一下，Kevin 的职位是高级前端工程师。
B: Right. I'll {be responsible for} the wallet connection flow and the new trading page. | 对。我会负责钱包连接流程和新的交易页面。
A: And you'll {work on} it with Marco, our backend lead. He's in Lisbon, but he's {super easy to work with}. | 你会和我们的后端负责人 Marco 一起做。他在里斯本，不过特别好合作。
B: Great. Who should I {talk to} if I have questions about the API? | 好的。如果我对 API 有疑问，应该找谁？
A: Marco, or any of your {colleagues} in the dev channel. {Nobody bites}! | 找 Marco，或者在 dev 频道里问任何同事都行。没人会咬你的！
B: Ha, good to know. {Just a heads-up}, my English is still {a work in progress}, so {feel free to} correct me. | 哈，那就好。先提个醒，我的英语还在练，所以随时可以纠正我。
A: {Don't worry about it}. Your English is great. And honestly, half of us aren't native speakers either. | 别担心，你的英语很好。说实话，我们一半人也不是母语者。
~ 会议收尾
A: Okay, anything else you want to share? Hobbies, {fun facts}? | 好，还有什么想分享的吗？爱好、趣事？
B: Hmm, I have a two-year-old daughter, so my hobby is sleeping! | 嗯，我有个两岁的女儿，所以我的爱好是睡觉！
A: Ha! {Been there}. Welcome again, Kevin. We're really glad you're here. | 哈！我懂。再次欢迎你，Kevin。你能来我们真的很高兴。
B: Thanks, Sarah. I'm really {looking forward to} working with everyone. | 谢谢 Sarah。我真的很期待和大家一起工作。
A: Same here. Okay, {let's get into it}. First thing on the agenda... | 我们也是。好，那我们开始吧。议程第一项……
* I'm based in ..., so ... | 我在……，所以…… | I'm based in Shenzhen, so I'm usually online until 11 p.m. your time. | 我在深圳，所以一般在线到你们那边的晚上 11 点。
* I've been a ... for (about) ... years. | 我做……已经（大约）……年了 | I've been a backend developer for about ten years. | 我做后端开发大约十年了。
* I specialize in ... | 我擅长 / 专攻…… | I specialize in React and data-heavy dashboards. | 我专攻 React 和数据量大的仪表盘。
* I'll be responsible for ... | 我会负责…… | I'll be responsible for the smart contract integration. | 我会负责智能合约的集成。
* I'm really looking forward to + -ing | 我很期待…… | I'm really looking forward to meeting you all in person. | 我很期待和大家线下见面。
! 背熟这段 30 秒自我介绍，每次进新团队、见新客户都能用：Hi, I'm Kevin. Nice to meet you all. I'm based in Hangzhou. My background is in e-commerce, and I have twelve years of experience as a full-stack developer. I specialize in dashboards. I'm currently learning Web3. In my new role, I'll be responsible for the trading page. I'm looking forward to working with you!
#2 定下跨时区的工作时间 | Mei 在深圳，刚加入一家总部在多伦多的 Web3 钱包公司。入职第二天，工程经理 Daniel 和她一对一，商量两边的在线时间和开会时间。
@ Daniel, Mei
A: Morning, Mei! Oh wait, it's not morning for you, is it? | 早啊 Mei！哦等等，你那边不是早上吧？
B: Ha, no. It's 9 p.m. here. Shenzhen is 13 hours ahead of Toronto right now. | 哈，不是，我这边晚上九点。深圳现在比多伦多快 13 个小时。
A: Right, so I'm 13 hours behind you. Time zones are hard. | 对，所以我比你慢 13 个小时。时区真让人头大。
B: {Tell me about it}. I keep a world clock on my desktop now. | 可不是嘛。我现在电脑桌面上一直挂着世界时钟。
A: Smart. So let's talk about your working hours. When do you usually start? | 聪明。那我们聊聊你的工作时间吧。你一般几点开始？
B: Around 10 a.m. local time. I'm not really an {early bird}. | 本地时间上午 10 点左右。我不太算早起的人。
A: Ha, me neither. And when do you usually log off? | 哈，我也不是。那你一般几点下线？
B: Around 7 p.m. But I'm pretty flexible. I can stay online late a few days a week. | 7 点左右。不过我挺灵活的，一周有几天可以晚点下线。
A: Are you sure? I don't want you working late every night. | 你确定吗？我可不想让你天天熬夜。
B: It's fine, honestly. I'm a {night owl} anyway. My brain wakes up after dinner. | 真没事。我本来就是夜猫子，吃完晚饭脑子才醒。
A: {Lucky you}. So 8 a.m. my time is 9 p.m. for you. Is that convenient? | 真羡慕你。那我这边早上 8 点就是你那边晚上 9 点，这个时间方便吗？
B: Yeah, that's totally fine. | 嗯，完全没问题。
~ 定下重叠时间
A: Great. Then our overlap is two hours, from 8 to 10 my time. | 好。那我们的重叠时间就是两个小时，我这边 8 点到 10 点。
B: Got it. I'll keep that window free for meetings and quick questions. | 明白。这段时间我会空出来，专门开会和回答问题。
A: Perfect. Can you add your hours to your Slack profile? In UTC, please. It {saves everyone the math}. | 太好了。你能把工作时间写到 Slack 资料里吗？请用 UTC，这样大家都不用换算了。
B: Sure. I'll write "2:00 to 11:00 UTC, online until 15:00 on meeting days." | 好的。我就写「UTC 2:00 到 11:00，有会的日子在线到 15:00」。
A: Love it. What about weekends? | 很好。那周末呢？
B: I'm usually offline on weekends. But on weekdays, feel free to ping me anytime. | 周末我一般不在线。不过工作日随时可以找我。
A: {Totally fair}. Weekends are sacred. | 完全合理，周末神圣不可侵犯。
~ 发日历邀请
A: Okay, I'll set up a recurring call for Mondays and Thursdays. Let me check my calendar. | 好，我来建一个每周一和周四的固定会议。我看下日历。
B: Thanks. Please send the invite to my work email. My calendar there shows both time zones. | 谢谢。邀请请发到我的工作邮箱，那边的日历会同时显示两个时区。
A: Will do. Oh, one more thing. Our team schedule changes in March because of daylight saving time. | 好的。哦，还有一件事：三月份因为夏令时，我们团队的时间安排会变。
B: Oh right. Then the call will be at 8 p.m. for me, right? | 哦对。那会议在我这边就变成晚上 8 点了，对吧？
A: Exactly. China doesn't change its clocks, so the gap gets one hour smaller. | 没错。中国不调时间，所以时差会少一个小时。
B: Nice, an extra hour of sleep! I'll put a note in my calendar. | 太好了，能多睡一小时！我在日历上记一下。
A: And if you're ever not available, just update your Slack status. {No need to ask}. | 还有，如果你哪天没空，直接改一下 Slack 状态就行，不用专门请示。
B: {Sounds good}. Thanks, Daniel. This really helps. | 好的。谢谢 Daniel，这些真的很有用。
A: Anytime. Now go get some rest. It's late for you! | 随时。快去休息吧，你那边都这么晚了！
* ... is X hours ahead of / behind ... | ……比……快 / 慢 X 小时 | Beijing is eight hours ahead of London in winter. | 冬天北京比伦敦快八个小时。
* My working hours are ... to ... (my local time). | 我的工作时间是……到……（我这边时间） | My working hours are 9 a.m. to 6 p.m. my local time, Monday to Friday. | 我的工作时间是我这边时间周一到周五上午 9 点到下午 6 点。
* Is ... convenient for you? | ……这个时间你方便吗？ | Is 9 p.m. my time convenient for you, or is that too early? | 我这边晚上 9 点你方便吗？还是对你来说太早了？
* I'm usually online until ... | 我一般在线到…… | I'm usually online until 11 p.m. on Tuesdays and Thursdays. | 周二和周四我一般在线到晚上 11 点。
* If I'm not available, ... | 如果我不在线 / 没空，…… | If I'm not available, just leave a message and I'll reply first thing in the morning. | 如果我不在，直接留言就行，我早上第一时间回复。
! 写进 Slack 个人资料的一段话：I'm based in Shenzhen (UTC+8), 13 hours ahead of Toronto. My working hours are 10 a.m. to 7 p.m. local time on weekdays. I'm flexible and a bit of a night owl, so I'm available for calls until 11 p.m. I'm offline on weekends. Please check my calendar before you send an invite!
#3 约个会，结果改了两次 | 伦敦的产品经理 Priya 在 Slack 上找北京的后端开发 Leo，想约个会聊新 staking 页面的 API，结果时间一改再改。
@ Priya, Leo
A: Hey Leo, {got a minute}? I'd like to set up a quick call about the staking API. | 嗨 Leo，有空吗？我想约个短会聊聊 staking 的 API。
B: Sure. What do you want to cover? | 可以。你想聊哪些？
A: Mainly the response format. And I'd love to catch up on the rewards logic too. | 主要是返回格式。顺便也想了解一下奖励逻辑的最新情况。
B: Okay. Could you send a short agenda? Just so I can prepare. | 好。你能发个简短的议程吗？我好提前准备。
A: {Will do}. How about Wednesday at 9 a.m. London time? | 没问题。周三伦敦时间上午 9 点怎么样？
B: That's 5 p.m. for me. Yeah, that {works for me}. | 那是我这边下午 5 点。可以，我没问题。
A: Great. Any other time slot you'd like to avoid? | 好。还有哪些时间段你想避开吗？
B: Just mornings in Beijing. Anything after 2 p.m. my time is fine. | 北京时间上午就行，我这边下午 2 点以后都可以。
A: Perfect. I'll book 30 minutes and send the invite. | 好的，我订 30 分钟，然后发邀请。
~ 撞会了，改时间
B: Hey Priya, sorry. I just realized I'm double-booked on Wednesday. | 嗨 Priya，抱歉，我刚发现周三撞会了。
A: Oh no. What's the other meeting? | 哦不。另一个是什么会？
B: Our sprint demo got moved to the same time. Can we reschedule? | 我们的 sprint demo 被挪到了同一时间。能改个时间吗？
A: {No worries}. Should we push back our meeting by a day? Thursday, same time? | 没事。要不往后推一天？周四同一时间？
B: Thursday's good. Or we could postpone it to next week, if it's not urgent. | 周四可以。如果不急的话，推到下周也行。
A: Hmm, I'd rather not. The designer needs the API answers by Friday. | 嗯，最好别。设计师周五之前就要 API 的结论。
B: Got it. {Thursday it is}, then. | 明白，那就定周四。
A: I'll update the invite. Can you confirm once you see it? | 我去改一下邀请。你看到了能确认一下吗？
B: Done. Just accepted it. | 好了，刚接受了。
~ 周四：又迟到了
A: Leo, so sorry, I'm running late. My last call {ran over}. Give me five minutes? | Leo，真不好意思，我要晚一点。上一个会拖堂了。给我五分钟？
B: {No rush}. I'll grab some tea. | 不着急，我去泡杯茶。
A: Thanks. If it takes longer, we can just cancel and do it async. | 谢谢。如果拖太久，我们就取消，改成异步沟通。
B: Let's not cancel. A live sync is faster for this one. | 别取消了，这件事当面对一下更快。
A: Agreed. Okay, I'm here! Sorry again. Let's start with the response format. | 同意。好了，我来了！再次抱歉。我们先从返回格式开始。
B: Sure. I'll share my screen. | 好的，我共享一下屏幕。
* Do you have time for a quick call ...? | 你……有空简单开个会吗？ | Do you have time for a quick call before the standup tomorrow? | 明天站会前你有空简单开个会吗？
* Sorry, I'm double-booked. Can we reschedule to ...? | 抱歉我撞会了，能改到……吗？ | Sorry, I'm double-booked at 3. Can we reschedule to Friday morning? | 抱歉我 3 点撞会了，能改到周五上午吗？
* Does ... work for you? — That works for me. | ……你方便吗？——我可以。 | Does 4 p.m. my time work for you? | 我这边下午 4 点你方便吗？
* Sorry, I'm running late. Give me ... minutes. | 抱歉我要晚一点，给我……分钟。 | Sorry, I'm running late. Give me ten minutes and I'll be there. | 抱歉我要晚一点，给我十分钟就到。
* Just to confirm, ...? | 确认一下，……？ | Just to confirm, the demo is still on for Thursday? | 确认一下，demo 还是周四吧？
! 改期消息模板，直接复制改一改就能用：Hi Priya, sorry, I just realized I'm double-booked on Wednesday. Can we reschedule? Thursday or Friday works for me, any time slot after 2 p.m. my time. If it's not urgent, we can also postpone it to next week. Just send a new invite and I'll confirm right away.
#4 跟上一个语速很快的技术负责人 | Jun 在成都，第一次和悉尼的技术负责人 Marcus 一对一视频。Marcus 说话快、爱用俚语，网还不太好。
@ Marcus, Jun
A: Okay, so the plan is we move the indexer to... and then the... webhooks... | 好，计划是我们把 indexer 迁到……然后……webhook……
B: Sorry Marcus, {you're breaking up}. I think your connection is bad. | 抱歉 Marcus，你声音断断续续的。我觉得你网不好。
A: Is this better? I just switched to my phone's hotspot. | 现在好点了吗？我刚切到手机热点。
B: Yes, much better. Could you repeat the last part? {I didn't catch it}. | 好多了。最后那部分能再说一遍吗？我没听清。
A: Sure. We need to move the indexer to the new server before Friday. | 好的。我们要在周五之前把 indexer 迁到新服务器上。
B: Got it. And could you speak a bit more slowly? English isn't my first language. | 明白。另外你能说慢一点吗？英语不是我的母语。
A: Oh, of course. {My bad}. I talk way too fast when I'm excited. | 哦，当然。怪我，我一激动就说得特别快。
~ 听不懂的地方
A: So, honestly, the old indexer is a bit of a {dumpster fire}. | 说实话，老的 indexer 简直是一团糟。
B: Sorry, what do you mean by "dumpster fire"? | 抱歉，你说的 dumpster fire 是什么意思？
A: Ha, it means a total mess. It keeps crashing, and nobody wants to touch it. | 哈，就是一团乱麻的意思。它老是崩，谁都不想碰。
B: I see. Just to clarify, you want me to rewrite it? | 明白了。我确认一下，你是想让我重写它？
A: Not exactly. I want you to make it stable first. | 不完全是。我想让你先把它弄稳定。
B: Sorry, I'm a little confused. Can you be more specific about "stable"? | 抱歉，我有点没搞懂。「稳定」能说得具体一点吗？
A: Fair question. Let me rephrase. It shouldn't crash more than once a month. | 问得好。我换个说法：它一个月最多只能崩一次。
B: Okay, that's clear. Can you explain why it crashes? | 好，这下清楚了。你能解释一下它为什么会崩吗？
A: We're not sure. Memory, maybe. For example, last Monday it died after a big NFT mint. | 我们也不确定，可能是内存问题。比如上周一一次大的 NFT mint 之后它就挂了。
B: Okay, I understand. I'll check the logs first. | 好，我明白了。我先看看日志。
A: Great. Are you still following me, or am I too fast again? | 好。你还跟得上吗？还是我又说太快了？
B: {I'm with you}. What's the name of the log tool again? Could you spell it? | 跟得上。那个日志工具叫什么来着？能拼一下吗？
A: Sure. G-R-A-F-A-N-A. Grafana. I'll drop the link in the chat. | 好。G-R-A-F-A-N-A，Grafana。我把链接发到聊天框里。
~ 会议收尾
A: Hmm, I'm hearing an echo. Is that from your side? | 嗯，我这边听到回音了，是你那边的吗？
B: Sorry! It's my laptop speakers. Let me grab my headphones. | 抱歉！是我电脑外放的问题，我去拿耳机。
A: Much better. I'll stay on mute when I'm not talking. My dog barks at everything. | 好多了。我不说话的时候就静音，我家狗见什么叫什么。
B: Ha, okay. Just don't forget to unmute when you need me! | 哈，好的。需要我的时候别忘了开麦就行！
A: {Will do}. Thanks, Jun. You did great today. | 一定。谢谢 Jun，你今天表现很好。
B: Thanks for being patient. I'll send a short summary after the call, {just to make sure} I got everything. | 谢谢你这么有耐心。会后我发个简短的总结，确保我没漏掉什么。
* Sorry, I didn't catch that. Could you ...? | 抱歉没听清，你能……吗？ | Sorry, I didn't catch that. Could you say the number again? | 抱歉没听清，你能再说一遍那个数字吗？
* What do you mean by "..."? | 你说的「……」是什么意思？ | What do you mean by "ship it dark"? | 你说的 ship it dark 是什么意思？
* Just to clarify, ...? | 我确认一下，……？ | Just to clarify, the deadline is Friday my time, not yours? | 我确认一下，截止时间是我这边的周五，不是你那边的？
* Could you be more specific about ...? | 关于……能说得具体一点吗？ | Could you be more specific about the error? What does it say? | 关于那个报错能说具体一点吗？上面写的什么？
* Sorry, you're breaking up. / I think my connection is bad. | 抱歉你声音断断续续的。/ 我这边网好像不好。 | Sorry, I think my connection is bad. Let me rejoin the call. | 抱歉我这边网好像不好，我重新进一下会。
! 听不懂时的「救命五句」，背熟了开会再也不用装懂：Sorry, I didn't catch that. / Could you speak a bit more slowly? / What do you mean by "..."? / Just to clarify, you mean ...? / Could you give me an example?
#5 入职第一周的 Slack 规矩 | Kevin 入职第一周，在 Slack 上问前端负责人 Sofia 一个问题，顺便学到了团队的 Slack 规矩。
@ Kevin, Sofia
A: Hi Sofia! {Quick question}: where should I ask about the design tokens? | 嗨 Sofia！问个小问题：设计 token 的事我该去哪儿问？
B: Hey Kevin! Post it in the #frontend channel. More people will see it there. | 嗨 Kevin！发到 #frontend 频道吧，那边看到的人多。
A: Got it. Should I mention the designer too? | 收到。要不要把设计师也 @ 上？
B: Yes, mention Nora. But please don't ping the whole channel with @here. | 要，@ 一下 Nora。不过别用 @here 把整个频道都叫一遍。
A: Ha, okay. Is @here that bad? | 哈，好的。@here 有那么糟吗？
B: It sends a notification to everyone online. People get annoyed fast. | 它会给所有在线的人发通知，大家很快就烦了。
A: Makes sense. And should I reply in the channel or in a thread? | 有道理。那回复的时候发在频道里还是线程里？
B: Always in a thread. It keeps the channel clean. | 永远放在线程里，这样频道才清爽。
A: {Good to know}. Thanks! | 知道了，谢谢！
~ 消息太多看不过来
A: Sofia, {sorry to DM you again}. I'm getting like 200 messages a day. Is that normal? | Sofia，不好意思又私信你。我一天能收到大概 200 条消息，这正常吗？
B: Ha, yeah. Mute the busy channels, and set a status when you need to focus. | 哈，正常。把热闹的频道静音，要专心的时候设个状态。
A: Like "Heads down, back at 4"? | 比如「埋头干活中，4 点回来」？
B: Exactly. And you don't need to reply to everything. Just react with an emoji. | 对。而且不用每条都回，用表情回应一下就行。
A: So a thumbs-up means "I saw it"? | 所以点赞就表示「我看到了」？
B: Yep. And the eyes emoji means "I'm looking into it." | 对。眼睛表情表示「我在看了」。
~ 下班前的提醒
B: Oh, {heads-up}: the staging server will be down tonight for maintenance. | 哦，提前说一声：staging 服务器今晚要维护，会停掉。
A: Thanks. Do I need to do anything? | 谢谢。我需要做什么吗？
B: No, it's just FYI. But please merge your PR ASAP if you want it in tomorrow's release. | 不用，只是跟你说一声。不过如果你想赶上明天的发版，PR 尽快合进去。
A: Will do. Could you review it before you log off? {Thanks in advance}! | 好的。你下班前能帮我看一下吗？先谢啦！
B: {No worries}. Send me the link. | 没事，把链接发我。
A: Sent! And sorry for all the questions today. | 发了！今天问了这么多问题，不好意思。
B: Don't be. {That's what I'm here for}. | 别这么说，我就是干这个的。
* Quick question: ...? | 问个小问题：……？ | Quick question: which branch should I deploy from? | 问个小问题：我该从哪个分支部署？
* Just a heads-up: ... | 提前说一声：…… | Just a heads-up: the demo moved to 3 p.m. today. | 提前说一声：今天的 demo 改到下午 3 点了。
* Feel free to DM / ping me if ... | 如果……随时私信 / 找我 | Feel free to ping me if the build fails again. | 如果构建再失败，随时找我。
* Sorry for the slow reply. ... | 抱歉回复晚了。…… | Sorry for the slow reply. I was out for lunch. | 抱歉回复晚了，我刚出去吃午饭了。
* Could you ... when you get a chance? Thanks in advance! | 你有空的时候能……吗？先谢了！ | Could you check the contract address when you get a chance? Thanks in advance! | 你有空的时候能核对一下合约地址吗？先谢了！
! 一条完美的 Slack 求助消息，不要只发一个 Hi 干等：Hey team, quick question: the staging deploy keeps failing on my branch. I've already checked the logs and the env vars. Has anyone seen this before? Let's keep the discussion in this thread. Thanks in advance!
#6 卡住了，找同事帮把手 | 前端开发 Nina 被一个交易报错卡了一下午，她在 Slack 上找写合约的 Yuki 帮忙，后来两人开了个短会一起看。
@ Nina, Yuki
A: Hey Yuki, {sorry to bother you}. Can I ask you a favor? | 嗨 Yuki，不好意思打扰一下。能请你帮个忙吗？
B: Sure, what's up? | 当然，怎么了？
A: I've been stuck on this error all afternoon. Would you mind taking a look? | 这个报错卡了我一下午了。你介意帮我看一下吗？
B: {Happy to}. What does it say? | 乐意帮忙。报错写的什么？
A: The deposit transaction keeps failing with "insufficient allowance." I can't figure out why. | 存款交易一直失败，提示「授权额度不足」。我搞不懂为什么。
B: Hmm. Did you try calling approve first? | 嗯，你试过先调用 approve 吗？
A: Approve? No. To be honest, I'm not sure what that does. | approve？没有。说实话，我不太清楚它是干什么的。
B: No worries. Here's a hint: the vault can't move your tokens without permission. | 没事。给你个提示：没有授权，金库合约是动不了你的代币的。
A: Oh! So the user has to approve the vault first? | 哦！所以用户得先授权给金库合约？
B: Exactly. That should {point you in the right direction}. | 对。这样你应该就知道往哪个方向查了。
~ 一起过一遍代码
A: Okay, I added the approve call, but it's still failing. Could you {give me a hand}? | 好，我加了 approve 调用，但还是失败。你能帮我一把吗？
B: No problem. Let's hop on a call and walk through it together. | 没问题。我们开个会一起过一遍吧。
A: Great. I'll send you a Zoom link. | 太好了，我发你一个 Zoom 链接。
B: Okay, share your screen. Let's check the amount you pass to approve. | 好，共享一下屏幕。我们看看你传给 approve 的数额。
A: Here. I approve 100 tokens. | 这里，我授权了 100 个代币。
B: {There it is}. The token has 18 decimals, so you need to convert the amount first. | 找到了。这个代币有 18 位小数，所以你得先把数额换算一下。
A: Oh no. So I approved almost nothing. | 天哪。所以我其实几乎什么都没授权。
B: Ha, yeah. Use parseUnits and you should be fine. | 哈，是的。用 parseUnits 转一下就好了。
A: It works! Thank you so much. I really appreciate it. | 成功了！太谢谢你了，真的很感激。
B: Anytime. Honestly, decimals get everyone at least once. | 随时找我。说真的，每个人都至少栽在小数位上一次。
A: {I owe you one}. {Coffee's on me} if we ever meet in person. | 欠你个人情。要是哪天见面，咖啡我请。
B: Ha, deal. And if the frontend team needs more help, I can help out next week too. | 哈，一言为定。如果前端组还需要帮忙，我下周也可以过去支援。
A: That would be amazing. Thanks again, Yuki! | 那太好了。再次感谢，Yuki！
* I'm stuck on ... I've tried ... | 我卡在……了，已经试过…… | I'm stuck on the wallet connection. I've tried two different RPC URLs. | 我卡在钱包连接上了，已经试了两个不同的 RPC 地址。
* Would you mind + -ing ...? | 你介意……吗？ | Would you mind reviewing my PR before the standup? | 你介意在站会前帮我看下 PR 吗？
* Could you point me in the right direction? | 你能给我指个方向吗？ | I'm new to Foundry. Could you point me in the right direction? | 我刚接触 Foundry，你能给我指个方向吗？
* Happy to help. Let's walk through it together. | 乐意帮忙，我们一起过一遍吧。 | Happy to help. Let's walk through the deploy steps together after lunch. | 乐意帮忙，午饭后我们一起过一遍部署步骤。
* Thanks, I really appreciate it. I owe you one! | 谢谢，真的很感激，欠你个人情！ | You saved my whole afternoon. I really appreciate it. I owe you one! | 你救了我一下午，真的很感激，欠你个人情！
! 求助三步走，一条消息说清楚：Hey Yuki, sorry to bother you. I'm stuck on an "insufficient allowance" error. I've tried checking the balance and the contract address. Would you mind taking a look? Even a hint would help. Thanks, I really appreciate it!
#7 自己写 indexer，还是用现成的？ | 技术负责人 Lena 想自己写一个 indexer，后端开发 Ravi 有不同意见，两人在周会上讨论。
@ Lena, Ravi
A: So my plan is to build our own indexer. We'd have full control over the data. | 我的计划是自己写一个 indexer，这样数据完全在我们手里。
B: I agree that control is important. Actually, can I share a different opinion? | 我同意掌控很重要。不过，我能说说不同的看法吗？
A: Of course, {go for it}. | 当然，你说。
B: My main concern is time. Building a solid indexer could take two months. | 我最担心的是时间。写一个靠谱的 indexer 可能要两个月。
A: That's a {fair point}. But hosted services can get expensive at scale. | 说得有道理。但托管服务规模一大就会很贵。
B: True. However, we only have about five thousand users right now. | 没错。不过我们现在只有大约五千个用户。
A: Hmm, {I see what you mean}. We might be solving a problem we don't have yet. | 嗯，我明白你的意思了。我们可能在解决一个还不存在的问题。
B: Exactly. I'd prefer to start with a hosted subgraph and switch later if we need to. | 没错。我更倾向于先用托管的 subgraph，以后需要了再换。
~ 不同意的地方
A: Hmm, {I have to disagree a little} on "switch later," though. Migrations are always painful. | 嗯，不过「以后再换」这一点我有点不同意。迁移从来都很痛苦。
B: That's valid. It would be really hard if our data model gets messy. | 这个顾虑很合理。如果数据模型变乱了，确实会很难换。
A: Right. So what do you suggest? | 对。那你有什么建议？
B: One alternative is to keep our own database as the source of truth. The subgraph just feeds data into it. | 一个办法是把我们自己的数据库作为唯一数据源，subgraph 只负责往里面喂数据。
A: Interesting. So switching providers later would be easier. | 有意思。这样以后换服务商就容易多了。
B: Yes. Only one small service would need to change. | 对，只需要改一个小服务。
~ 达成折中
A: Okay, that makes sense. Here's my suggestion: we use the hosted service for now, but we {plan for an exit}. | 好，有道理。我的建议是：现在先用托管服务，但提前留好退路。
B: Sounds like a good compromise. | 听起来是个不错的折中。
A: And we review the costs again when we hit fifty thousand users. | 等用户到了五万，我们再重新评估一次成本。
B: Deal. So, just to make sure we're {on the same page}: hosted subgraph now, our own database, and a cost review at fifty thousand. | 成交。那确认一下我们想法一致：现在用托管 subgraph，用我们自己的数据库，用户到五万时评估成本。
A: {You got it}. Can you write that up in the design doc? | 完全正确。你能把这些写进设计文档吗？
B: Sure. I'll have it ready by Thursday. | 好的，周四前写好。
A: Thanks, Ravi. And I really like that you pushed back on this. | 谢谢 Ravi。我很欣赏你在这件事上提出了反对意见。
B: Thanks for being {open to it}. | 也谢谢你愿意听。
* That's a fair point, but ... | 你说得有道理，不过…… | That's a fair point, but our users are mostly on mobile. | 你说得有道理，不过我们的用户大多用手机。
* I see what you mean. However, ... | 我明白你的意思。不过…… | I see what you mean. However, the audit has to come first. | 我明白你的意思。不过审计必须放在前面。
* My main concern is ... | 我最担心的是…… | My main concern is the gas cost on mainnet. | 我最担心的是主网上的 gas 成本。
* One alternative is to ... | 另一个办法是…… | One alternative is to move the heavy logic off-chain. | 另一个办法是把重的逻辑放到链下。
* Just to make sure we're on the same page: ... | 确认一下我们想法一致：…… | Just to make sure we're on the same page: we ship on Monday, and the dark mode waits. | 确认一下我们想法一致：周一上线，暗黑模式往后放。
! 开会反对别人的「三明治」说法：先肯定，再说顾虑，最后给方案。That's a fair point, and I agree that control is important. My main concern is time. One alternative is to start with a hosted service and switch later. Does that make sense?
#8 上线周之后的一对一 | 主网上线刚过去一周，伦敦的工程经理 Aisha 在一对一里问广州的开发 Ming 最近状态怎么样。
@ Aisha, Ming
A: Hey Ming! So, how are you feeling after launch week? | 嗨 Ming！上线这周过完，你感觉怎么样？
B: Honestly? Pretty tired. But also relieved. We made it! | 说实话？挺累的，但也松了口气。我们做到了！
A: Ha, {we sure did}. I know the last two weeks were crazy. | 哈，确实做到了。我知道这两周特别疯狂。
B: Yeah, I was swamped. Bug fixes, audit fixes, late-night calls... | 是啊，我忙得团团转。修 bug、改审计问题、半夜开会……
A: You must've been really stressed. | 你压力肯定很大吧。
B: A bit. The night before launch, I was so nervous I couldn't sleep. | 有一点。上线前一晚我紧张得睡不着。
A: {Totally understandable}. We were all worried about the bridge contract. | 完全能理解。我们都很担心那个跨链桥合约。
B: Right. And when the tests failed at midnight, I got really frustrated. | 对。半夜测试挂了的时候，我真的很烦躁。
A: But you stayed calm on the call. That helped everyone a lot. | 但你在会上一直很冷静，这帮了大家很大的忙。
B: Really? {It didn't feel that way}! | 真的吗？我自己可不觉得！
~ 说说真实的状态
A: Can I ask you something? Do you feel overwhelmed right now? | 我能问你个问题吗？你现在会觉得应付不过来吗？
B: Hmm, a little. I'm still busy with post-launch bugs, and my energy is low. | 嗯，有一点。我还在忙上线后的 bug，精力也不太够。
A: Thanks for being honest. I don't want anyone on this team to get burned out. | 谢谢你说实话。我不希望团队里任何人被累垮。
B: I appreciate that. Maybe I just need to take a break. | 谢谢你。也许我只是需要休息一下。
A: Definitely. Why don't you take Friday off? {You've earned it}. | 当然。你周五休一天吧？这是你应得的。
B: Really? That would be amazing. Thank you. | 真的吗？那太好了，谢谢。
~ 接下来想做什么
A: And {for what it's worth}, I'm really proud of what you built. | 另外，不管怎么说，我真的为你做出来的东西感到骄傲。
B: Thanks, Aisha. {That means a lot}. | 谢谢 Aisha，这对我意义很大。
A: So, what's next for you? Anything you're excited about? | 那接下来呢？有什么你特别期待的吗？
B: Yes! Gas optimization. I feel really motivated to learn it properly. | 有！gas 优化。我很有动力把它好好学一学。
A: Love that. You'd be great at it. | 太好了，你肯定会做得很好。
B: Thanks. I'm not confident with assembly yet, but {I'll get there}. | 谢谢。我对内联汇编还没什么把握，不过我会学会的。
A: You will. Enjoy your long weekend! | 你一定会的。好好享受你的三天周末吧！
* Honestly, I'm feeling a bit ... | 说实话，我感觉有点…… | Honestly, I'm feeling a bit overwhelmed this sprint. | 说实话，这个 sprint 我感觉有点应付不过来。
* I'm swamped with ... this week. | 我这周忙着……，忙不过来 | I'm swamped with client calls this week. Can we talk on Monday? | 我这周客户电话多到忙不过来，我们周一再聊行吗？
* I was so relieved when ... | ……的时候我真是松了口气 | I was so relieved when the tests finally passed. | 测试终于通过的时候，我真是松了口气。
* I'm really proud of ... | 我真的为……感到自豪 | I'm really proud of how the team handled the outage. | 我真的为团队处理故障的方式感到自豪。
* I'm not confident with ... yet, but I'll get there. | 我对……还没把握，不过我会学会的 | I'm not confident with Rust yet, but I'll get there. | 我对 Rust 还没什么把握，不过我会学会的。
! 在一对一里说出真实状态（不要只说 I'm fine）：Honestly, I'm a bit tired. I was swamped during launch week, and I'm still busy with bugs. I'm not burned out yet, but I think I need to take a break. After that, I'm really excited to work on gas optimization.
#9 周一会前的五分钟闲聊 | 周一早上站会还没开始，伦敦的产品经理 Tom 和成都的前端开发 Lily 先进了会，等其他人的时候聊了几句。
@ Tom, Lily
A: Morning, Lily! Well, afternoon for you. {How's it going}? | 早啊 Lily！哦，你那边是下午了。最近怎么样？
B: Not bad, thanks! How about you? | 还不错，谢谢！你呢？
A: Good, good. Just a bit sleepy. {Classic Monday}. | 挺好的，就是有点困。典型的周一。
B: Ha, {I know the feeling}. How's the weather in London? | 哈，我懂。伦敦天气怎么样？
A: Rainy, as usual. It's been grey for like two weeks. | 下雨，老样子。已经阴了快两周了。
B: Oh no. It's really sunny here today. I'll send you some sunshine. | 哦不。我这边今天大太阳，给你寄点阳光过去。
A: Please do! So, how was your weekend? | 求你了！那你周末过得怎么样？
~ 周末干了什么
B: It was a long weekend for me, actually. I took Friday off. | 其实我这周是三天周末，周五请了假。
A: Nice! Did you go anywhere? | 不错！去哪儿玩了吗？
B: Yeah, a short trip to the mountains with some friends. We went hiking. | 嗯，和几个朋友去山里玩了几天，我们去徒步了。
A: {That sounds amazing}. Was it hard? | 听起来太棒了。累吗？
B: Super hard! My legs still hurt. But it was really fun. | 超级累！我腿现在还疼。不过特别好玩。
A: Ha, {I bet}. My weekend was more chill. I mostly stayed home and relaxed. | 哈，想得到。我的周末就悠闲多了，基本在家放松。
B: That sounds nice too. Did you go out at all? | 那也不错。有出门吗？
A: Just on Saturday. I met some old friends at a pub near my place. | 只有周六出去了一下，在家附近的酒吧见了几个老朋友。
B: Fun! Do you hang out with them a lot? | 好玩！你们经常一起玩吗？
A: Maybe once a month. Everyone's too busy with kids now. | 大概一个月一次吧。现在大家都忙着带孩子。
~ 回到正题
A: By the way, what other hobbies do you have? Besides hiking, I mean. | 对了，你还有什么别的爱好？我是说除了徒步。
B: I play badminton, and I'm learning to cook Italian food. | 我打羽毛球，最近还在学做意大利菜。
A: {No way}! You should post your pasta photos in the #random channel. | 真的假的！你应该把你做的意面照片发到 #random 频道。
B: Ha, only if they look good! I'm still practicing my small talk in English, so thanks for chatting. | 哈，做得好看才发！我还在练英文闲聊，谢谢你陪我聊。
A: You're doing great. Anyway, looks like everyone's here. {Let's get started}. | 你说得很好啊。好了，看来人都到齐了，我们开始吧。
* How was your weekend? Do anything fun? | 周末过得怎么样？干了什么好玩的吗？ | Hey Priya, how was your weekend? Do anything fun? | 嗨 Priya，周末怎么样？干了啥好玩的吗？
* It was ... I went ... with ... | 挺……的，我和……去了…… | It was great. I went to a food market with my family. | 挺好的，我和家人去逛了个美食市集。
* That sounds ...! | 听起来……！ | That sounds relaxing! I need a weekend like that. | 听起来好放松！我也需要这样一个周末。
* By the way, ...? | 对了，……？ | By the way, are you joining the team call on Friday? | 对了，你参加周五的团队会吗？
* Anyway, let's ... | 好了，我们…… | Anyway, let's get back to the sprint board. | 好了，我们回到 sprint 看板吧。
! 周一被问 How was your weekend? 的万能回答，「回答 + 一个细节 + 反问」：It was great, thanks! It was a long weekend, so I took a short trip and went hiking with some friends. It was really fun, but my legs still hurt. How about you? Did you do anything fun?
#10 给客户念出仪表盘上的数字 | 自由开发者 Kevin 给迪拜的客户 Omar 做了一个 DeFi 数据仪表盘，在电话里把上个月的关键数据讲给他听。
@ Omar, Kevin
A: Hi Kevin! Could you {walk me through} last month's numbers? | 嗨 Kevin！能带我过一下上个月的数据吗？
B: Sure. I'm sharing my screen now. Can you see the dashboard? | 好的，我现在共享屏幕。你能看到仪表盘吗？
A: Yep, I can see it. | 嗯，看到了。
B: Great. So first, TVL is two point four million dollars. | 好。首先，锁仓量是 240 万美元。
A: Nice. What was it the month before? | 不错。上个月是多少？
B: About one point two million. So it doubled in one month. | 大约 120 万。所以一个月翻了一倍。
A: Wow, {that's huge}. How many users do we have now? | 哇，这涨得太多了。我们现在有多少用户？
B: Twelve thousand five hundred active wallets, roughly. | 活跃钱包大约一万两千五百个。
A: Hmm, I'll need the exact number for investors. | 嗯，给投资人的话我需要准确数字。
B: No problem. It's twelve thousand five hundred and forty-two. I'll put it in the report. | 没问题，是一万两千五百四十二个。我会写进报告里。
~ 比例和平均值
A: Great. What percent of users came back after the first week? | 好。第一周之后有百分之多少的用户回来了？
B: About thirty-five percent. And half of all users are from Asia. | 大约百分之三十五。另外一半的用户来自亚洲。
A: Interesting. What's the average deposit? | 有意思。平均存款是多少？
B: Around eight hundred dollars. But {keep in mind}, a few whales push that number up. | 八百美元左右。不过要注意，有几个大户把这个数拉高了。
A: Ah, right. The big wallets. | 哦对，那几个大钱包。
B: Exactly. {In total}, the protocol earned forty-one thousand dollars in fees. | 没错。总的来说，协议一共赚了四万一千美元的手续费。
A: And a quarter of that went to stakers, right? | 其中四分之一给了质押者，对吧？
B: Yes. That's ten thousand two hundred and fifty dollars. | 对，就是一万零二百五十美元。
~ 小心小数点
A: Oh, one thing. The token price says zero point zero zero three. Is that right? | 哦，有个问题。代币价格显示的是 0.003，这对吗？
B: {Good catch}. That's a decimal bug. It should be zero point zero three. | 发现得好。是小数点的 bug，应该是 0.03。
A: And the volume card says forty-five thousand. I think it's missing some digits. | 还有交易量卡片上写的是四万五千，我觉得少了几位数。
B: You're right. It should be forty-five million. The card can't fit big numbers yet. | 你说得对，应该是四千五百万。那个卡片现在还放不下大数字。
A: Ha, please fix that. We're aiming for one billion in volume someday! | 哈，快修一下。我们的目标可是有一天交易量做到十亿！
B: Ha, {I like the ambition}. The fix will take two hours at most. | 哈，我喜欢这个野心。修这个最多两个小时。
A: Perfect. Can you also add a forecast for next month? Just approximately. | 很好。你能再加一个下个月的预测吗？大概就行。
B: Sure. If the trend holds, we'll reach at least three million in TVL. | 好的。如果趋势保持，锁仓量至少能到三百万。
A: {Fingers crossed}. Thanks, Kevin! | 祈祷吧。谢谢 Kevin！
* It's about ..., up from ... | 大约是……，比之前的……涨了 | Our TVL is about two million, up from one point five million last month. | 我们的锁仓量大约两百万，上个月是一百五十万。
* About ... percent of ... | 大约百分之……的…… | About sixty percent of our users connect with MetaMask. | 大约百分之六十的用户用 MetaMask 连接。
* ... doubled in ... | ……在……之内翻了一倍 | Our daily transactions doubled in two weeks. | 我们的日交易量两周内翻了一倍。
* It'll take at least ..., at most ... | 至少要……，最多…… | It'll take at least three days, at most a week. | 至少要三天，最多一周。
* In total, ... | 总共…… | In total, we spent four thousand dollars on the audit. | 审计我们总共花了四千美元。
! 「万」和「亿」换算口诀：1 万 = ten thousand，10 万 = one hundred thousand，100 万 = one million，1000 万 = ten million，1 亿 = one hundred million，10 亿 = one billion。汇报模板：TVL is roughly 2.4 million dollars, double last month. In total, we earned 41 thousand dollars in fees, and a quarter of that went to stakers.
#11 这个功能什么时候能好？ | NFT 市场项目的项目经理 Rachel 在 Slack 语音里问厦门的开发 Hao 版税功能的进度，下周就要给合作方做演示了。
@ Rachel, Hao
A: Hey Hao, {got a sec}? I need a quick update on the royalty feature. | 嗨 Hao，有空吗？我想快速了解一下版税功能的进度。
B: Sure. So far, the contract part is done and tested. | 好的。到目前为止，合约部分已经写完并测试过了。
A: Great! What's the ETA for the frontend? | 太好了！前端预计什么时候好？
B: I'm aiming for Thursday. By the end of Thursday, my time. | 我的目标是周四，我这边周四结束前。
A: Okay. {Just so you know}, the deadline for the partner demo is next Tuesday. | 好。跟你说一下，给合作方演示的截止时间是下周二。
B: Got it. That should be fine. Is the demo date fixed? | 明白，应该没问题。演示日期定死了吗？
A: Yeah, it's {set in stone}. They booked it weeks in advance. | 嗯，板上钉钉了。他们好几周前就约好了。
B: Okay. One thing, though. The audit report is still overdue. | 好。不过有一件事：审计报告还没交，已经过期了。
A: Oh, really? It was due last Friday, right? | 啊，真的吗？应该是上周五交的吧？
B: Yeah. The auditors said they'd send it soon, but nothing yet. | 对。审计方说很快就发，但到现在还没有。
~ 处理延误
A: Hmm. I'll email them right away. | 嗯，我马上给他们发邮件。
B: Thanks. Meanwhile, I'll keep working on the UI. | 谢谢。这期间我继续做界面。
A: Did they give you any timeline at all? | 他们有没有给过任何时间表？
B: They recently said "early next week." Which isn't great. | 他们最近说「下周初」。这可不太妙。
A: Not great at all. We can't launch without it, but we can still demo on testnet. | 确实不妙。没有审计报告不能上线，不过我们还是可以在测试网上演示。
B: True. The demo doesn't need the audit. Only the mainnet launch does. | 对。演示不需要审计，只有主网上线才需要。
A: Exactly. So the upcoming demo is safe. The launch might slip a little. | 没错。所以接下来的演示没问题，上线可能会往后拖一点。
B: Makes sense. Should I tell the partner? | 有道理。要我去跟合作方说吗？
A: No, {leave that to me}. Can you send me a short status note by EOD? | 不用，交给我。你能在今天下班前发我一个简短的进度说明吗？
B: Sure. I'll send it later today. | 好的，我今天晚些时候发你。
A: Actually, could you send it a bit earlier? I'm offline after 5. | 其实能早一点发吗？我 5 点以后就下线了。
B: No problem. You'll have it by 3 your time. | 没问题，你那边 3 点之前给你。
~ 收尾
A: Thanks. And honestly, great work on the contract. You've been on time with everything. | 谢谢。说真的，合约做得很好，你每件事都很准时。
B: Thanks! We'll get there eventually. Hopefully before the auditors do, ha. | 谢谢！我们最终会搞定的。希望比审计方快，哈。
A: Ha! Okay, {talk later}. | 哈！好，回头聊。
* What's the ETA on ...? — ETA is ... | ……预计什么时候好？——预计…… | What's the ETA on the new API? — ETA is Wednesday, my time. | 新 API 预计什么时候好？——预计我这边周三。
* I'll have ... ready by the end of ... | 我会在……结束前把……准备好 | I'll have the test report ready by the end of the day. | 今天下班前我会把测试报告准备好。
* ... was due ..., and it's now ... overdue. | ……本该在……交，现在已经逾期…… | The invoice was due last Monday, and it's now a week overdue. | 发票本该上周一付，现在已经逾期一周了。
* So far, ... | 到目前为止，…… | So far, the contract is done and the tests are passing. | 到目前为止，合约写完了，测试也都通过了。
* I'll ... right away. Meanwhile, ... | 我马上……。这期间，…… | I'll ping the auditors right away. Meanwhile, let's keep testing on testnet. | 我马上联系审计方。这期间我们继续在测试网上测试。
! 一段可以直接背的进度汇报：So far, the contract part is done and tested. My ETA for the frontend is Thursday, by the end of the day my time. The audit report is overdue, so I'll follow up right away. Meanwhile, I'll keep working on the UI so we can hit the deadline.
#12 演示前一天的进度同步 | 客户演示定在明天。技术负责人 Daniel 和前端开发 Aisha 开了个 15 分钟的 Zoom，对一下还剩什么、谁来做。
@ Daniel, Aisha
A: Hey Aisha, {thanks for jumping on}. Can you give me a quick update on the dashboard? | 嘿 Aisha，谢谢你上线。能简单同步一下仪表盘的进度吗？
B: Sure. I managed to finish the charts yesterday. Today I'm focusing on the filters. | 好。图表昨天总算做完了。今天在弄筛选功能。
A: Nice. Will the filters be ready for tomorrow's demo? | 不错。筛选明天演示之前能好吗？
B: Mostly. I'm still waiting for the new API from Marco. | 基本可以。我还在等 Marco 的新接口。
A: Got it. The client requires date filters, so that one is a must. | 明白。客户要求必须有日期筛选，这个一定得有。
B: I know. If Marco can provide a mock response today, I can continue without him. | 我知道。如果 Marco 今天能给我一份 mock 的返回数据，我不用等他也能接着做。
A: {Good call}. I'll ask him right now. | 好主意，我现在就去找他。
~ 谁来准备演示
A: Okay, next thing. Who's going to prepare the demo? | 好，下一件事。演示谁来准备？
B: I can handle it. Should I include the mobile view too? | 我来吧。手机端的界面要不要也放进去？
A: Yes, please. They asked about mobile support last week. | 要的。他们上周问过支不支持手机端。
B: Okay. I'll share my screen and walk them through it. | 好。那我共享屏幕，带他们过一遍。
A: Perfect. Do you need anything from me? | 完美。你需要我这边配合什么吗？
B: Just one thing. Can you take the questions about the timeline? I'm not sure what to promise. | 就一件事。时间线的问题能不能你来回答？我不确定能承诺到什么程度。
A: {Sure thing}. I'll take those. | 没问题，那些我来接。
~ 什么时候能交付
A: So when do you think we can deliver the full version? | 那你觉得完整版大概什么时候能交付？
B: If the API is ready today, I can have everything complete by Friday. | 如果接口今天能好，周五前我能全部做完。
A: Great. Let's say Friday internally, but I'll tell the client early next week, {just to be safe}. | 好。内部就定周五，但跟客户说下周初，留点余地。
B: Smart. {Better safe than sorry}. | 聪明。稳一点总没错。
A: Exactly. Okay, {I'll let you get back to it}. Thanks, Aisha! | 对。好了，不耽误你干活了。谢谢 Aisha！
B: Thanks, Daniel. {I'll keep you posted}. | 谢谢 Daniel，有进展随时跟你说。
* Quick update: I finished ..., and today I'm focusing on ... | 简单同步一下：……做完了，今天在弄…… | Quick update: I finished the login page, and today I'm focusing on the tests. | 简单同步一下：登录页做完了，今天在写测试。
* I'm still waiting for ... | 我还在等…… | I'm still waiting for access to the staging server. | 我还在等 staging 服务器的权限。
* I can handle ... | ……我来搞定 | I can handle the release notes if you're busy. | 你要是忙，发版说明我来写。
* Do you need anything from me? | 你需要我这边配合什么吗？ | We're shipping on Monday. Do you need anything from me before then? | 我们周一上线。在那之前你需要我配合什么吗？
* If ..., I can ... by ... | 如果……，我……之前就能…… | If I get the designs today, I can finish the page by Wednesday. | 如果今天能拿到设计稿，我周三前就能把页面做完。
! 站会三句话模板，每天都能套：Yesterday I managed to finish the charts. Today I'm focusing on the filters. I'm still waiting for the API, so I might need some help. 再加一句主动的：Do you need anything from me? 进度就说清楚了。
#13 一个小改动搞崩了结账页 | ChainPay 的前端 Yuki 早上改了表单组件，结果 staging 上的结账页白屏了。后端 Marco 拉她开了个 Slack huddle 一起看。
@ Marco, Yuki
A: Hey Yuki, {got a sec}? The checkout page is showing a blank screen on staging. | 嘿 Yuki，有空吗？staging 上的结账页白屏了。
B: Oh no. Did I break it? I merged a form change this morning. | 啊不会吧，是我搞坏的吗？我早上合了一个表单的改动。
A: Maybe. What did you change? | 有可能。你改了什么？
B: I replaced the old input with our new TextField. And I removed a few props. | 我把旧的输入框换成了新的 TextField，还删了几个 prop。
A: That's probably it. Checkout still uses the old onBlur prop. | 估计就是这个。结账页还在用旧的 onBlur。
B: Ugh, {my bad}. I'll fix it right now. | 唉，我的锅，我马上修。
A: {No rush}, it's only staging. Can you add it back for now? | 不急，只是 staging。能先把它加回来吗？
B: Sure. I'll keep the old prop until we update every form. | 好。在所有表单改完之前，我先把旧的 prop 留着。
~ 顺手改进一下
A: While you're in there, can we improve the error messages too? | 你既然在改那块，能不能顺便把错误提示也改进一下？
B: Yeah. I want to reuse the ones from the signup form. They're much clearer. | 行。我想复用注册表单的那些提示，清楚多了。
A: Good idea. Just adjust the wording for payments. | 好主意。针对支付场景把措辞调一下就行。
B: Got it. Should I create a separate PR for that? | 明白。要不要单独开一个 PR？
A: Yes, please. Small PRs are easier to review. | 要的，小 PR 好 review。
B: Also, the timeout is set to 5 seconds. Users on slow networks keep failing. | 还有，超时现在设的是 5 秒，网慢的用户老是失败。
A: Hmm. Let's compare the numbers first. Check how long most requests take. | 嗯，先对比一下数据，看看大部分请求要多久。
~ 下次怎么避免
B: Okay. And how do I avoid this next time? | 好。那下次我怎么避免这种情况？
A: Run the checkout tests before you merge. They would have caught it. | 合并之前跑一下结账的测试，本来是能抓到这个问题的。
B: Right. {Lesson learned}. | 对，长记性了。
A: Honestly, we should build a smoke test for checkout. It's our most important page. | 说实话，我们应该给结账页做个冒烟测试，这是我们最重要的页面。
B: Agreed. I'll {put it on my list}. | 同意，我记到我的待办里。
A: Cool. {Ping me} when the fix is up, and I'll review it. | 好。修复提上来了就戳我一下，我来 review。
* I replaced A with B. | 我把 A 换成了 B | I replaced the old date picker with a native input. | 我把旧的日期选择器换成了原生输入框。
* Did I break something? | 是我搞坏了什么吗？ | The tests are all red. Did I break something? | 测试全红了，是我搞坏了什么吗？
* While you're in there, can you ...? | 你既然在改那块，能不能顺便……？ | While you're in there, can you rename that variable? | 你既然在改那里，能不能顺便把那个变量改个名？
* Let's keep ... for now. | ……先留着吧 | Let's keep the old API for now and remove it next sprint. | 旧接口先留着，下个迭代再删。
* Try to avoid + -ing | 尽量别…… | Try to avoid pushing straight to main. | 尽量别直接推到 main 分支。
! 一个 PR 的一生：create a branch，change the code，add tests，fix what you break，improve and reuse what's there，compare before and after，keep it small，avoid surprises.
#14 Review 一个大 PR | Arcadia Labs 的技术负责人 Priya 看完了 Kevin 的重构 PR，两人开视频聊她的反馈，还有下一步要不要动支付模块。
@ Priya, Kevin
A: Hey Kevin. So, I {went through} your PR last night. | 嘿 Kevin，我昨晚把你的 PR 过了一遍。
B: Great. Be honest. Is it terrible? | 好。你直说，是不是很烂？
A: Ha, no! It's solid. The new structure is much cleaner. | 哈，没有！很扎实，新结构干净多了。
B: Oh, {that's a relief}. The old code was so messy. | 哦，那我就放心了。老代码太乱了。
A: Yeah. And the names are really clear now. I could follow everything. | 是啊，而且现在命名很清楚，我全都看得懂。
B: Awesome. Any problems? | 太好了。有什么问题吗？
A: Just one. The swap function is still a bit complex. Can you split it up? | 就一个。swap 那个函数还是有点复杂，能拆一下吗？
B: Sure, that should be easy. | 行，这个应该不难。
~ 难的部分
A: Now, the tricky part. Do you want to refactor the payments module next? | 接下来是麻烦的部分。你下一步想重构支付模块吗？
B: I'd like to. But it's difficult to test. There are almost no tests. | 想是想。但它很难测，几乎没有测试。
A: Right. And payments is the most important part of the app. | 对，而且支付是整个应用最重要的部分。
B: So changing it now feels risky. | 所以现在动它感觉风险很大。
A: Exactly. What if you write tests first? Even simple ones. | 没错。要不你先写测试？简单的也行。
B: {Makes sense}. Once the tests are reliable, I can refactor safely. | 有道理。等测试靠得住了，我再放心重构。
~ 收尾
A: Perfect. Oh, and your PR description was really useful. | 完美。对了，你的 PR 描述写得很有用。
B: Thanks! I used a template. My English isn't great, so it helps. | 谢谢！我用了个模板。我英语不太好，有模板方便很多。
A: Honestly, your English is more than decent. {Don't sell yourself short}. | 说实话，你的英语远不止「还行」。别小看自己。
B: Ha, thanks. I'll push the changes {in a bit}. | 哈，谢谢。我一会儿就把改动推上去。
A: {No rush}. Nice job on this one. | 不急。这次做得不错。
* The tricky part is ... | 麻烦的地方在于…… | The tricky part is keeping the two databases in sync. | 麻烦的地方在于让两个数据库保持同步。
* It's a bit + adj. | 有点……（把批评说软） | The layout is a bit messy on small screens. | 小屏幕上布局有点乱。
* ... feels risky. | ……感觉风险很大 | Changing the database schema right before the demo feels risky. | 演示前改数据库结构，感觉风险很大。
* That should be pretty easy / simple. | 那个应该挺容易的 | Adding a copy button should be pretty simple. | 加一个复制按钮应该挺简单的。
* ... is much cleaner / clearer now. | ……现在干净 / 清楚多了 | The README is much clearer now. Thanks! | README 现在清楚多了，谢谢！
! 评价的温度计，夸人：awesome / perfect > great > solid > decent；说问题：a bit messy > risky > terrible（最后一个别用在同事身上）。评估任务：easy / simple → tricky → difficult / complex。万能句：It's solid. The tricky part is ...
#15 入职第一天：我们团队平时怎么干活 | 新来的合同开发 Mei 第一天上班，团队负责人 Tom 在视频里跟她聊团队的工作习惯。
@ Tom, Mei
A: So, Mei, how's your first day going? | Mei，第一天感觉怎么样？
B: {So far so good}. There's a lot to read, though. | 目前还不错。不过要看的东西挺多。
A: Ha, yeah. Don't try to read everything. Our docs are mostly out of date anyway. | 哈，是啊。别想着全看完，反正我们文档大部分都过时了。
B: {Good to know}. How often do we have meetings? | 好的。我们多久开一次会？
A: We have standup every day, but it's usually async in Slack. | 每天都有站会，不过一般是在 Slack 里异步写。
B: Oh, nice. So we hardly have video calls? | 哦，挺好。那我们几乎不开视频会？
A: {Pretty much}. We have a team call on Mondays. Sometimes a planning call too. | 差不多。周一有个全组的会，有时候还有一个规划会。
B: That's super helpful. I'm a bit nervous about meetings in English. | 这个太有用了。用英语开会我有点紧张。
A: Totally understandable. Half the team isn't native, so don't worry. | 完全能理解。我们一半人都不是母语者，别担心。
~ 代码和发布
B: What about code reviews? Do I always need an approval? | 那代码评审呢？每次都需要别人 approve 吗？
A: Yes, always. We never merge without at least one review. | 对，每次都要。至少一个人 review 过才合并，没有例外。
B: And how fast do people review? | 大家 review 得快吗？
A: Quite fast. Within a day, almost every time. | 挺快的，基本都在一天之内。
B: Great. And deploys? | 好的。那部署呢？
A: We rarely deploy on Fridays. {Learned that the hard way}. | 我们很少周五部署。这是吃过亏才学到的。
~ 第一个任务
B: Ha. So, what should I start with? | 哈。那我先从哪儿开始？
A: I picked a small ticket for you. It shouldn't be too hard. | 我给你挑了一个小工单，应该不会太难。
B: Is one week enough? I want to {take my time} with the codebase. | 一周够吗？我想慢慢熟悉一下代码库。
A: {More than enough}. Really, {no pressure} this week. | 绰绰有余。真的，这周没压力。
B: Thanks, Tom. I really appreciate it. | 谢谢 Tom，真的很感谢。
* How often do you / we ...? | 你 / 我们多久……一次？ | How often do you deploy to production? | 你们多久往生产环境部署一次？
* I usually ..., but sometimes ... | 我通常……，不过有时候…… | I usually work async, but sometimes I join late calls. | 我一般异步工作，不过有时候也参加深夜的会。
* I'm pretty sure ... | 我挺确定…… | I'm pretty sure the API key expired. | 我挺确定是 API key 过期了。
* It shouldn't be too + adj. | 应该不会太…… | It shouldn't be too hard to add a filter. | 加一个筛选应该不会太难。
* Is ... enough? | ……够吗？ | Is one reviewer enough for this PR? | 这个 PR 一个人 review 够吗？
! 用频率词说清你的工作习惯：I always test before I push. I usually work async. I often have late calls with the US team. I rarely work on weekends. I never merge without a review. 再加一句软化：My English is a bit slow, but it's getting better!
#16 给产品经理讲清楚两个方案 | Lumen Wallet 的产品经理 Lena 要决定交易记录页怎么改。后端开发 Marco 在 Zoom 上给她讲两个技术方案。
@ Lena, Marco
A: Okay Marco, I read your doc, but I'm a bit lost. Can you {walk me through} it? | 好 Marco，你的文档我看了，但有点没看懂。能带我过一遍吗？
B: Sure. First of all, the problem. The history page is slow because we read everything from the chain. | 好的。首先说问题。交易记录页很慢，因为我们所有数据都是直接从链上读的。
A: {How slow are we talking}? | 有多慢？
B: For example, a busy wallet takes about twelve seconds to load. | 比如说，一个交易多的钱包要加载大概十二秒。
A: Ouch. So what are the options? | 哎哟。那有哪些方案？
B: Two. Basically, we build our own indexer, or we use a hosted one. | 两个。说白了，要么我们自己做索引服务，要么用别人托管的。
A: Sorry, what's an indexer? | 不好意思，索引服务是什么？
B: It reads data from the chain and then saves it in our database, which means the page loads fast. | 它从链上读数据，然后存进我们的数据库，这样页面就能很快加载。
~ 两个方案对比
A: Got it. What's good about the hosted one? | 明白了。托管的有什么好处？
B: It's fast to set up. Plus, we don't have to run any servers. | 搭起来快。而且我们不用自己维护服务器。
A: Sounds good. Any downside? | 听着不错。有什么缺点吗？
B: It costs money every month. On the other hand, our own indexer is cheaper {in the long run}. | 每个月都要花钱。另一方面，自己做的索引服务长期来看更便宜。
A: So why not build our own? | 那为什么不自己做？
B: Although it's cheaper, it takes about four weeks to build. | 虽然便宜，但要大概四周才能做出来。
A: Four weeks? That's a lot. What if we use the hosted one now, instead of building our own? | 四周？太久了。要不我们现在先用托管的，不自己做了？
B: That's exactly what I'd suggest. As long as our code stays flexible, we can switch later. | 我正想这么建议。只要我们的代码保持灵活，以后随时能换。
~ 风险和决定
A: Any risks I should know about? | 有什么风险是我需要知道的吗？
B: One. If their service goes down, our history page goes down too. | 有一个。如果他们的服务挂了，我们的交易记录页也会挂。
A: Hmm. Can we have a backup, just in case? | 嗯。能不能留个备用方案，以防万一？
B: Yes. We'll {fall back to} reading from the chain. It's slow, but it works. | 可以。到时候退回到直接读链。慢是慢，但能用。
A: Okay, {I'm convinced}. Let's go with the hosted one. | 好，你说服我了。就用托管的吧。
B: Great. Unless anyone objects, I'll start on Monday. | 好。如果没人反对，我周一就开始做。
A: Perfect. Also, can you add a short summary to the doc? Otherwise, the team will be as lost as I was. | 完美。另外，你能在文档里加个简短的总结吗？不然大家会跟我一样看不懂。
B: Ha, {fair enough}. {Will do}. | 哈，有道理。我来加。
A: Thanks, Marco. Finally, a tech decision I actually understand! | 谢谢 Marco。终于有一个我真正听懂了的技术决策！
* First of all, ... Then, ... Finally, ... | 首先……然后……最后…… | First of all, clone the repo. Then, copy the env file. Finally, run the dev server. | 首先克隆仓库，然后复制 env 文件，最后启动开发服务器。
* ..., which means ... | ……，这就意味着…… | The RPC is rate-limited, which means some users will see errors. | RPC 被限流了，这就意味着有些用户会看到报错。
* Although ..., ... | 虽然……，（但）…… | Although the fix is small, it touches the payment flow. | 虽然修复很小，但它碰到了支付流程。
* As long as ..., ... | 只要……，就…… | As long as the tests pass, you can merge it. | 只要测试通过，你就可以合并。
* ..., just in case. | ……，以防万一 | I'll back up the database first, just in case. | 我先备份一下数据库，以防万一。
! 讲方案的万能骨架：First of all, the problem is ... because ... Basically, we have two options. Option A is fast. Plus, it's cheap. On the other hand, option B is more flexible. So I suggest A, as long as ... Otherwise, ...
#17 接需求时把问题问清楚 | 自由职业开发者 Kevin 刚接了 TicketDrop 的活。创始人 Ana 打电话讲一个新功能，Kevin 边听边追问。
@ Ana, Kevin
A: So that's the idea. Users can resell their tickets inside the app. Any questions? | 想法就是这样：用户可以在应用里转卖门票。有什么问题吗？
B: Yes, a few. First, can users set any price they want? | 有几个。第一，用户可以随便定价吗？
A: Hmm, {good question}. I guess there should be a limit. | 嗯，好问题。我觉得应该有个上限。
B: Okay. I was wondering whether the limit is the same for every event. | 好。我想确认一下，每个活动的上限都一样吗？
A: Probably not. Big concerts might be different. | 应该不一样，大型演唱会可能不同。
B: Got it. I'll add that as an open question in the doc. | 明白。我把这个作为待定问题记到文档里。
A: Sounds good. | 好的。
B: Can I ask a follow-up question? How come you want resale inside the app? People already sell on other sites. | 我能追问一个吗？为什么想在应用里做转卖？大家已经在别的网站上卖了。
A: Because we can't control prices there. Fans {get ripped off}. | 因为那边的价格我们管不了，粉丝老被坑。
B: That makes sense. {Just curious}, do you take a fee on each resale? | 有道理。只是好奇，每次转卖你们抽成吗？
A: Yes, five percent. | 抽，百分之五。
~ 边界情况
B: Okay. I'm assuming the payment is in USDC, right? | 好。我默认是用 USDC 支付，对吧？
A: Right. | 对。
B: And what if the event is cancelled after someone buys a resale ticket? | 那要是有人买了转卖票以后，活动取消了怎么办？
A: Oh. {Honestly, no idea}. Any idea how other platforms handle it? | 哦。说实话，我也不知道。你知道别的平台是怎么处理的吗？
B: {Not off the top of my head}. Let me double-check and {get back to you}. | 一下子想不起来。我查一下再回复你。
~ 要做多久
A: Thanks. So how long will this take? | 谢谢。那这个要做多久？
B: {Hard to say} yet. It depends on traffic. How often do you have big events? | 现在还不好说，要看流量。你们多久办一次大型活动？
A: Maybe twice a month. | 大概一个月两次。
B: Okay. How about I send you an estimate by Friday, with all the answers in one doc? | 好。要不我周五前给你一个估时，把所有问题的答案整理在一个文档里？
A: Perfect. Thanks for all the questions, Kevin. Really helpful. | 完美。谢谢你问了这么多问题，Kevin，真的很有帮助。
* I was wondering if / whether ... | 我想问一下……（很礼貌） | I was wondering if you have time for a quick call today. | 不知道你今天有没有时间开个短会？
* Any idea why / when / how ...? | 你知道为什么 / 什么时候 / 怎么……吗？ | Any idea when the new API will be ready? | 你知道新接口什么时候能好吗？
* I'm assuming ..., right? | 我默认……，对吧？ | I'm assuming we need to support mobile too, right? | 我默认手机端也要支持，对吧？
* What if ...? | 要是……怎么办？ | What if the user has no ETH for gas? | 要是用户没有 ETH 付 gas 怎么办？
* Let me double-check and get back to you. | 我确认一下再回复你 | Good question. Let me double-check and get back to you by tomorrow. | 好问题。我确认一下，明天之前回复你。
! 接需求时提问三步走：1）先说假设：I'm assuming ..., right? 2）再追问：Can I ask a follow-up question? How come ...? What if ...? 3）答不上来别慌：Let me double-check and get back to you. 会后把 open questions 整理成文档发给对方。
#18 帮我看看这封邮件 | 小外包公司 Pixelnorth 的开发 Leo 要给客户写会后邮件，心里没底，请加拿大同事 Hannah 在 Slack huddle 里帮他改。
@ Leo, Hannah
A: Hey Hannah, {do you have a minute}? I wrote a draft email to the client. Can you check my English? | 嘿 Hannah，有空吗？我给客户写了一封邮件草稿，能帮我看看英文吗？
B: Sure, {send it over}. | 当然，发过来吧。
A: Sent. It's about yesterday's call. | 发了。是关于昨天那个电话会的。
B: Okay. First, your subject line just says "Hello." That's too vague. | 好。首先，你的主题只写了 "Hello"，太模糊了。
A: Oh. What should I write? | 哦，那该写什么？
B: Something like "Next steps for the dashboard." Then they can find it in their inbox later. | 比如 "Next steps for the dashboard"。这样他们以后在收件箱里也能找到。
A: Got it. And the first line? I wrote "I want to tell you about the meeting." | 明白。那第一句呢？我写的是 "I want to tell you about the meeting."
B: Try "As discussed on our call, here are the next steps." It sounds more natural. | 试试 "As discussed on our call, here are the next steps."，听起来更自然。
~ 正文怎么写
A: Nice. Then I list all the tasks. | 好。然后我把所有任务列出来。
B: Good. Just say "I've listed the tasks below." And put your questions above the list. | 好。就写 "I've listed the tasks below."，把你的问题放在任务清单上面。
A: Why above? | 为什么放上面？
B: {To be honest}, most clients only read the top part. | 说实话，大部分客户只看最上面那部分。
A: Ha, okay. The next part is about the budget. | 哈，好吧。下一部分是预算。
B: Start with "Regarding the budget." And your line "$60 per hour" is clear. Keep it. | 用 "Regarding the budget" 开头。你写的 "$60 per hour" 很清楚，保留。
A: Should I attach the estimate too? | 报价单也要附上吗？
B: Yes. And check the attachment before you hit send. {Trust me}. | 要。点发送之前检查一下附件。相信我。
~ 收件人和结尾
A: Should I CC our boss? | 要抄送我们老板吗？
B: Yes, CC Mark. He likes to {stay in the loop}. | 要，抄送 Mark。他喜欢了解进展。
A: Okay. Last time, the client forwarded my email to ten people. And everyone hit reply all. | 好。上次客户把我的邮件转给了十个人，然后每个人都点了回复全部。
B: Ha, {classic}. | 哈，经典。
A: And the ending? I wrote "Waiting for your reply." | 那结尾呢？我写的是 "Waiting for your reply."
B: That sounds a bit pushy. Try "Let me know if you have any questions." Then "Best regards." | 听起来有点催人。试试 "Let me know if you have any questions."，然后写 "Best regards"。
A: Much better. Anything else? | 好多了。还有别的吗？
B: Maybe add "Feel free to reach out anytime." Clients love that. | 可以加一句 "Feel free to reach out anytime."，客户很吃这一套。
A: And if they don't reply? | 那要是他们不回呢？
B: Don't worry. They usually get back to us in a day or two. | 别担心，他们一般一两天内会回复的。
A: Thanks, Hannah. {You're a lifesaver}. | 谢谢 Hannah，你真是救了我。
* As discussed on our call, ... | 按我们电话里说的…… | As discussed on our call, I'll start on Monday. | 按我们电话里说的，我周一开始。
* I've attached ... for your review. | 附件是……，请查看 | I've attached the updated invoice for your review. | 附件是更新后的发票，请查看。
* Regarding ..., ... | 关于……， | Regarding the timeline, I need one more week. | 关于时间线，我还需要一周。
* Let me know if ... | 如果……请告诉我 | Let me know if you need anything else from me. | 如果还需要我做什么，请告诉我。
* Feel free to reach out if ... | 如果……随时联系我 | Feel free to reach out if anything is unclear. | 有任何不清楚的地方，随时联系我。
! 背下这封万能会后邮件：Subject line: Next steps for the dashboard. Hi Anna, As discussed on our call, I've listed the next steps below. Regarding the budget, my rate is $60 per hour. I've attached the estimate. Let me know if you have any questions, and feel free to reach out anytime. Best regards, Leo
#19 闯祸之后 | 早上 Ravi 的一次部署让支付页挂了二十分钟。问题修好后，组长 Sam 和他开了个简短的电话会。
@ Sam, Ravi
A: Hey Ravi. So, {that was quite a morning}. | 嘿 Ravi。今天早上真够呛的。
B: Yeah. I'm really sorry, Sam. It was my fault. I deployed without running the full tests. | 是啊。真的很抱歉，Sam。是我的错，我没跑完整测试就部署了。
A: Hey, it happens. Everyone breaks production at least once. | 嘿，常有的事。每个人都至少搞挂过一次生产环境。
B: Thanks. But I want to take responsibility for it. I'll write the postmortem. | 谢谢。但我想担起这个责任，复盘报告我来写。
A: I appreciate that. So what exactly was the mistake? | 谢谢你。那具体是哪里出错了？
B: I used the staging API key in production. {Rookie mistake}. | 我在生产环境用了 staging 的 API key。新手才犯的错。
A: Ah, okay. {Easy to miss}. | 啊，好吧。这个很容易漏。
B: "Oops" is not the word I used this morning, to be honest. | 说实话，我今天早上骂的可不是 "oops" 这么温和的词。
A: Ha! {I bet}. | 哈！我猜也是。
~ 给客户的道歉
B: Should we email the clients? | 我们要给客户发邮件吗？
A: Yes. Can you write something short? | 要。你能写个简短的吗？
B: Sure. Something like "We apologize for the inconvenience. The issue is now fixed." | 好。大概就是 "We apologize for the inconvenience. The issue is now fixed."
A: Perfect. {Keep it simple}. No technical details. | 完美。简单点，别放技术细节。
B: Got it. And my bad on the late Slack update. I should have posted earlier. | 明白。还有 Slack 上通知晚了也怪我，我应该早点发的。
~ 夸夸大家
A: Okay, now the good part. Priya found the bug in ten minutes. That was amazing. | 好，说点好的。Priya 十分钟就找到了 bug，太厉害了。
B: Yeah, she deserves a big shout-out. | 对，她值得被大大表扬一下。
A: Agreed. I'll post kudos in the team channel. A big "well done" to everyone. | 同意。我会在团队频道里给她点赞，再跟大家说一声辛苦了、干得好。
B: And Tom handled the rollback. Give him some credit too. | 还有 Tom 处理的回滚，也要提一下他的功劳。
A: Of course. And honestly, you did a great job on the fix. | 当然。说实话，你的修复也做得很好。
B: Really? Thanks. I'm grateful you're not mad. | 真的吗？谢谢。你没生气，我挺感激的。
A: Don't mention it. {You owned it}. That matters more. | 小事一桩。你认了、扛了，这才更重要。
B: Thanks. I'll post the postmortem by EOD. | 谢谢。我今天下班前把复盘发出来。
A: Nice work. Oh, and next time? Run the tests. | 不错。哦对了，下次呢？记得跑测试。
B: Ha. {Never again}. | 哈，再也不敢了。
* Sorry, my bad. I ... | 抱歉，怪我，我…… | Sorry, my bad. I sent the wrong link. Here's the right one. | 抱歉，怪我，发错链接了，这个才是对的。
* I apologize for ... | 对……深表歉意（正式） | I apologize for the late reply. I was traveling. | 抱歉回复晚了，我在出差。
* Big shout-out to ... for ... | 大大表扬一下……，感谢他…… | Big shout-out to Yuki for writing the new docs. | 大大表扬一下 Yuki，新文档是她写的。
* Great job on ...! | ……做得太棒了！ | Great job on the release notes! Super clear. | 发版说明写得太好了！特别清楚。
* All the credit goes to ... | 功劳都是……的 | All the credit goes to the design team. I just built it. | 功劳都是设计团队的，我只是把它做出来。
! 道歉分轻重：Oops（发错消息）→ My bad（小失误）→ It was my mistake / my fault（认错）→ We apologize for the inconvenience（对客户）→ I take responsibility（大事故）。别人道歉你回：No worries, it happens. 夸人要具体：Great job on ...! / Big shout-out to ... for ...! 别人谢你：Don't mention it.
#20 入职第一天：设备和账号 | 新同事 Chen 在深圳远程入职，Orbit Labs 的运维 Nina 在视频会上帮他把设备和账号都弄好。
@ Nina, Chen
A: Hi Chen! Can you hear me okay? | 嗨 Chen！能听清我说话吗？
B: Yes, but you're {a bit quiet}. | 能，不过你声音有点小。
A: Hmm, my microphone might be too far away. Is this better? | 嗯，可能我麦克风离得太远了。这样好点吗？
B: Much better. Sorry, my webcam is off. It's not working yet. | 好多了。抱歉我摄像头没开，还不能用。
A: {No worries}. Is that your company laptop? | 没事。你用的是公司的笔记本吗？
B: No, it hasn't arrived yet. This one is mine. | 不是，公司的还没到，这台是我自己的。
A: That's fine for today. Did you get the monitor and keyboard? | 今天先这样也行。显示器和键盘收到了吗？
B: Yes, those came yesterday. And a headset. | 收到了，昨天到的，还有一个耳麦。
A: Great. Use the headset for calls. It really helps with echo. | 好。开会就用耳麦，能明显减少回音。
~ 账号和权限
A: Okay, let's set up your accounts. Did you get the email from Google? | 好，我们来弄一下你的账号。收到 Google 发的邮件了吗？
B: Yes. But I can't log in. It says my password is wrong. | 收到了。但是登不进去，提示密码错误。
A: Ah, the temporary one expires after an hour. I'll reset it. | 啊，临时密码一小时就过期了，我给你重置一下。
B: Thanks. And I don't have access to the GitHub repo yet. | 谢谢。还有，我还没有 GitHub 仓库的权限。
A: {I'm on it}. Also, you'll need the VPN for the staging server. | 我来弄。另外，访问 staging 服务器需要连 VPN。
B: Okay. Actually, I already use a VPN. Some sites are really slow from China. | 好的。其实我本来就在用 VPN，在国内有些网站特别慢。
A: Right. Use ours for work stuff, though. {Just to be safe}. | 明白。不过工作上的东西还是用我们的 VPN，保险一点。
~ 共享屏幕试一下
A: Can you share your screen? Let's check the VPN setup together. | 你能共享一下屏幕吗？我们一起看看 VPN 配置。
B: Sure. Can you see my screen? | 好。能看到我的屏幕吗？
A: Yep. Click "Connect" and... oh, you froze. | 能。点 "Connect"，然后……哦，你卡住了。
B: Sorry! My Wi-Fi dropped. And my battery is at 3%. | 抱歉！Wi-Fi 断了，而且电池只剩 3% 了。
A: Ha, {one thing at a time}. Grab your charger, and let's start a new video call. | 哈，一件一件来。去拿充电器，我们重新开个视频。
B: Deal. Give me two minutes. {Sorry about the chaos}! | 好，给我两分钟。不好意思，乱成一团了！
A: {Totally fine}. Day one is always like this. | 完全没事，第一天都这样。
* Can you hear me okay? / Can you see my screen? | 能听清我说话吗？/ 能看到我的屏幕吗？ | Can you see my screen? I'm on the second tab. | 能看到我的屏幕吗？我现在在第二个标签页。
* I can't log in to ... | 我登不进…… | I can't log in to the admin panel. Is it down? | 我登不进管理后台，是挂了吗？
* I don't have access to ... yet. | 我还没有……的权限 | I don't have access to the Figma file yet. Can you add me? | 我还没有那个 Figma 文件的权限，能把我加进去吗？
* My ... keeps dropping / isn't working. | 我的……老是断 / 不好使 | My headset isn't working. Let me switch to the laptop mic. | 我耳麦不好使，我切到电脑自带的麦克风。
* Give me ... minutes. | 给我……分钟 | Give me two minutes to restart my laptop. | 给我两分钟，我重启一下电脑。
! 开会前 30 秒自检：laptop 插好 charger，battery 够用；戴上 headset，试一下 microphone 和 webcam；Wi-Fi 稳定，VPN 连好；要 share your screen 之前，先关掉私人窗口。出问题就说：Sorry, my Wi-Fi dropped. Give me two minutes.
#21 月度数据复盘 | DeFi 应用 Kite Finance 的产品经理 Lena 在月会上给创始人 Omar 讲上个月的数据。
@ Omar, Lena
A: Okay Lena, {the floor is yours}. How did we do last month? | 好 Lena，该你了。上个月我们表现怎么样？
B: Overall, pretty good. Daily active users grew by 18%. | 总的来说挺好的。日活涨了 18%。
A: Nice! Compared to the month before? | 不错！是跟再前一个月比吗？
B: Yes. And it wasn't one big jump. It was steady growth, {week by week}. | 对。而且不是一下子跳上去的，是每周稳步增长。
A: Even better. What about trading volume? | 那更好了。交易量呢？
B: Volume went up too, but only a slight increase. About 3%. | 交易量也涨了，不过只涨了一点，大概 3%。
A: Hmm. {Why so small}? | 嗯，怎么这么少？
B: Mostly because of gas. Fees spiked in the second week, and volume dropped for a few days. | 主要是 gas 的原因。第二周手续费暴涨，交易量跌了好几天。
~ 好消息和坏消息
A: Okay. Any bad news? | 好。有坏消息吗？
B: One. Mobile sign-ups had a sharp decrease after the app update. | 有一个。App 更新之后，手机端注册量大幅下降。
A: Ouch. How bad? | 哎哟，多严重？
B: About 30%. It was a significant drop, so we looked into it right away. | 大概 30%。下降很明显，所以我们马上去查了。
A: And? | 结果呢？
B: It was a bug in the Android signup form. We fixed it, and the numbers gradually recovered. | 安卓注册表单有个 bug。修好之后，数字慢慢恢复了。
A: Are they stable now? | 现在稳定了吗？
B: Yes, stable for ten days. {Back to normal}. | 稳定了，已经十天了，回到正常水平。
~ 这个月的趋势
A: Great. What's the trend for this month so far? | 好。这个月到目前为止趋势怎么样？
B: {Looking good}. Our gas costs went down after we moved to Base. | 看着不错。我们迁到 Base 之后，gas 成本降下来了。
A: How much? | 降了多少？
B: They dropped dramatically. Users pay about 90% less per swap. | 大幅下降。用户每次兑换少付大约 90%。
A: Wow. So can we increase our volume target? | 哇。那我们能把交易量目标调高吗？
B: I think so. But {let's not get ahead of ourselves}. Let's see two more weeks of data. | 我觉得可以。不过先别太乐观，再看两周数据。
A: {Fair enough}. Great work, Lena. | 有道理。干得好，Lena。
* Compared to last ..., ... is up / down ...% | 和上个……相比，……涨了 / 跌了……% | Compared to last week, gas costs are down 40%. | 和上周相比，gas 成本降了 40%。
* ... increased / dropped by ...% | ……涨了 / 跌了……%（by 表示差值） | Weekly sign-ups increased by 25% after the campaign. | 活动之后，每周注册量涨了 25%。
* There was a slight / sharp ... in ... | ……出现了轻微的 / 急剧的…… | There was a slight drop in active users over the weekend. | 周末活跃用户略有下降。
* ... has been stable since ... | 从……以来一直很稳定 | The API has been stable since we added the retry logic. | 自从加了重试逻辑，接口一直很稳定。
* Overall, ... | 总的来说…… | Overall, it was a solid month for the team. | 总的来说，这个月团队表现很扎实。
! 30 秒数据汇报模板：Overall, it was a good month. Users grew by 18% compared to last month, with steady growth week by week. Volume went up slightly. There was one sharp drop in mobile sign-ups because of a bug, but the numbers gradually recovered and are stable now. The trend for this month looks good.
#22 注册量为什么掉了 | 产品经理 Priya 发现上周注册量掉了 30%，拉着后端工程师 Daniel 一起查原因，再准备怎么跟创始人汇报。
@ Priya, Daniel
A: Hey Daniel, {got a minute}? Sign-ups dropped almost 30% last week. | 嘿 Daniel，有空吗？上周注册量掉了将近 30%。
B: Yeah, I saw the dashboard. Do we know the {cause} yet? | 嗯，我看到看板了。原因查到了吗？
A: Not yet. That's why I'm pinging you. Could it be {related to} the new login page? | 还没。所以才来找你。会不会跟新的登录页有关？
B: Maybe. We shipped it on Monday, and the drop started the same day. | 有可能。我们周一上线的，下滑也是同一天开始的。
A: Hmm. But it could also be {because of} the holiday in the US. | 嗯。不过也可能是因为美国那边放假。
B: True. Traffic always goes down then. So there's probably more than one {factor}. | 对。那时候流量总会降。所以可能不止一个因素。
~ 一起查原因
B: Okay, I checked the logs. A lot of users got stuck on the email step. | 好，我查了日志。很多用户卡在邮箱那一步。
A: Stuck how? | 怎么卡住的？
B: The verification email took up to ten minutes, {due to} a rate limit on our email provider. | 由于邮件服务商有限流，验证邮件最长要十分钟才到。
A: Oh no. Nobody waits ten minutes for an email. | 完了。没人会为一封邮件等十分钟的。
B: Exactly. {As a result}, many of them just left. That's the main {reason}, I think. | 对。结果很多人就直接走了。我觉得这是主要原因。
A: Does it {affect} everyone, or only new users? | 是影响所有人，还是只影响新用户？
B: Only new sign-ups. Existing users log in with their wallet, so they're fine. | 只影响新注册的。老用户用钱包登录，所以没事。
A: Okay. How fast can we fix it? | 好。多快能修好？
B: It {depends on} the provider. If they raise our limit today, it's basically a one-line change. | 看服务商。如果他们今天给我们提额度，基本上就改一行配置。
~ 怎么跟创始人汇报
A: {Got it}. I need to explain this to the founders. What's the {impact} in numbers? | 明白。我得跟创始人解释。影响用数字说是多少？
B: Roughly 400 lost sign-ups. Not great, but {not the end of the world}. | 大概少了 400 个注册。不太好，但也不是天塌了。
A: And the {consequences} if we don't fix it this week? | 那如果这周不修，后果是什么？
B: It could {lead to} a lot of wasted ad money. We're paying for clicks that never turn into users. | 会导致很多广告费打水漂。我们花钱买的点击根本没变成用户。
A: Ouch. {Good point}. I'll put that first in the update. | 哎哟。说得对。我会把这点放在汇报的最前面。
B: Also, {since} the new login page isn't the problem, let's not roll it back. | 还有，既然新登录页不是问题所在，那就别回滚了。
A: Agreed. I'll write: "Slow emails caused the drop. {Therefore}, we're upgrading our email plan." | 同意。我就写：「邮件太慢导致了下滑。因此，我们要升级邮件服务套餐。」
B: Perfect. Let's check the {results} again on Friday and see the {effect}. | 完美。周五我们再看一下数据，看看效果。
A: Deal. Thanks, Daniel. {You're a lifesaver}. | 一言为定。谢谢 Daniel，你真是救星。
* The main reason is that ... | 主要原因是…… | The main reason is that the API key expired over the weekend. | 主要原因是 API key 周末过期了。
* Could it be related to ...? | 会不会跟……有关？ | Could it be related to the cache change we made yesterday? | 会不会跟我们昨天改的缓存有关？
* ... As a result, ... | ……结果…… | The RPC node went down. As a result, the app showed zero balances. | RPC 节点挂了，结果应用里余额都显示为零。
* It depends on ... | 这取决于…… | It depends on how many users we need to migrate. | 这得看我们要迁移多少用户。
* What's the impact on ...? | 对……有什么影响？ | What's the impact on users who already paid? | 对已经付过钱的用户有什么影响？
! 问题汇报三段式（发生了什么 → 为什么 → 接下来）：Sign-ups dropped 30% last week. The main cause was slow verification emails, due to a rate limit. As a result, many new users left. It only affected new sign-ups, and it's not related to the new login page. Therefore, we're upgrading our email plan, and we'll check the results on Friday.
#23 演示前一天，余额显示为零 | 明天上午要给投资人演示，技术负责人 Aisha 发现 staging 上钱包余额经常显示为零，找前端开发 Tom 商量办法。
@ Aisha, Tom
A: Tom, {quick question}. Are you seeing the balance {issue} on staging? | Tom，问一下。你在 staging 上有没有遇到余额的问题？
B: Yeah, half the time the wallet balance shows zero. It's a real {problem}. | 有，一半的时候钱包余额显示零。这问题挺严重的。
A: And the demo is tomorrow morning. {Not ideal}. | 而且明天上午就要演示了。不太妙。
B: I know. The {obvious} suspect is the RPC. We're still on the free public endpoint. | 我知道。最明显的嫌疑是 RPC。我们还在用免费的公共节点。
A: Right, so we're probably getting rate-limited. | 对，所以我们大概是被限流了。
B: Exactly. We make way too many calls on page load. | 没错。页面加载的时候请求太多了。
~ 想办法
A: Okay, what are our {options}? | 好，我们有哪些办法？
B: Option one: switch to a paid RPC provider. That would {solve} it {for good}. | 方案一：换成付费的 RPC 服务商。这样能彻底解决。
A: How long would that take? | 那要多久？
B: Signing up is fast. The {challenge} is getting the company card approved today. | 注册很快。难点是今天要把公司卡的审批拿下来。
A: Ha, that's {impossible} with our finance team. What else? | 哈，我们财务那边，今天根本不可能。还有别的吗？
B: I can {come up with} a {workaround}. Cache balances for 30 seconds and batch the calls. | 我可以想个临时办法。把余额缓存 30 秒，再把请求合并。
A: I like that {approach}. Is it {possible} to {try out} the cache on staging tonight? | 我喜欢这个思路。今晚能在 staging 上试一下缓存吗？
B: Sure. It's a {quick fix}, though. Not a real {solution}. | 可以。不过这只是个临时修复，不算真正的解决方案。
A: {That's fine for now}. We just need to get through the demo. | 暂时没关系。我们只要把演示撑过去就行。
~ 演示之后
B: Good news. The cache worked. Zero errors since last night. | 好消息。缓存起作用了。从昨晚到现在零报错。
A: Amazing. And the demo went really well, by the way. | 太棒了。顺便说一下，演示很顺利。
B: Nice! So, should we still {deal with} the RPC thing properly? | 漂亮！那 RPC 的事我们还要正经处理一下吗？
A: Definitely. I'll get the paid plan approved this week. Any other {ideas}? | 当然。我这周把付费套餐批下来。你还有别的想法吗？
B: Maybe add a backup provider too, {just in case} one goes down. | 也许再加一个备用服务商，以防万一哪个挂了。
A: {Good call}. Can you open a ticket? We'll close it once it's fully {resolved}. | 好主意。你能开个工单吗？等彻底解决了我们再关掉。
B: {On it}. | 马上办。
* What are our options? | 我们有哪些选择？ | Okay, the deploy failed again. What are our options? | 好吧，部署又挂了。我们有哪些选择？
* Option one is ... Option two is ... | 方案一是……方案二是…… | Option one is to roll back. Option two is to patch it tonight. | 方案一是回滚，方案二是今晚打补丁。
* For now, the workaround is to ... | 目前的临时办法是…… | For now, the workaround is to restart the worker every hour. | 目前的临时办法是每小时重启一次 worker。
* This is just a quick fix. The real solution is ... | 这只是临时修复，真正的解决方案是…… | This is just a quick fix. The real solution is to add a proper queue. | 这只是临时修复，真正的解决办法是加一个正经的队列。
* Is it possible to ...? | 能不能……？（礼貌提问） | Is it possible to get access to the staging database? | 能给我开一下 staging 数据库的权限吗？
! 遇到问题时的 Slack 汇报模板：Heads-up: we have an issue with wallet balances on staging. The problem is the public RPC rate limit. For now, the workaround is a 30-second cache. It's a quick fix, not a real solution. Option one is a paid provider; option two is a backup provider. I'll try out option one today and let you know once it's resolved.
#24 季度规划会 | 工程经理 Lena 和高级开发 Yuki 一起定下一季度的目标、排优先级，六周后再对一次进度。
@ Lena, Yuki
A: Okay, Yuki, let's {nail down} the {plan} for Q1. What are you thinking? | 好，Yuki，我们把一季度的计划定下来。你怎么想？
B: I think our main {goal} should be launching the portfolio tracker on mainnet. | 我觉得主要目标应该是把资产追踪器上线到主网。
A: Agreed. Do we have a number? | 同意。有具体数字吗？
B: Marketing wants 5,000 active wallets by the end of March. That's their {target}. | 市场那边想在三月底前做到 5000 个活跃钱包。这是他们定的指标。
A: Hmm. Is that {realistic}? We have 800 now. | 嗯。这现实吗？我们现在才 800 个。
B: Not with our current {strategy}. We'd need a referral program or something. | 按现在的打法不行。我们得搞个邀请计划之类的。
A: Okay. Let's {aim} for 3,000, and treat 5,000 as a {stretch goal}. | 好。那就以 3000 为目标，把 5000 当成冲刺目标。
B: {Sounds fair}. 3,000 is something we can actually {achieve}. | 合理。3000 是我们真能做到的。
~ 排优先级
A: Now, the {roadmap}. There's way too much on it. | 接下来是路线图。上面的东西太多了。
B: Yeah. We need to {prioritize}. What's {priority} number one? | 是啊。得排个优先级。头号优先是什么？
A: Wallet tracking on Ethereum and Base. {Everything else can wait}. | 以太坊和 Base 上的钱包追踪。其他的都可以往后放。
B: What about NFT support? Users keep asking for it. | 那 NFT 支持呢？用户一直在要。
A: That's a {long-term} feature. Our {short-term} focus is getting to 3,000. | 那是长期的功能。我们短期的重点是做到 3000。
B: {Makes sense}. So what's the {next step}? | 有道理。那下一步是什么？
A: You break wallet tracking into tickets, and I'll update the roadmap doc. | 你把钱包追踪拆成工单，我来更新路线图文档。
~ 六周后
A: Hey, quick check. Are we still {on track}? | 嘿，快速对一下。我们还在按计划走吗？
B: Mostly. The Ethereum part is actually {ahead of schedule}. | 基本是。以太坊那部分其实还提前了。
A: Nice! And Base? | 不错！那 Base 呢？
B: That part is a bit {behind schedule}. The indexer took longer than we thought. | 那部分有点落后。索引器比我们想的花了更多时间。
A: How far behind? | 落后多少？
B: About a week. But I can {catch up} if we move the settings page to Q2. | 大概一周。不过如果把设置页挪到二季度，我能追上来。
A: Do it. {Good call}. | 就这么办。好主意。
* Our main goal is to ... | 我们的主要目标是…… | Our main goal is to cut the page load time in half. | 我们的主要目标是把页面加载时间减半。
* I'm not sure that's realistic. | 我觉得这不太现实（委婉反对） | Launching in two weeks? I'm not sure that's realistic. | 两周就上线？我觉得不太现实。
* Let's prioritize A over B. | 先做 A，B 往后放 | Let's prioritize bug fixes over new features this sprint. | 这个 sprint 先修 bug，新功能往后放。
* We're on track to ... / We're a bit behind on ... | 我们按计划能……／……有点落后 | We're on track to launch the beta next Monday, but we're a bit behind on the docs. | 我们按计划下周一能发 beta，不过文档有点落后。
* So, what are the next steps? | 那下一步是什么？ | Great discussion. So, what are the next steps? | 讨论得很好。那接下来怎么做？
! 季度进度汇报模板：Our goal this quarter is to launch on mainnet, and our target is 3,000 active wallets. We're on track overall. The Ethereum part is ahead of schedule, but Base is a bit behind schedule because of the indexer. To catch up, I'd like to prioritize wallet tracking over the settings page. Next step: I'll update the roadmap.
#25 春节请假，然后发烧了 | Kevin 想在春节请一周假，和经理 Sarah 做 1 对 1 时提出来；两周后的一个早上，他发烧了。
@ Kevin, Sarah
A: Hi Sarah, {do you have a sec}? I want to ask about some time off. | 嗨 Sarah，有空吗？我想问一下请假的事。
B: Sure, {go ahead}. | 当然，你说。
A: Chinese New Year is coming up. It's a {public holiday} in China, and the whole country basically stops. | 春节快到了。在中国是法定假日，整个国家基本都停了。
B: Oh right! When is it this year? | 对哦！今年是哪天？
A: Early February. I'd like to take that whole week off. So five days of {PTO}. | 二月初。我想那一整周都请假，也就是五天带薪假。
B: No problem. Just add it to the team calendar. Are you going on {vacation}? | 没问题。加到团队日历上就行。你要去度假吗？
A: Not really. I'm going back to my hometown to see my parents. Five hours by train! | 不算是。我回老家看爸妈。坐火车五个小时！
B: Nice. Who can {cover for} you while you're away? | 不错。你不在的时候谁能替你顶一下？
A: I already asked Marco. He'll handle any wallet bugs. | 我已经问过 Marco 了，钱包相关的 bug 他来处理。
~ 设置自动回复
B: Great. And please set an {out of office} reply on your email. | 很好。另外请在邮箱设一下自动回复。
A: Will do. I'll also put {OOO} in my Slack status. | 好的。我也会把 Slack 状态改成 OOO。
B: Perfect. And when will you {be back}? | 完美。那你什么时候回来？
A: On the 15th. {Fingers crossed} the trains are on time! | 15 号。祈祷火车别晚点！
B: Ha. Anything else? | 哈。还有别的吗？
A: Actually, yes. I need one more {day off} next Thursday, for {personal reasons}. | 其实还有。下周四我还需要请一天假，个人原因。
B: {No need to explain}. Just block it on your calendar. | 不用解释。在日历上标出来就行。
~ 两周后：发烧了
A: Morning, Sarah. {Bad news}. I woke up with a fever. I'm pretty {sick}. | 早上好 Sarah。坏消息。我早上醒来发烧了，病得挺厉害。
B: Oh no! Please don't work today. That's what {sick leave} is for. | 天哪！今天千万别工作了。病假就是干这个用的。
A: Thanks. I have a doctor's {appointment} at 11. | 谢谢。我 11 点约了医生。
B: Good. Is there anything urgent {on your plate}? | 好。你手上有什么急事吗？
A: Just a PR review for Aisha. It's not an {emergency}, but she's waiting. | 就是 Aisha 的一个 PR 要 review。不算急事，但她在等。
B: I'll ask Tom to review it. You just get some {rest}. | 我让 Tom 来 review。你好好休息。
A: Thank you. {I really appreciate it}. | 谢谢你，真的很感激。
B: Of course. {Feel better} soon, and {take care}! | 应该的。早日康复，保重！
* I'd like to take ... off. | 我想请……的假 | I'd like to take next Friday off. | 我想请下周五的假。
* I'll be OOO from ... to ... . ... will cover for me. | 我……到……不在，……替我顶着 | I'll be OOO from Monday to Wednesday. Marco will cover for me. | 我周一到周三不在，Marco 替我顶着。
* Can you cover for me ...? | 你能帮我顶一下……吗？ | Can you cover for me at the client call on Thursday? | 周四的客户电话你能帮我顶一下吗？
* I'm not feeling well today, so ... | 我今天不太舒服，所以…… | I'm not feeling well today, so I'll be offline this afternoon. | 我今天不太舒服，所以下午不在线。
* Hope you feel better soon! | 希望你早日康复！ | Oh no, hope you feel better soon! Don't worry about the sprint. | 哎呀，希望你早日康复！sprint 的事别操心。
! 请假 Slack 消息模板，改日期就能发：Hi team, just a heads-up: I'll be OOO next week for Chinese New Year. It's a public holiday in China. Marco will cover for me. I've set an out of office reply on email, and I'll be back on Monday, Feb 15. For anything urgent, please ping Marco. Thanks!
#26 新人入职聊天：我们这里怎么远程工作 | Mei 刚加入完全远程的公司 Oakline，这是她的第一份远程工作；团队负责人 Tom 在第一次 1 对 1 里给她讲团队的工作方式。
@ Tom, Mei
A: Hi Mei, welcome to Oakline! How's your first week going? | 嗨 Mei，欢迎来到 Oakline！第一周过得怎么样？
B: Good, thanks! It's my first {remote} job, so everything feels a bit new. | 挺好的，谢谢！这是我第一份远程工作，所以一切都有点新鲜。
A: {Totally normal}. What was your setup before? | 很正常。你之前是什么工作方式？
B: A {hybrid} role. Three days in the office, two at home. | 混合办公。三天在公司，两天在家。
A: Got it. Here we're a fully {distributed team}. Twelve people, eight time zones. | 明白。我们这里是完全分布式的团队，十二个人，八个时区。
B: Wow. So how do you have meetings? | 哇。那你们怎么开会？
A: Mostly we don't! We work {async}. Standup is just a Slack thread. | 基本不开！我们异步工作。站会就是一个 Slack 帖子。
B: What if I miss an important call? | 那如果我错过了一个重要的会呢？
A: There's always a {recording}, plus notes in Notion. | 永远有录像，Notion 里也有会议记录。
~ 远程怎么沟通
B: Is there anything I should know about {communication} here? | 这里在沟通方面有什么我需要知道的吗？
A: Yes. {Write things down}. And be {transparent}. If you're stuck, say it early. | 有。凡事写下来。还有要透明，卡住了就早点说。
B: Even small stuff? | 小事也要说？
A: Especially small stuff. When people {communicate} early, nobody gets surprised. | 尤其是小事。大家早点沟通，就没人会被突然吓一跳。
B: Makes sense. And how do people know what I'm working on? | 有道理。那大家怎么知道我在做什么？
A: Post short updates in the team channel. Keep your work {visible}. | 在团队频道发简短的更新。让大家看得到你的工作。
B: Got it. Will we have one-on-ones? | 明白。我们会有 1 对 1 吗？
A: Yep. I'll {check in} with you every Monday. Just a quick call. | 有。我每周一会和你碰一下，就是个简短的电话。
~ 自律和边界
B: {To be honest}, my biggest worry is staying focused at home. | 说实话，我最担心的是在家能不能集中注意力。
A: {That's fair}. But we hired you because you're {self-motivated}. We {trust} you. | 可以理解。但我们招你就是因为你自驱。我们信任你。
B: Thanks. So nobody tracks my hours? | 谢谢。那就没人盯我的工时？
A: Nope. You have full {autonomy} over your schedule. We care about results. | 没有。你的时间完全由你自己安排。我们只看结果。
B: Nice. What about feeling lonely? I've heard {isolation} is a real thing. | 不错。那孤独感呢？听说远程会觉得很孤立。
A: It is. Some of us work from a {coworking space} a few days a week. The company pays for it. | 确实会。我们有人每周去几天联合办公空间，公司报销。
B: Oh, {that's a nice perk}. | 哦，这个福利不错。
A: And please protect your {work-life balance}. Set clear {boundaries}. | 还有，请保护好你的工作生活平衡。给自己定好界限。
B: Like turning off Slack after dinner? | 比如晚饭后关掉 Slack？
A: Exactly. If it's really urgent, we'll call you. {Everything else can wait} till morning. | 对。真有急事我们会打电话。其他的都可以等到第二天早上。
* We work async, so ... | 我们是异步协作，所以…… | We work async, so please don't expect instant replies. | 我们是异步协作，所以别指望消息秒回。
* Just a heads-up: I'm stuck on ... | 提前说一声：我卡在……了 | Just a heads-up: I'm stuck on the auth flow. Can someone take a look? | 提前说一声：我卡在登录流程上了，有人能帮忙看看吗？
* I'll check in with you on ... about ... | 我……再找你对一下…… | I'll check in with you on Thursday about the API docs. | 周四我再找你对一下 API 文档的事。
* Is there a recording of ...? | ……有录像吗？ | Is there a recording of yesterday's demo? | 昨天的演示有录像吗？
* I usually log off at ... my time. If it's urgent, ... | 我一般在我这边……下线，急事的话…… | I usually log off at 8 p.m. my time. If it's urgent, just call me. | 我一般在我这边晚上八点下线，急事的话直接打电话给我。
! 面试时介绍自己的远程工作习惯，可以直接背：I've worked on a distributed team before, so I'm used to async work. I'm self-motivated, and I keep my work visible with short daily updates. I communicate early when I'm stuck, and I'm always happy to check in on a call. I also set clear boundaries, because good work-life balance makes me better at my job.
#27 自己写索引器，还是用托管服务？ | CTO Nina 在纠结链上数据要自己写索引器还是用托管的 subgraph，来问后端开发 Diego 的意见。
@ Nina, Diego
A: Diego, I need your opinion. {Should} we build our own indexer, or use a hosted one? | Diego，我想听听你的意见。我们是自己写索引器，还是用托管的？
B: Hmm. {It depends}. How much data are we talking about? | 嗯，看情况。我们说的数据量有多大？
A: All swaps on our pools. {Maybe} a million events a month. | 我们池子里所有的兑换。大概每月一百万个事件。
B: Then {honestly}, I'd go with a hosted subgraph first. | 那说实话，我会先用托管的 subgraph。
A: Why? | 为什么？
B: {I feel like} building our own is a lot of work for a team of four. | 我感觉自己写的话，对四个人的团队来说工作量太大了。
A: How long would ours take? | 我们自己写要多久？
B: {I'd say} six to eight weeks. {Probably} more, with testing. | 我估计六到八周。算上测试可能更久。
~ 不同意见
A: Okay. But Sam thinks a hosted service {might} be too slow for us. | 好。但 Sam 觉得托管服务对我们来说可能太慢。
B: {That's fair}. {Perhaps} we can test it before we decide. | 有道理。或许我们可以先测一下再决定。
A: How? | 怎么测？
B: I can set up a subgraph in two days. If it's too slow, we {consider} building our own. | 我两天就能搭一个 subgraph。如果太慢，我们再考虑自己写。
A: Two days? That's {worth} it. | 两天？那值得。
B: {Definitely}. And I {believe} most of our queries are simple anyway. | 绝对值得。而且我觉得我们大部分查询本来就很简单。
A: Okay. So what do you {recommend} we tell Sam? | 好。那你建议我们跟 Sam 怎么说？
B: That we start simple. Personally, I {would rather} ship fast than build the perfect system. | 就说我们先从简单的做起。我个人宁愿快点上线，也不想造一个完美的系统。
~ 写成提案
A: I like it. Can you {write it up} for the team? | 我喜欢这个想法。你能写个文档给团队吗？
B: Sure. I'll {propose} a two-week trial, with clear numbers. | 行。我会提议试用两周，配上明确的指标。
A: Nice. What numbers? | 不错。什么指标？
B: Query speed, cost, and how often it breaks. If it fails, we switch. {No hard feelings}. | 查询速度、成本，还有多久出一次故障。不行就换，谁也不怪谁。
A: Ha. You know Sam will {push back}. | 哈。你知道的，Sam 肯定会反对。
B: That's okay. He's usually right about performance. {Let the data decide}. | 没关系。他在性能上通常都是对的。让数据说话。
A: {Fair enough}. Can you send it by Thursday? | 有道理。周四前能发出来吗？
B: {You got it}. | 没问题。
* I'd say ... | 我估计／我觉得…… | I'd say we need two more days for testing. | 我估计测试还要两天。
* I'd recommend + -ing | 我建议…… | I'd recommend using a multisig for the treasury wallet. | 我建议金库钱包用多签。
* It's worth + -ing | ……是值得的 | It's worth asking the client before we change the design. | 改设计之前问一下客户是值得的。
* Have you considered + -ing? | 你考虑过……吗？（委婉建议） | Have you considered caching the token prices? | 你考虑过把代币价格缓存起来吗？
* I would rather A than B. | 我宁愿 A，也不想 B | I would rather delay the launch than skip the audit. | 我宁愿推迟上线，也不想跳过审计。
! 会上发表意见的万能结构：Honestly, I'd say we should start simple. I believe a hosted service is good enough for now, but it depends on the data size. I'd recommend a two-week trial. If it's too slow, we might consider building our own. Either way, it's definitely worth testing first.
#28 跟客户的周会：谁在等谁 | 自由职业开发者 Jun 在给 Rachel 的 NFT 票务创业公司做项目，每周和她开一次会同步进度、追还没到位的东西。
@ Jun, Rachel
A: Hi Rachel! Thanks for making time. Quick {progress} update? | 嗨 Rachel！谢谢你抽出时间。我简单同步一下进展？
B: Please. How's the ticket page going? | 好的。票务页面做得怎么样了？
A: Good. The checkout flow is done, and the mint contract is {in progress}. | 挺好。结账流程做完了，铸造合约正在做。
B: Nice. Is anything on testnet {yet}? | 不错。有东西部署到测试网了吗？
A: Not {yet}. I want to finish the tests first. Hopefully by Thursday. | 还没有。我想先把测试写完。希望周四之前。
B: Sounds good. Anything blocking you? | 好的。有什么卡住你的吗？
A: Two things. First, I'm {still} waiting for the mobile designs. | 两件事。第一，我还在等移动端的设计稿。
B: Oh, I thought Emma {already} sent those. | 哦，我以为 Emma 已经发了。
A: Not yet. I {followed up} with her on Monday, but {no reply so far}. | 还没。我周一跟她跟进过，但到现在还没回音。
B: Hmm. Let me {loop in} Emma on the email thread. | 嗯。我把 Emma 拉进邮件里。
~ 待定的事情
B: And I'll give her a {nudge} on Slack. What's the second thing? | 我也在 Slack 上催她一下。第二件事是什么？
A: The domain. It's {pending} on your side. Who has access to the DNS? | 域名。这件事卡在你们那边。谁有 DNS 的权限？
B: {Good question}. Our old agency, I think. Can we {circle back} to that on Friday? | 好问题。我想是我们之前的外包公司。我们周五再聊这个行吗？
A: Sure. I'll send you a {reminder} on Thursday. | 可以。我周四发个提醒给你。
B: Please do. Oh, and {remind} me to ask about the launch date too. | 好的。对了，也提醒我问一下上线日期。
A: Will do. | 好的。
~ 会议收尾
A: Okay, quick recap of the {action items}. Emma sends the mobile designs. | 好，快速回顾一下待办。Emma 发移动端设计稿。
B: {Noted}. | 收到。
A: You find out who owns the DNS. And I finish the contract tests. | 你确认 DNS 在谁手上。我把合约测试写完。
B: Perfect. Let's {touch base} again on Friday. | 完美。我们周五再碰一下。
A: Sounds good. I'll {keep you posted} if anything changes. | 好的。有任何变化我随时告诉你。
B: Thanks, Jun. {I really appreciate the clear updates}. | 谢谢 Jun。你的更新总是很清楚，真的很感谢。
* Just following up on ... | 跟进一下…… | Just following up on the invoice I sent last week. | 跟进一下我上周发的发票。
* Friendly reminder: ... | 友情提醒：…… | Friendly reminder: please review my PR before Friday. | 友情提醒：请在周五前帮我看一下 PR。
* I'm still waiting for ... | 我还在等…… | I'm still waiting for the API keys from your team. | 我还在等你们团队的 API key。
* Let's circle back to ... (on Friday / later). | ……我们（周五 / 回头）再聊 | Let's circle back to the budget once we have the designs. | 预算的事等设计稿出来我们再聊。
* I'll keep you posted on ... | ……有进展我随时告诉你 | I'll keep you posted on the audit results. | 审计结果有进展我随时告诉你。
! 跟进邮件模板，改几个词就能发给客户：Hi Rachel, just following up on the mobile designs. Quick progress update: the checkout flow is already done, and the mint contract is in progress. I'm still waiting for DNS access, so the domain is pending. Friendly reminder: we'll touch base on Friday. I'll keep you posted! Best, Jun
#29 第一次发版前，先把流程搞清楚 | Ravi 刚加入 Nova Labs，下周要负责他的第一次合约升级发布。DevOps 负责人 Sofia 带他把发布流程从头走一遍。
@ Sofia, Ravi
B: Hey Sofia, can you {walk me through} our release {process}? I'm doing my first one next week. | 嘿 Sofia，能带我过一遍我们的发布流程吗？下周我要第一次发版。
A: Sure! Let's go {step by step}. There are three {phases}: testnet, audit, and mainnet. | 当然！我们一步一步来。分三个阶段：测试网、审计、主网。
B: Okay. What happens {before} testnet? | 好。上测试网之前要做什么？
A: Your PR needs two approvals. {Once} it's approved, CI deploys it to Sepolia automatically. | 你的 PR 需要两个人批准。一旦批准，CI 会自动部署到 Sepolia。
B: Oh, nice. So the whole {workflow} lives in GitHub Actions? | 哦，不错。所以整个工作流都在 GitHub Actions 里？
A: {Pretty much}. Then QA tests it on testnet for two or three days. | 差不多。然后 QA 在测试网上测两三天。
B: And what do I do {while} QA is testing? | 那 QA 测的时候我做什么？
A: Write the release notes. And fix bugs {as soon as} they report them. | 写发布说明。他们一报 bug 你就马上修。
~ 审计和主网
B: Got it. When does the audit start? | 明白。审计什么时候开始？
A: {After} QA signs off. But we book the auditors {beforehand}, like a month early. | QA 签字确认之后。不过审计方要提前约，大概提前一个月。
B: A month? Wow. | 一个月？哇。
A: Yeah, good auditors are busy. {During} the audit, we freeze the contract code. | 对，好的审计方都很忙。审计期间，合约代码要冻结。
B: Can I work on the frontend {at the same time}? | 那我能同时做前端吗？
A: Sure. Frontend and docs can move {in parallel}. Just no contract changes. | 可以。前端和文档可以并行推进。就是合约不能动。
B: {Makes sense}. And what's the last {stage}? | 有道理。那最后一个阶段呢？
A: Mainnet. First, a script deploys the new implementation contract. | 主网。首先，脚本部署新的实现合约。
B: And then we upgrade the proxy? | 然后再升级代理合约？
A: Right, but only after three of our five multisig signers approve it. The {order} matters. | 对，但必须等五个多签签名人里有三个批准之后。顺序很重要。
~ 发布之后
B: What do we do {afterwards}? | 那之后做什么？
A: We watch the dashboards for an hour and post in the announcements channel. Then we celebrate. | 我们盯一个小时监控面板，然后在公告频道发通知。再然后就庆祝。
B: Ha, {I like that part}. Can I {shadow} you on the next release first? | 哈，我喜欢这一步。下次发版我能先跟着你看一遍吗？
A: Of course. {Better safe than sorry}. | 当然。小心驶得万年船。
* Can you walk me through ...? | 你能带我过一遍……吗？ | Can you walk me through the deploy script? | 你能带我过一遍部署脚本吗？
* First, ... Then, ... After that, ... Finally, ... | 首先……然后……之后……最后…… | First, open a PR. Then, wait for CI. After that, ask for a review. Finally, merge it. | 先开 PR，然后等 CI，之后找人 review，最后合并。
* Once ..., ... | 一旦……就…… | Once the tests pass, the PR merges automatically. | 测试一通过，PR 就会自动合并。
* While ..., you can ... | 在……的时候，你可以…… | While the build is running, you can update the docs. | 构建跑着的时候，你可以去更新文档。
* A and B can run in parallel. | A 和 B 可以并行 | The frontend work and the audit can run in parallel. | 前端开发和审计可以并行。
! 用「先后词」讲一遍发布流程，背下来就能在会上用：Before you deploy, run the tests. Once the PR is approved, CI deploys to testnet. While QA is testing, write the release notes. After QA signs off, the audit starts. During the audit, don't touch the contracts, but the frontend can move in parallel. Then we deploy to mainnet, and afterwards we watch the dashboards.
#30 一场网很差的客户会议 | 美国客户的产品负责人 Olivia 临时拉了一个会，她的团队都在线；外包开发 Kevin 在中国，晚上十点上线，网络偏偏不给力。
@ Olivia, Kevin
A: Hi Kevin! Thanks for {hopping on a call} on such short notice. | 嗨 Kevin！谢谢你这么临时还上线开会。
B: Of course. Hi everyone! | 应该的。大家好！
A: Kevin? I think {you're on mute}. | Kevin？你好像静音了。
B: Oops, sorry! {Can you hear me} now? | 哎呀，抱歉！现在能听到吗？
A: Yep, {loud and clear}. Sorry the invite was so {last-minute}. | 能，很清楚。抱歉邀请发得这么临时。
B: {No worries}. Things move fast before a launch. | 没事。上线前事情就是变得快。
A: True. Heads-up, I have a {hard stop} at 10, so let's {keep it short}. | 是啊。先说一下，我十点必须结束，所以长话短说。
B: Sounds good. | 好的。
A: Great. {Let's get started}. | 好，我们开始吧。
~ 网不好，人也忙
A: So, our CEO wants a new pricing page before the launch. Can you {fit it in} this week? | 是这样，我们 CEO 想在上线前加一个新的价格页。你这周能塞进去吗？
B: Hmm, I'm a bit worried. I'm still on the wallet flow, and... | 嗯，我有点担心。我手上还有钱包流程，而且……
A: Sorry, you're {cutting out}. Can you say that again? | 抱歉，你的声音断断续续的。能再说一遍吗？
B: Sorry! My Wi-Fi is bad today. I said I don't have much {bandwidth} this week. | 抱歉！我今天网很差。我是说我这周没什么余力了。
A: Ha. Bad Wi-Fi and no bandwidth. {Rough day}! | 哈，网没带宽，人也没带宽。今天真不顺！
B: Ha, exactly. Wait, is my video {frozen}? | 哈，没错。等一下，我的画面卡住了吗？
A: Yeah, a little. Maybe turn off your camera? | 嗯，有一点。要不把摄像头关了？
B: Done. Okay, what if I start the pricing page on Monday and push the wallet flow by two days? | 关了。那这样，我周一开始做价格页，钱包流程往后推两天，行吗？
A: That works for us. Can you put the new dates in the {chat}? | 我们这边可以。你能把新的日期发到聊天框里吗？
B: Sure, typing it now. | 好，我现在就打。
~ 收尾
A: Okay, it's 9:55. Let's {wrap up}. Any questions from the team? Just {raise your hand}. | 好，9 点 55 了。我们收个尾。团队还有问题吗？举个手就行。
B: I see Mark's hand. Oh, he just {dropped off}. | 我看到 Mark 举手了。哦，他刚掉线了。
A: Ha! His Wi-Fi is worse than yours. I'll message him later. At least we won't {run over} today. | 哈！他的网比你的还差。我回头给他发消息。至少今天不会超时了。
B: Great. I'll {hop off} and start on the pricing page. | 太好了。那我先下线，开始做价格页。
A: Thanks, Kevin. {Talk soon}! | 谢谢 Kevin。回头聊！
* Sorry, you're cutting out. Can you say that again? | 抱歉，你声音断断续续的，能再说一遍吗？ | Sorry, you're cutting out. Can you say the last part again? | 抱歉，你声音断了，能把最后那部分再说一遍吗？
* I have a hard stop at ..., so ... | 我……点必须结束，所以…… | I have a hard stop at 11, so let's start with the most important item. | 我 11 点必须结束，所以我们先从最重要的事说起。
* Can you hop on a call (for ... minutes)? | 你能上线开个（……分钟的）会吗？ | Can you hop on a call for ten minutes? I want to show you the bug. | 你能上线开十分钟的会吗？我想给你看看这个 bug。
* I don't have the bandwidth to ... | 我没精力／余力再…… | I don't have the bandwidth to review three PRs today. | 我今天没精力看三个 PR 了。
* Let's wrap up. / To wrap up, ... | 我们收尾吧。／总结一下…… | To wrap up, Kevin owns the pricing page, and Olivia will update the timeline. | 总结一下，价格页 Kevin 负责，Olivia 来更新时间表。
! 视频会议救命句，一整套背下来：开场 Thanks for hopping on. I have a hard stop at 10, so I'll keep it short. Let's get started. 出问题 Sorry, I was on mute. Can you hear me now? / Sorry, you're cutting out. / I think my video is frozen. 收尾 Let's wrap up. I'll put the notes in the chat. I need to hop off now. Thanks, everyone!
#31 支付小组的早间站会 | 支付小组只有 Lena（工程经理）和 Kevin 两个人，每天早上在 Zoom 上开 15 分钟站会。
@ Lena, Kevin
A: Morning, Kevin! Let's {kick things off}. Do you want to go first? | 早，Kevin！咱们开始吧。你先来？
B: Sure. {Quick update} from my side. Yesterday I finished the refund API. | 好。我这边简单同步一下。昨天我把退款接口做完了。
A: Nice. And today? | 不错。今天呢？
B: Today I'll {pick up} the next {ticket}, the one about failed payments. | 今天我会接下一个工单，就是失败支付那个。
A: PAY-212? I think that one was {carried over} from last sprint. | PAY-212 吗？我记得那个是上个 sprint 顺延过来的。
B: Yeah, that's the one. Honestly, I have a lot {on my plate} this week. | 对，就是它。说实话，我这周手上事挺多的。
A: Okay, {good to know}. Any {blockers}? | 好，知道了。有什么卡点吗？
B: One. I'm {blocked} on the webhook {task}. I still don't have the API key for the test environment. | 有一个。webhook 那个任务我卡住了，测试环境的 API key 我还没拿到。
A: Ah, {that's on me}. I'll ask DevOps right after this and {unblock} you. | 啊，这个怪我。会后我马上去找 DevOps，帮你解决。
B: Thanks! That would really help. | 谢谢！那真帮大忙了。
~ 轮到 Lena
B: Your turn. How's the dashboard going? | 该你了。仪表盘做得怎么样？
A: {Almost done}. I just need to fix the date filter. | 快好了。就差把日期筛选修一下。
B: And the review for my PR? | 那我那个 PR 的 review 呢？
A: Sorry, I didn't {get to} it yesterday. It's the first thing on my list today. | 抱歉，昨天没顾上。今天第一件事就是它。
B: {No rush}. What about the security audit? | 不急。那安全审计呢？
A: {Nothing new} there. It's {same as yesterday}. We're still waiting on the auditors. | 那边没新进展，跟昨天一样，还在等审计方。
~ 会后再聊
B: By the way, should we change how we store failed payments? I have a few ideas. | 对了，失败支付的存储方式要不要改一下？我有几个想法。
A: Good question, but that could take a while. Let's put it in the {parking lot}. | 好问题，不过这个可能要聊很久。先放进待议清单吧。
B: Sure. Anything we {take offline}, I'll add to the {standup} doc. | 好。需要会后聊的，我都加到站会文档里。
A: Perfect. Can we {hop on a call} at two? | 完美。两点我们连个线？
B: {Works for me}. | 我可以。
A: Great. That's it for today. Thanks, Kevin! | 好，今天就到这儿。谢谢 Kevin！
* Quick update from my side: ... | 我这边简单同步一下：…… | Quick update from my side: the login bug is fixed and deployed to staging. | 我这边简单同步一下：登录 bug 修好了，已经部署到 staging。
* Yesterday I ..., and today I'll ... | 昨天我……，今天我会…… | Yesterday I reviewed two PRs, and today I'll start on the search page. | 昨天我看了两个 PR，今天开始做搜索页。
* I'm blocked on ... I need ... from ... | 我卡在……上，需要……提供…… | I'm blocked on the deploy. I need access to AWS from someone on DevOps. | 我卡在部署上了，需要 DevOps 那边给我开 AWS 权限。
* I didn't get to ... yet. I'll ... | ……我还没顾上，我会…… | I didn't get to the docs yet. I'll do them after lunch. | 文档我还没顾上写，午饭后写。
* Good point. Can we take this offline? | 好问题，这个我们会后再聊？ | Good point. Can we take this offline? I'll ping you right after standup. | 好问题，这个会后再聊吧？站会一结束我就找你。
! 背熟这段站会发言，明天就能用：Quick update from my side. Yesterday I finished the refund API. Today I'll pick up the next ticket. I have a lot on my plate, but the webhook task is almost done. One blocker: I'm blocked on the API key, so I need someone to unblock me. The rest is same as yesterday. Anything else, let's take offline.
#32 少了一个人的 Sprint 计划会 | Driftwood 做 DeFi 资产看板，产品负责人 Aisha 和技术负责人 Tom 在周一的计划会上决定接下来两周做什么。
@ Aisha, Tom
A: Okay, welcome to {sprint planning}. It's a two-week {sprint}, starting today. | 好，欢迎来到 Sprint 计划会。这轮两周，今天开始。
B: Before we start, {a heads-up} on {capacity}. Marco is out next week, so we're one person short. | 开始前先提个醒，关于人手：Marco 下周休假，所以我们少一个人。
A: Got it. What's our {velocity} been lately? | 明白。我们最近的速度是多少？
B: Around thirty {story points}. Without Marco, I'd say twenty-two, maybe twenty-four. | 大概 30 个点。少了 Marco，我估计 22，最多 24。
A: Okay. Let's agree on the {sprint goal} first. I'd like it to be: users can see their staking rewards. | 好。我们先定 Sprint 目标。我希望是：用户能看到自己的质押收益。
B: {Makes sense}. That's part of the rewards {epic}, right? | 合理。这是收益那个大需求的一部分，对吧？
A: Exactly. I moved every {user story} for it to the top of the {backlog}. | 对。相关的每个用户故事我都挪到需求池最上面了。
~ 估点
B: Did these all go through {refinement}? Some of them look new. | 这些都过过需求梳理会吗？有几个看着是新的。
A: Most did. The rewards chart story is new, though. | 大部分过了。不过收益图表那个是新的。
B: Then let's do a quick {sizing}. What are the {acceptance criteria}? | 那我们快速估一下。验收标准是什么？
A: Daily rewards for the last 30 days, and the chart has to work on mobile. | 显示最近 30 天每天的收益，而且图表要能在手机上用。
B: Hmm, mobile adds a lot. My {estimate} is eight points. | 嗯，手机端工作量不小。我估 8 个点。
A: Eight? That's {more than I expected}. Can we cut the {scope}? | 8 个？比我想的多。能砍点范围吗？
B: Sure. If we skip mobile for now, it's more like a five. | 可以。手机端先不做的话，大概 5 个点。
~ 敲定承诺
A: Let's do that. So what can we realistically {commit to}? | 那就这样。那我们实际上能承诺做完哪些？
B: The rewards API, the chart, and the CSV export. That's about twenty-two points. | 收益接口、图表和 CSV 导出，大概 22 个点。
A: And the email alerts? | 那邮件提醒呢？
B: Let's make that a {stretch goal}. If we finish early, we'll {pull it in}. | 那个做弹性目标吧。如果提前做完，再把它拉进来。
A: {Fair enough}. I'd rather we {under-promise and over-deliver}. | 有道理。我宁愿少承诺、多交付。
B: Agreed. I'll update the board right after the call. | 同意。会后我马上更新看板。
A: Perfect. Thanks, Tom. Let's {have a good sprint}! | 完美。谢谢 Tom，这轮顺顺利利！
* Before we start, a heads-up on ... | 开始前先提醒一下…… | Before we start, a heads-up on the release: it moved to Thursday. | 开始前先提醒一下发布的事：改到周四了。
* My (rough) estimate is ..., mainly because ... | 我（粗）估是……，主要因为…… | My rough estimate is five points, mainly because of the new API. | 我粗估 5 个点，主要是因为新接口。
* If we skip / cut ..., it's more like ... | 如果先不做……，大概就是…… | If we skip the animations, it's more like a three. | 如果先不做动画，大概 3 个点。
* What can we realistically commit to? | 我们实际上能承诺做完什么？ | Given the holidays, what can we realistically commit to this sprint? | 考虑到放假，这个 sprint 我们实际能承诺做完什么？
* Let's make ... a stretch goal. | 把……当作弹性目标吧。 | Let's make dark mode a stretch goal. | 深色模式就当弹性目标吧。
! 计划会发言模板：Our sprint goal is: users can see their rewards. Our velocity is about thirty story points, but we're at reduced capacity, so let's commit to twenty-two. This story is part of the rewards epic. It went through refinement, and the acceptance criteria are clear. My estimate is a five. If it's too big, let's cut the scope. Anything extra from the backlog is a stretch goal.
#33 门票转让功能的需求讨论 | Tixly 是一家做 NFT 电子门票的创业公司，前端开发 Marco 读完需求文档后，和产品经理 Hannah 开了个短会。
@ Hannah, Marco
A: Hey Marco, thanks for jumping on. Did you get a chance to read the {spec}? | 嗨 Marco，谢谢你抽空上线。需求文档你看了吗？
B: Yeah, I went through it last night. I have a few questions. | 看了，昨晚过了一遍。我有几个问题。
A: {Fire away}. | 你问吧。
B: So the main {feature} is ticket transfer, right? A user sends their ticket to a friend. | 主要功能是门票转让，对吧？用户把票转给朋友。
A: Exactly. That's the core {use case}. Our biggest {stakeholder}, the event organizer, really wants it. | 对，这是核心使用场景。我们最大的合作方，就是活动主办方，非常想要这个。
B: Got it. The {mockups} look great. But what happens if the friend doesn't have a wallet? | 明白。设计稿很好看。不过如果朋友没有钱包怎么办？
A: {Good catch}. That's an {edge case} we haven't covered yet. | 问得好，这个边界情况我们还没考虑。
B: And what if the event already started? Can they still transfer? | 还有，如果活动已经开始了呢？还能转吗？
A: Hmm. My {assumption} was no transfers after check-in opens. Let me double-check with the organizer. | 嗯，我原本的理解是检票开始后就不能转了。我跟主办方再确认一下。
~ 先做 MVP
B: One more thing. We launch in three weeks, right? That's a pretty tight {constraint}. | 还有一件事。我们三周后上线对吧？时间挺紧的。
A: I know. So what can we {realistically} ship? | 我知道。那我们实际能上线什么？
B: For the {MVP}, I'd focus on the {must-haves}: transfer by wallet address and a clear confirmation step. | MVP 的话，我会专注在必须有的功能：按钱包地址转让，加一个清楚的确认步骤。
A: What about transfer by email? Sales really wants it. | 那用邮箱转让呢？销售那边特别想要。
B: Honestly, that's a {nice-to-have}. It needs embedded wallets, which is a whole new project. | 说实话，那个算锦上添花。它需要内嵌钱包，那是一个全新的项目了。
A: So you think it's {out of scope} for this release? | 所以你觉得它不在这个版本的范围内？
B: I'd say so. It's a {trade-off}. We ship on time, but some users need a wallet first. | 我觉得是。这是个取舍：我们能按时上线，但有些用户得先装个钱包。
A: Hmm, okay. {I can live with that}. | 嗯，好吧，我能接受。
B: Cool. You're the {product manager}, so {it's your call}. | 好。你是产品经理，你来定。
~ 下一步
A: Okay, my call is: email transfer goes to the backlog. | 好，我的决定是：邮箱转让放进需求池。
B: {Sounds good}. Can we also get designs for the error states? | 好的。错误状态也能出个设计吗？
A: Sure. Jenny made rough {wireframes} last week. I'll ask her to finish them. | 可以。Jenny 上周画了粗略的线框图，我让她做完。
B: Great. Once the {user flow} is final, I'll break it into tickets. | 好。用户流程定下来以后，我就拆成工单。
A: Perfect. And I'll update the {requirements} doc with everything we agreed today. | 完美。我也会把今天定下来的都更新到需求文档里。
* What happens if ...? | 如果……会怎么样？ | What happens if the user closes the tab during payment? | 如果用户在付款时关掉了页面会怎么样？
* My assumption is that ... Is that right? | 我的理解是……，对吗？ | My assumption is that admins can see all orders. Is that right? | 我的理解是管理员能看到所有订单，对吗？
* For the MVP, I'd focus on ... | MVP 阶段我会专注于…… | For the MVP, I'd focus on login and payments. | MVP 阶段我会专注在登录和支付上。
* That's a nice-to-have, not a must-have. | 那是锦上添花，不是必须的。 | Animations are a nice-to-have, not a must-have. | 动画是锦上添花，不是必须的。
* It's a trade-off: we ..., but ... | 这是个取舍：我们能……，但…… | It's a trade-off: we save two weeks, but the first version is less flexible. | 这是个取舍：我们能省两周，但第一版没那么灵活。
! 接需求时背这段，能帮你挡掉一半的返工：I read the spec. The main feature is clear, and I understand the use case. I have a few questions about edge cases. My assumption is that ... Is that right? Given our time constraint, for the MVP I'd focus on the must-haves. The rest is a nice-to-have, so let's call it out of scope for now. It's a trade-off, but it's your call.
#34 每周二的 Bug 分诊会 | Lumen 是一款手机加密钱包，QA 工程师 Yuki 和开发 Omar 每周二一起在 Linear 上过一遍新进来的 bug。
@ Yuki, Omar
A: Hi Omar. Ready for {triage}? We have twelve new tickets this week. | 嗨 Omar，准备好分诊了吗？这周进来了十二个新工单。
B: Twelve? {Oh boy}. Okay, let's go. | 十二个？天哪。好吧，开始。
A: First one: "Balance shows zero after app update." The {reporter} is someone from support. | 第一个：「更新 App 后余额显示为零。」提单的是客服那边的人。
B: Hmm, I think we fixed that last week. Can you check if it's a {duplicate}? | 嗯，我记得上周修过了。你能看下是不是重复的吗？
A: Yep, it's the same as LUM-341. I'll close it and link the two. | 对，和 LUM-341 是一样的。我关掉它，把两个关联起来。
B: Great. Next? | 好，下一个？
A: "Send button is hidden on small screens." I'd say the {severity} is high. People can't send money. | 「小屏幕上看不到发送按钮。」我觉得严重程度是高，用户没法转账。
B: Agreed. {Assign} it to me. I'll look at it today. | 同意。指派给我，我今天看。
A: Done. You're the {assignee}. I'll add the "iOS" {label} too. | 好了，你是负责人。我再加个「iOS」标签。
B: Thanks. Should we set a {due date}? | 谢谢。要设个截止日期吗？
A: Let's say Friday. It needs to go into the next release. | 就周五吧，它得跟下个版本一起发。
~ 不修的和太大的
A: Next one: "Dark mode colors look a bit off on the settings page." | 下一个：「设置页面的深色模式颜色有点不对。」
B: Honestly, we're redesigning that page next month anyway. | 说实话，那个页面下个月反正要重做。
A: So, {won't fix}? | 那就「不修复」？
B: Yeah. Can you leave a {comment} explaining why? I don't want the reporter to {feel ignored}. | 对。你能留个评论说明原因吗？我不想让提单的人觉得被无视了。
A: Sure. And this big one: "Add Ledger support." That's {way too much} for one ticket. | 好的。还有这个大的：「支持 Ledger 硬件钱包。」一个工单装不下这么多。
B: Let's split it into {subtasks}: connection, signing, and UI. | 拆成几个子任务吧：连接、签名和界面。
~ 整理看板
A: By the way, the {board} is {a bit of a mess}. There are old tickets in the {to-do} column from March. | 对了，看板有点乱。待办那列里还有三月份的老工单。
B: {My bad}. Some of those are actually done. I forgot to update them. | 我的锅。有几个其实做完了，我忘了更新。
A: No worries. The ones you finished should be {marked as} done. | 没事。做完的那些标记成已完成就行。
B: Will do. Oh, and LUM-298 is {resolved}. I deployed the fix yesterday. | 好的。哦对了，LUM-298 已经解决了，修复昨天部署了。
A: Hmm, I tested it this morning. It still happens on Android. | 嗯，我今天早上测过，安卓上还会出现。
B: Seriously? Okay, {reopen} it and assign it back to me. | 真的假的？好吧，重新打开，再指派给我。
A: Will do. {That's a wrap} for today! | 好的。今天就到这儿！
* Can you check if it's a duplicate of ...? | 你能看下它是不是和……重复了吗？ | Can you check if it's a duplicate of the login bug from last week? | 你能看下它是不是和上周那个登录 bug 重复了吗？
* I'd say the severity is ..., because ... | 我觉得严重程度是……，因为…… | I'd say the severity is low, because there's an easy workaround. | 我觉得严重程度是低，因为有简单的绕过办法。
* Closing this as ... because ... Feel free to reopen if ... | 因为……，按……关闭。如果……可以随时重新打开。 | Closing this as won't fix because we're removing this page. Feel free to reopen if you still need it. | 因为这个页面要下线了，按「不修复」关闭。如果你还需要可以随时重新打开。
* Let's split it into subtasks: ..., ..., and ... | 拆成几个子任务吧：……、……和…… | Let's split it into subtasks: API, UI, and tests. | 拆成几个子任务吧：接口、界面和测试。
* Fixed in ... Can you verify on ...? | 已在……中修复，你能在……上验证一下吗？ | Fixed in PR #482. Can you verify on staging? | 已在 PR #482 里修复，你能在 staging 上验证一下吗？
! 关单留言模板（复制改改就能用）：Thanks for reporting this! It's a duplicate of LUM-341, so I'm closing it and adding a comment there. The assignee is Omar, the severity is high, and the due date is Friday. Once it's resolved, we'll mark it as done on the board. Feel free to reopen if it happens again.
#35 救命，我的分支冲突了 | Kevin 在 Orbit Labs 做前端，早上合并 main 时一下子出了三个文件的冲突，他在 Slack 上叫了资深开发 Sam 来帮忙看。
@ Kevin, Sam
A: Hey Sam, {got a minute}? I think I {messed up} my {branch}. | 嗨 Sam，有空吗？我好像把我的分支搞砸了。
B: Sure. {Share your screen}. What happened? | 有。共享一下屏幕，怎么了？
A: I tried to {merge} main into my feature branch. Now I have a {merge conflict} in three files. | 我想把 main 合到我的功能分支，结果三个文件冲突了。
B: Ah, classic. The {main branch} moved a lot this morning. Two big PRs went in. | 啊，经典问题。main 今天早上变了很多，合进去两个大 PR。
A: Should I just delete everything and {clone} the {repository} again? | 我要不要干脆全删了，重新克隆仓库？
B: Ha, no! {Don't panic}. First, abort the merge with git merge --abort. | 哈，别！别慌。先用 git merge --abort 把合并中止掉。
A: Done. But I also have some changes I haven't committed yet. | 好了。不过我还有一些没提交的改动。
B: Then {stash} them for now. We'll get them back later. | 那先暂存起来，等会儿再拿回来。
~ 用 rebase 理顺历史
B: Okay. This time, let's {rebase} on top of main. It keeps the history clean. | 好。这次我们基于 main 做变基，历史会更干净。
A: Got it. Hmm, I still get a conflict in the same file. | 明白。嗯，同一个文件还是冲突了。
B: That's expected. Fix it, then git add and rebase --continue. | 正常。改好以后，git add，然后 rebase --continue。
A: Done. Should I {push} now? Git says my branch has diverged. | 好了。现在推吗？Git 说我的分支已经分叉了。
B: Right. Rebase rewrites history, so use force-with-lease. Just never do that on a shared branch. | 对，变基改写了历史，所以用 force-with-lease 推。只是千万别在共享分支上这么干。
A: Pushed! Oh, I also have nine tiny {commits} like "fix typo". | 推上去了！哦，我还有九个小提交，都是「修错字」这种。
B: {No big deal}. We'll {squash} them when we merge the PR. | 没关系，合 PR 的时候压成一个就行。
~ 带上线的修复
A: One more question. Product wants my payment fix in today's release. | 还有个问题。产品想让我的支付修复跟今天的版本一起上。
B: Then {cherry-pick} that commit onto the release branch. Don't merge the whole feature. | 那就把那个提交单独挑到发布分支上，别把整个功能都合进去。
A: And if it breaks something? | 那要是出问题了呢？
B: We just {revert} it. That's the safe way, because it doesn't rewrite history. | 直接回退就行。这是最安全的办法，因为它不改写历史。
A: {Makes sense}. And after that, we {tag} the release? | 有道理。然后给这个版本打标签？
B: Yep, v2.3.1. Oh, and {pull} the latest main before you start anything new. | 对，v2.3.1。哦对了，开始新活之前先拉一下最新的 main。
A: Will do. By the way, I want to contribute to that open-source wallet library too. | 好的。对了，我还想给那个开源钱包库贡献代码。
B: Nice! {Fork} it first, and add the original repo as {upstream} so you can stay in sync. | 不错！先 fork，再把原仓库加成 upstream，这样能保持同步。
A: Thanks, Sam. {You're a lifesaver}. | 谢谢你 Sam，你真是救星。
* I have a merge conflict in ... Can you help me resolve it? | 我在……里有合并冲突，你能帮我解决一下吗？ | I have a merge conflict in the config file. Can you help me resolve it? | 我在配置文件里有合并冲突，你能帮我解决一下吗？
* I'm going to force push to ..., so don't pull for a minute. | 我要强推到……，先别拉代码。 | I'm going to force push to the feature branch, so don't pull for a minute. | 我要强推到功能分支，先别拉代码。
* Can you cherry-pick ... onto ...? | 你能把……挑到……上吗？ | Can you cherry-pick the gas fix onto the release branch? | 你能把那个 gas 修复挑到发布分支上吗？
* Let's revert it first and fix it properly later. | 先回退，之后再好好修。 | Checkout is down. Let's revert it first and fix it properly later. | 结账挂了，先回退，之后再好好修。
* Please rebase on top of main before ... | ……之前请先基于 main 变基。 | Please rebase on top of main before you merge. | 合并之前请先基于 main 变基。
! Git 一天的工作流，边念边想画面：pull the latest main → create a branch → commit your changes → push → open a PR. 冲突了？stash 你的改动，rebase on top of main，resolve the merge conflict. 合并时 squash. 线上要急修？cherry-pick 到发布分支，然后 tag 一个新版本。出了问题？revert，别慌。开源项目：fork → clone the repository → sync with upstream.
#36 第一次被 request changes | Jonas 在 Stackline（一家做链上支付 API 的公司）提了一个处理代币授权的 PR，资深工程师 Priya 留了二十条评论。两人开了个短会一起过。
@ Jonas, Priya
A: Hi Priya. Thanks for the {code review}. I saw you {requested changes} on my {pull request}. | 嗨 Priya，谢谢你帮我 review。我看到你在我的 PR 上点了要求修改。
B: Yeah. Sorry, there are a lot of comments. Don't worry, most of them are small. | 对。不好意思评论有点多，别担心，大部分都是小问题。
A: {No worries}. I'd rather hear it now than in production. | 没事。我宁愿现在听到，也不想上线后才发现。
B: Ha, exactly. Only one is a {blocking comment}. The allowance check runs after the transfer, not before. | 哈，没错。只有一条是必须改的：授权额度检查是在转账之后跑的，不是之前。
A: Oh no. You're right. That's a real bug. | 天哪，你说得对，这是个真 bug。
B: Yeah. Everything else is {non-blocking}. Mostly {nits}. | 是的。其他都不影响合并，大部分是小细节。
A: Like the variable names? | 比如变量名？
B: Right. You have a few snake_case functions, but our {naming convention} is camelCase. | 对。你有几个函数用了下划线命名，但我们的规范是小驼峰。
A: {Good catch}. I'll fix those. | 好眼力，我改掉。
~ 太长的函数
A: What about your comment on the big helper function? | 那你对那个大的工具函数的评论呢？
B: That one's just a suggestion. It's 200 lines, so {readability} isn't great. Maybe {refactor} it into smaller functions? | 那条只是建议。它有 200 行，可读性不太好。要不要重构成几个小函数？
A: Agreed. But can I do that in a {follow-up PR}? This one is already big. | 同意。不过能放到后续的 PR 里吗？这个已经够大了。
B: {Totally fair}. The {diff} is already 800 lines. | 完全合理。这个 diff 已经 800 行了。
A: {Lesson learned}. Next time I'll keep my PRs smaller. | 学到了。下次我把 PR 拆小一点。
B: One tip: do a quick {self-review} before you add {reviewers}. You'll catch half of the nits yourself. | 给你个建议：加评审人之前先自己过一遍，一半的小问题你自己就能发现。
~ 改完再看
A: Okay, I pushed the changes. I think I {addressed} all your comments. | 好，我推了修改，应该处理完你所有的评论了。
B: Let me look. Nice, the allowance check is fixed. | 我看看。不错，授权检查修好了。
A: Should I also add a test for it? | 要不要也给它加个测试？
B: Definitely. Add one test, and I'll {approve} it. | 一定要。加一个测试，我就批准。
A: Done. Test added, and CI is green. | 好了，测试加上了，CI 也是绿的。
B: {LGTM}! Approved. And thanks for {taking the feedback so well}. | 没问题！已批准。也谢谢你这么虚心接受意见。
A: Thanks for the detailed review. It really helped. | 谢谢你这么仔细地评审，真的很有帮助。
* Could you review my PR when you get a chance? | 你有空的时候能帮我看下 PR 吗？ | Could you review my PR when you get a chance? It's a small one. | 你有空的时候能帮我看下 PR 吗？改动不大。
* Nit: ... | 小问题：…… | Nit: we usually put imports in alphabetical order. | 小问题：我们一般按字母顺序排 import。
* What do you think about ...? | 你觉得……怎么样？（委婉建议） | What do you think about moving this logic into a hook? | 你觉得把这段逻辑挪到一个 hook 里怎么样？
* Good catch, fixed in the latest commit. | 好眼力，最新的提交里已经修了。 | Good catch, fixed in the latest commit. Thanks! | 好眼力，最新提交里已经修了，谢谢！
* This is non-blocking, so feel free to ... | 这个不影响合并，你可以…… | This is non-blocking, so feel free to ignore it for now. | 这个不影响合并，你可以先不管。
! Code review 评论四件套，按分量从轻到重：「nit: 变量名可以更清楚」→「suggestion: 可以 refactor 一下，提高 readability」→「question: 这里为什么这样写？」→「blocking: 这里有 bug，必须改」。被评审时：先 self-review，收到 feedback 说 Good catch，改完说 I've addressed all your comments，最后等那句 LGTM。
#37 "fix stuff" 可不是 PR 描述 | Orbit Labs 做跨链桥，Kevin 提了一个给提现加重试的 PR，描述只写了「fix stuff」。技术负责人 Nadia 在 Zoom 上教他怎么写。
@ Nadia, Kevin
A: Hey Kevin, I'm looking at your PR now. {Quick question}: the {description} just says "fix stuff." | 嗨 Kevin，我在看你的 PR。问一下：描述只写了「fix stuff」。
B: Ha, yeah. {Sorry about that}. I wasn't sure what to write. Writing in English takes me forever. | 哈，是的，不好意思。我不知道写什么。用英文写东西我要写半天。
A: {Totally get it}. Let me share a simple template. It'll make it way easier. | 完全理解。我给你分享个简单的模板，会轻松很多。
B: That would be great. | 那太好了。
A: Start with a one-line {summary}. Some people write {TL;DR} at the top. | 开头先写一句话总结。有些人会在最上面写 TL;DR。
B: Like, "Adds retries to failed withdrawals"? | 比如「给失败的提现加上重试」？
A: Perfect. Then add some {context}. What's the {motivation}? Why do we need this? | 完美。然后补点背景。动机是什么？为什么需要这个改动？
B: Users saw failed withdrawals when the RPC timed out. So I added retries. | 用户在 RPC 超时的时候会看到提现失败，所以我加了重试。
A: Exactly. Write that in two or three {bullet points}. And {reference} the ticket, like "Fixes BRG-88." | 对。用两三条要点写出来，再关联一下工单，比如「Fixes BRG-88」。
~ 测试和截图
B: Got it. What else? | 明白。还有呢？
A: A {test plan}. How did you test it? Which cases? | 测试说明。你是怎么测的？测了哪些情况？
B: I used a fake RPC that always times out. And I added unit tests. | 我用了一个总是超时的假 RPC，还加了单元测试。
A: Nice. Also add a {screenshot} of the new error message. Reviewers love visuals. | 不错。再加一张新错误提示的截图，评审的人最喜欢看图了。
B: Okay. There's one thing I didn't fix. Retries don't work for the old v1 API. | 好。有一个地方我没修：旧的 v1 接口还不支持重试。
A: That's fine. Just list it under "{Known issues}." {Being upfront} builds trust. | 没关系，写到「已知问题」下面就行。主动说出来能建立信任。
~ 改动的影响
B: Also, I renamed a field in the API response. Is that a problem? | 还有，我改了接口返回里的一个字段名，有问题吗？
A: Hmm, that's a {breaking change}. The mobile app still reads the old field. | 嗯，那是破坏性变更，手机 App 还在读旧字段。
B: Oh. So should I keep both fields? | 哦，那我两个字段都保留？
A: Yes. Keep it {backward compatible} for now. We'll remove the old one later. | 对，先保持向后兼容，旧的以后再删。
B: And I added a database {migration} for the new retry table. | 另外我给新的重试表加了一个数据库迁移。
A: Then {call that out} clearly, and add a line to the {changelog}. | 那就在描述里显眼地写出来，再在更新日志里加一行。
B: Okay. I'll turn it back into a {draft PR} while I fix all this. | 好。我先把它改回草稿 PR，把这些都弄好。
A: Good idea. Or just put {WIP} in the title. Ping me when it's ready. | 好主意，或者在标题里加 WIP 也行。好了叫我。
B: Will do. Thanks, this is super helpful! | 好的，谢谢，这太有用了！
* TL;DR: this PR ... | 一句话总结：这个 PR…… | TL;DR: this PR adds dark mode to the settings page. | 一句话总结：这个 PR 给设置页面加了深色模式。
* For context, ... | 背景是这样的：…… | For context, the old API will be shut down next month. | 背景是这样的：旧接口下个月就要下线了。
* Test plan: I tested ... with ... | 测试说明：我用……测了…… | Test plan: I tested the checkout flow with MetaMask and Rabby. | 测试说明：我用 MetaMask 和 Rabby 测了结账流程。
* Heads-up: this is a breaking change for ... | 注意：这对……来说是破坏性变更。 | Heads-up: this is a breaking change for anyone using the v1 SDK. | 注意：这对所有在用 v1 SDK 的人都是破坏性变更。
* I opened a draft PR to get early feedback on ... | 我开了个草稿 PR，想早点听听大家对……的意见。 | I opened a draft PR to get early feedback on the folder structure. | 我开了个草稿 PR，想早点听听大家对目录结构的意见。
! PR 描述模板（每次复制改改就能用）：TL;DR: Adds retries to failed withdrawals. Fixes BRG-88. ／ Context: users saw failed withdrawals when the RPC timed out. ／ Motivation: fewer support tickets. ／ Changes (bullet points): retry up to 3 times; new database migration; field renamed but still backward compatible. ／ Test plan: fake RPC that always times out, plus unit tests. Screenshot attached. ／ Known issue: v1 API not supported yet. ／ No breaking change. Changelog updated.
#38 兑换页面白屏了 | Swaply 是一个 DEX 聚合器。客服主管 Carlos 收到一堆用户投诉，在 Slack 上找后端开发 Emma 一起排查。
@ Carlos, Emma
A: Hi Emma, {sorry to bother you}. We're getting a lot of reports about a {bug} on the swap page. | 嗨 Emma，不好意思打扰一下。我们收到很多兑换页面有 bug 的反馈。
B: No problem. What's happening exactly? | 没事。具体是什么情况？
A: The page {crashes} when users try to swap USDC to ETH. | 用户想把 USDC 换成 ETH 的时候，页面就崩了。
B: Hmm. Can you {reproduce} it yourself? | 嗯。你自己能复现吗？
A: Yes, every time. I wrote the {steps to reproduce} in the ticket. | 能，每次都可以。复现步骤我写在工单里了。
B: Great, thanks. What's the {expected} {behavior}, and what's the {actual} result? | 好，谢谢。预期是什么样，实际又是什么样？
A: You should see a price quote. Instead, you get a white screen. | 本来应该看到报价，结果是白屏。
B: Any {error message}? | 有报错信息吗？
A: Just "Something went wrong." Not very helpful, ha. | 就一句「出错了」，没啥用，哈。
B: Ha, {no kidding}. That's our generic {error}. Let me check the {logs}. | 哈，可不是嘛，那是我们的通用报错。我去看看日志。
~ 缩小范围
B: Okay, I found a {stack trace}. It fails in the price formatting function. | 好，我找到一段堆栈信息，挂在价格格式化函数里。
A: Is it related to yesterday's release? | 跟昨天的发布有关吗？
B: Maybe. It worked fine last week, so this looks like a {regression}. | 可能。上周还好好的，所以看起来像是回归问题。
A: Is it every token, or just USDC? | 是所有代币都这样，还是只有 USDC？
B: Good question. Let me {narrow down} which tokens are affected. | 问得好。我先缩小范围，看看是哪些代币受影响。
A: {Take your time}. Should I tell users we're {investigating}? | 你慢慢来。我要不要先跟用户说我们在排查？
B: Yes, please. Tell them {we're on it} and we'll update them within an hour. | 好的，麻烦了。跟他们说我们在处理，一小时内会更新。
~ 找到根因
B: Found it! The {root cause} is the new token list. USDC now has a null logo field, and our code doesn't handle it. | 找到了！根本原因是新的代币列表：USDC 的 logo 字段现在是空的，我们的代码没处理这种情况。
A: {Nice work}! So it wasn't really about ETH at all. | 干得漂亮！所以其实跟 ETH 一点关系都没有。
B: Right. And the funny thing is, the test for this was {flaky}, so everyone ignored it when it failed. | 对。好笑的是，这个场景的测试一直不稳定，所以它挂了大家也没当回事。
A: Ouch. {Lesson learned}, I guess. | 哎哟，算是长教训了。
B: Yeah. I'll fix that test too. {Debugging} this would have been faster with better logs. | 是啊。我顺便把那个测试也修了。日志要是好一点，调试会快很多。
A: Thanks, Emma. I'll let users know a fix is coming. | 谢谢 Emma，我去告诉用户修复马上就来。
* Can you reproduce it? | 你能复现吗？ | Can you reproduce it on staging, or only in production? | 你在 staging 上能复现吗，还是只有生产环境才有？
* Expected: ... Actual: ... | 预期：…… 实际：…… | Expected: the balance updates. Actual: it still shows the old number. | 预期：余额更新。实际：还是显示旧的数字。
* This looks like a regression from ... | 这看起来像是……引起的回归问题。 | This looks like a regression from Monday's deploy. | 这看起来像是周一那次部署引起的回归问题。
* I narrowed it down to ... | 我把问题缩小到了…… | I narrowed it down to the date picker component. | 我把问题缩小到了日期选择组件。
* We're investigating the issue and will update you by ... | 我们正在排查，……之前给你更新。 | We're investigating the issue and will update you by 3 p.m. UTC. | 我们正在排查，UTC 下午 3 点前给你更新。
! 背下这份 bug 报告模板，提单和求助都能用：Bug: the swap page crashes for USDC. Steps to reproduce: 1. Connect wallet. 2. Select USDC to ETH. 3. Click Swap. Expected behavior: a price quote. Actual behavior: a white screen. Error message: "Something went wrong." Logs and stack trace attached. It worked last week, so it looks like a regression. Still investigating the root cause.
#39 在我电脑上明明是好的 | Kevin 负责的「连接钱包」按钮在线上时灵时不灵，他和同事 Ravi 在 Zoom 上共享屏幕结对调试。
@ Ravi, Kevin
A: Okay Kevin, {walk me through} it. What's going on? | 好，Kevin，给我讲讲，什么情况？
B: The "Connect Wallet" button {fails} for some users in production. But honestly, it {works on my machine}. | 线上有些用户点「连接钱包」会失败。但说实话，在我电脑上是好的。
A: Ha, {famous last words}. Does it fail every time? | 哈，经典台词。每次都失败吗？
B: No, it's {intermittent}. Maybe one in five tries. That's what makes it so annoying. | 不是，是间歇性的，大概五次一次。所以才这么烦人。
A: Any errors in the {console}? | 控制台里有报错吗？
B: Only a yellow {warning} about a deprecated API. No red errors at all. | 只有一个关于废弃 API 的黄色警告，一个红色报错都没有。
A: Hmm. No errors, but it still fails. So something is failing {silently}. | 嗯。没报错，但还是失败了。说明有东西在悄悄地失败。
B: {That's what I was thinking}. | 我也是这么想的。
~ 打开开发者工具
A: Let's open the {network tab} and click the button. | 我们打开网络面板，点一下按钮。
B: Okay. Look, the RPC call is still pending. After ten seconds, it's a {timeout}. | 好。看，RPC 请求一直挂着，十秒后超时了。
A: So the call {throws}, but nobody tells the user. Can you set a {breakpoint} in the connect function? | 所以调用抛错了，但没人告诉用户。你能在连接函数里打个断点吗？
B: Sure. Now I'll {step through} it line by line. | 好。现在我一行一行地单步执行。
A: Stop there. {Inspect} the provider object. | 停在这儿，看一下 provider 对象。
B: The chainId is {undefined}, and the account is {null}. | chainId 是 undefined，account 是 null。
~ 真相大白
A: Now look at this catch block. It's empty! | 再看这个 catch 块，是空的！
B: Oh no. So we {swallow} the {exception} and just do nothing. | 天哪。所以我们把异常吞掉了，什么都没做。
A: Exactly. Always log it, or show the user an error. | 没错。一定要打日志，或者给用户显示报错。
B: Wait, there's more. We pick a random RPC from a list of five. One URL says "mainet" with one n. | 等等，还有。我们是从五个 RPC 里随机挑一个，其中一个地址写成了只有一个 n 的「mainet」。
A: Ha! A {typo}! That explains the one in five. And locally you only use one RPC, right? | 哈！拼写错误！这就解释了为什么五次错一次。你本地只用了一个 RPC，对吧？
B: Yep. That's why it worked on my machine. Two hours for one missing letter. | 对，所以我电脑上才没问题。少一个字母，查了两个小时。
A: {Welcome to debugging}. | 欢迎来到调试的世界。
B: Ha. I'll fix the typo and add proper error handling. Thanks, Ravi. {I owe you one}. | 哈。我去改拼写错误，再加上像样的错误处理。谢谢 Ravi，欠你一个人情。
* It's an intermittent issue. It happens about ... | 这是个间歇性问题，大概……出现一次。 | It's an intermittent issue. It happens about once an hour. | 这是个间歇性问题，大概一小时出现一次。
* It works on my machine, so it's probably ... | 在我电脑上是好的，所以可能是…… | It works on my machine, so it's probably a Node version difference. | 在我电脑上是好的，所以可能是 Node 版本不一样。
* The ... throws when ... | ……在……的时候会报错。 | The parser throws when the input has emojis. | 输入里有 emoji 的时候，解析器会报错。
* Can you set a breakpoint in ... and inspect ...? | 你能在……打个断点，看一下……吗？ | Can you set a breakpoint in the submit handler and inspect the form data? | 你能在提交处理函数里打个断点，看一下表单数据吗？
* Please don't swallow the error. At least ... | 请不要把错误吞掉，至少…… | Please don't swallow the error. At least log it to the console. | 请不要把错误吞掉，至少在控制台打个日志。
! 一段调试故事，背下来能讲给面试官听：The button failed silently, and it was intermittent. It worked on my machine. The console only showed a warning. In the network tab, I saw a timeout. I set a breakpoint and stepped through the code. When I inspected the object, the account was null and the chainId was undefined. We threw an exception but swallowed it in an empty catch block. The root cause? A typo in one RPC URL.
#40 周五上线前的测试检查 | Nova Labs 周五要上线质押功能，QA 负责人 Zoe 和开发 Felix 在 Slack 语音里过一遍测试情况。
@ Zoe, Felix
A: Hey Felix, quick check before Friday's release. How's testing going on the staking feature? | 嗨 Felix，周五上线前快速对一下。质押功能测得怎么样了？
B: Pretty good. All the {unit tests} {pass}, and our {test coverage} is around 85%. | 挺好的。单元测试全部通过，测试覆盖率大概 85%。
A: Nice. But coverage isn't everything. Do we have {integration tests} with the real contract? | 不错。不过覆盖率不代表一切。有跟真实合约一起跑的集成测试吗？
B: Yes. They run against a local fork of mainnet, using Foundry. | 有。用 Foundry 在本地 fork 的主网上跑。
A: And the APR calculation? That's where bugs {love to hide}. | 那年化收益率的计算呢？bug 最爱藏在那里。
B: I added ten {test cases} for it, including zero balance and huge numbers. | 我给它加了十个测试用例，包括余额为零和超大数字的情况。
A: {Love it}. Are you calling a real price API in those tests? | 太好了。那些测试里调的是真实的价格接口吗？
B: No, I {mock} the price service. And I use a {stub} for the wallet that always returns the same address. | 不是，价格服务我是模拟的。钱包我用了一个桩，总是返回同一个地址。
A: {Makes sense}. Where does the test data come from? | 合理。测试数据是从哪来的？
B: From a {fixture} file. Same users and balances every time, so the results are stable. | 从一个固定的数据文件来。每次都是同样的用户和余额，所以结果很稳定。
~ 端到端和手动测试
A: What about the full flow? Connect, stake, claim rewards. | 那完整流程呢？连接、质押、领取奖励。
B: That's covered by the {end-to-end tests}. They're {automated} with Playwright and run on every PR. | 那是端到端测试覆盖的，用 Playwright 自动化了，每个 PR 都会跑。
A: Great. One of them failed last night, though. | 很好。不过昨晚有一个挂了。
B: Yeah, a wrong {assertion}. I expected "5.00," but the UI shows "5." I fixed it this morning. | 对，断言写错了。我写的预期是「5.00」，但界面显示的是「5」。今早已经修了。
A: Okay. I'll still do some {manual testing} on mobile. Automation doesn't catch everything. | 好。我还是会在手机上手动测一下，自动化测试不是什么都能发现。
B: {Fair enough}. Wallet popups on mobile are {a pain to automate} anyway. | 有道理。反正手机上的钱包弹窗也很难自动化。
~ 上线当天的计划
A: So here's the plan for Friday. The full {test suite} runs before the deploy. | 那周五的计划是这样：部署前跑一遍完整的测试套件。
B: And after the deploy? | 部署之后呢？
A: A quick {smoke test} in production. Load the page, connect a wallet, and stake a tiny amount. | 在生产环境快速做一次冒烟测试：打开页面、连钱包、质押一点点。
B: Can I help? I'd like to do a {sanity check} on the reward numbers myself. | 我能帮忙吗？我想自己核对一下奖励的数字。
A: Please do. {An extra pair of eyes} never hurts. | 好啊。多一双眼睛总没坏处。
B: Cool. Should I post the plan in the {QA} channel? | 好。要我把计划发到测试频道吗？
A: Yes, please. And {fingers crossed} for Friday! | 好，麻烦了。周五祝我们好运！
* All the ... tests pass, and ... | ……测试全部通过了，而且…… | All the unit tests pass, and coverage went up to 90%. | 单元测试全部通过了，覆盖率也提到了 90%。
* I added a test case for ... | 我给……加了一个测试用例。 | I added a test case for an expired signature. | 我给签名过期的情况加了一个测试用例。
* We mock ... so the tests don't depend on ... | 我们模拟了……，这样测试就不依赖…… | We mock the RPC calls, so the tests don't depend on the network. | 我们模拟了 RPC 调用，这样测试就不依赖网络。
* Can you do a quick sanity check on ...? | 你能快速核对一下……吗？ | Can you do a quick sanity check on the migration script? | 你能快速核对一下这个迁移脚本吗？
* The test failed because of ..., not a real bug. | 测试挂了是因为……，不是真的 bug。 | The test failed because of a timezone issue, not a real bug. | 测试挂了是因为时区问题，不是真的 bug。
! 面试被问 How do you test your code? 就背这段：I write unit tests for the core logic, and I mock external services like price APIs. I use fixtures so the test data is stable. Integration tests run against a local fork of mainnet. Our end-to-end tests are automated and run on every PR. Before a release, the full test suite must pass. After the deploy, we run a smoke test in production, and QA does some manual testing on mobile. Test coverage helps, but it isn't everything.
#41 节前最后一次发版 | 支付仪表盘要在代码冻结前发 2.4 版本，工程经理 Priya 和后端开发 Marco 在 Slack 和 Zoom 上跟进整个发布过程。
@ Priya, Marco
A: Hey Marco, {quick check}. Are we still on track to ship {version} 2.4 this week? | 嗨 Marco，简单确认一下。我们这周还能按计划发 2.4 版本吗？
B: Yeah, {so far so good}. The {release} branch is ready, and QA is testing it on {staging} now. | 嗯，目前一切顺利。发布分支已经好了，QA 正在预发布环境测。
A: Nice. Remember, the {code freeze} starts Friday, so we really want this to {go live} by Thursday. | 好。记得代码冻结周五开始，所以我们真的希望周四前上线。
B: Got it. I'm planning to {deploy} to {production} on Wednesday morning, my time. | 明白。我打算周三上午（我这边的时间）部署到生产环境。
A: Will there be any {downtime}? Our customers in Asia use the dashboard all day. | 会有停机吗？我们亚洲的客户全天都在用这个仪表盘。
B: No, it's a rolling {deployment}. Users {won't even notice}. | 不会，是滚动部署。用户根本感觉不到。
~ 预发布环境发现问题
B: {Heads-up}, QA found a bug in the new export feature. It only shows up on staging. | 提醒一下，QA 在新的导出功能里发现了一个 bug，只在预发布环境出现。
A: Only on staging? What's different about that {environment}? | 只在预发布环境？那个环境有什么不一样？
B: The data, I think. Staging has much bigger files. I need a day to fix it properly. | 我觉得是数据。预发布环境的文件大得多。我需要一天才能好好修。
A: Hmm, we don't have a day. Can we hide it behind a {feature flag}? | 嗯，我们没有一天时间了。能不能先把它藏在功能开关后面？
B: Yeah, {good call}. We ship everything else and keep export turned off. | 对，好主意。其他的都发，导出先关着。
A: Then we can {roll out} export slowly next week. Maybe ten percent of users first. | 然后下周再慢慢放开导出，先给百分之十的用户。
B: {Sounds good}. I'll update the {release notes} so support knows it's not in this release. | 好的。我去更新一下发布说明，让客服知道这个版本里没有导出。
~ 上线当天
B: Okay, 2.4 is live. But I'm seeing a spike in errors on the login page. | 好，2.4 上线了。但是我看到登录页的错误突然变多了。
A: {Oh no}. Is it the new version? | 糟了。是新版本的问题吗？
B: Looks like it. A config change broke the session cookie. I'm going to {roll back} now. | 看起来是。有个配置改动把会话 cookie 搞坏了。我现在就回滚。
A: Do it. {Better safe than sorry}. | 回滚吧。稳妥第一。
B: Done. We're back on 2.3.9, and errors are {back to normal}. | 好了。我们回到 2.3.9 了，错误也恢复正常了。
A: Phew. How long do you need for a {hotfix}? | 呼。热修复需要多久？
B: The fix is one line. I can have it ready in about an hour. | 就改一行。大概一个小时能弄好。
A: Great. Get someone to review it, then deploy again. {No rush}. | 好。找个人 review 一下再重新部署。不着急。
B: Will do. {I'll keep you posted}. | 好的，有进展我随时告诉你。
A: Thanks, Marco. {Nice save} today. | 谢谢 Marco，今天救得漂亮。
* Are we still on track to ... by ...? | 我们还能按计划在……前……吗？ | Are we still on track to finish the API by Friday? | 我们还能按计划周五前把 API 做完吗？
* Will there be any ...? | 会有……吗？ | Will there be any breaking changes in this release? | 这个版本会有不兼容的改动吗？
* Can we hide it behind a feature flag? | 能不能先把它藏在功能开关后面？ | The design isn't final. Can we hide it behind a feature flag for now? | 设计还没定，能不能先用功能开关藏起来？
* I'm going to ... now. | 我现在就去…… | Errors are going up. I'm going to roll back now. | 错误在上升，我现在就回滚。
! 背下这条发布通知，每次发版直接改数字就能发到 Slack：Heads-up: we're going to deploy version 2.4 to production at 10 a.m. UTC. No downtime expected. The new export feature is behind a feature flag, and we'll roll it out next week. Release notes are in the thread. If anything breaks, we'll roll back right away.
#42 我的 PR 一直红 | Kevin 刚加入团队，第一个 PR 的流水线一直失败。他在 Slack 上找 DevOps 工程师 Aisha 帮忙，两人开了个短会。
@ Aisha, Kevin
B: Hey Aisha, {got a minute}? My PR is stuck. The {pipeline} keeps failing. | 嗨 Aisha，有空吗？我的 PR 卡住了，流水线一直失败。
A: Sure. Which {job} failed? | 没问题。哪个任务挂了？
B: The test job. It passed on my machine, {I swear}. | 测试任务。我本地明明是过的，真的。
A: Ha, {classic}. Did you try to {retry} it? Some of our tests are flaky. | 哈，经典台词。你重跑过吗？我们有些测试时好时坏。
B: I retried twice. Same error. Something about a missing {environment variable}. | 重跑了两次，一样的错，说少了一个环境变量。
A: Which one? | 哪个？
B: PAYMENT_API_KEY. I added it to my local .env file. | PAYMENT_API_KEY。我加到本地的 .env 文件里了。
A: Right, but your .env file isn't in the repo, so CI can't see it. It needs to be a {secret} in GitHub. | 对，但你的 .env 文件不在仓库里，所以 CI 看不到。它要在 GitHub 里设成密钥。
B: Oh, {that makes sense}. Can I add it myself? | 哦，明白了。我能自己加吗？
A: No, only admins can. I'll add it now. Just never put it in a {config} file, okay? | 不行，只有管理员可以。我现在就加。记住千万别把它写进配置文件，好吗？
B: {Noted}. | 记住了。
~ 终于绿了
B: It's running again. Wait, why is it so fast this time? | 又在跑了。等等，这次怎么这么快？
A: The {cache}. Your dependencies are cached from the last run, so the install step only takes seconds. | 因为缓存。依赖在上一次运行时缓存了，所以安装那步只要几秒。
B: Nice. And... it's a {green build}! | 不错。然后……绿了！
A: {There you go}. Once you merge, it {triggers} a deploy to staging automatically. | 搞定。你一合并，就会自动触发部署到预发布环境。
B: So that's the CD part of {CI/CD}? | 所以这就是 CI/CD 里 CD 的部分？
A: Exactly. The pipeline builds a Docker {image}, then runs it as a {container} on our staging {cluster}. | 对。流水线先构建一个 Docker 镜像，然后在预发布集群上把它作为容器跑起来。
B: And where do the test reports go? | 那测试报告放在哪？
A: They're saved as build {artifacts}. You can download them from the run page. | 存成了构建产物，可以在运行页面下载。
~ 想学基础设施
B: Who manages the cluster? Is that you? | 集群是谁在管？是你吗？
A: {Pretty much}. I handle most of our {infrastructure}. It's all in Terraform. | 基本上是。我们大部分基础设施都是我管，全用 Terraform 写的。
B: Cool. I'd love to learn that {at some point}. | 酷。我以后挺想学学这个的。
A: {Happy to show you}. Start with the deploy {script} in the repo. It's short. | 很乐意教你。先看仓库里那个部署脚本，挺短的。
B: Will do. Thanks, you saved me hours. | 好的。谢谢，你帮我省了好几个小时。
A: {Anytime}. | 随时找我。
* Which ... failed? | 哪个……挂了？ | Which test failed? The unit tests or the e2e tests? | 哪个测试挂了？单元测试还是端到端测试？
* It passed on my machine, but ... | 我本地是过的，但是…… | It passed on my machine, but it fails in CI every time. | 我本地是过的，但在 CI 里每次都失败。
* Once you ..., it ... automatically. | 你一……，它就会自动…… | Once you push a tag, it creates a release automatically. | 你一推送标签，它就会自动创建一个版本。
* Did you try ...-ing? | 你试过……吗？ | Did you try clearing the cache? | 你试过清缓存吗？
! 背下这段 PR 评论，修好 CI 后可以直接发：CI is green now. The failing job was missing an environment variable, so Aisha added it as a secret in GitHub. No config changes in the code. The test reports are in the build artifacts. Ready for review!
#43 凌晨三点，结账挂了 | 本周值班的 Daniel 半夜被告警叫醒，结账服务全挂了。他打电话叫醒工程负责人 Yuki，两人一起处理，第二天再做复盘。
@ Daniel, Yuki
A: Yuki, sorry to wake you. I just got {paged}. Checkout is {down}. | Yuki，抱歉把你吵醒。我刚被告警叫起来，结账挂了。
B: {No worries}, I'm up. How bad is it? | 没事，我醒了。多严重？
A: Pretty bad. It's a full {outage}. Every payment request is failing. | 挺严重的，完全不可用。所有支付请求都在失败。
B: When did the first {alert} fire? | 第一个告警什么时候响的？
A: About ten minutes ago. The error rate on the {dashboard} jumped to a hundred percent. | 大概十分钟前。监控面板上的错误率一下跳到了百分之百。
B: Okay. This is {customer-facing}, so let's treat it as a SEV1 {incident}. | 好。这是用户能直接感受到的，按 SEV1 级事故处理。
A: Agreed. I'm {on-call} this week, but I can't fix this alone. Should I {escalate}? | 同意。我这周值班，但我一个人搞不定。要不要升级？
B: Yes. Page the database team too. {All hands on deck}. | 要。把数据库团队也叫起来，全员上阵。
A: {On it}. I'm opening a {war room} on Zoom. I'll post the link in the incident channel. | 马上办。我在 Zoom 上开个作战室，链接发到事故频道。
~ 先止血
B: Okay, I'm in. What changed in the last hour? | 好，我进来了。过去一小时改了什么？
A: A database migration ran at 2:50. The timing {lines up}. | 2:50 跑了一个数据库迁移，时间对得上。
B: Can we {mitigate} first and debug later? Let's just get payments working again. | 能不能先止血、后排查？先让支付能用起来。
A: Yeah. I can fail over to the replica. It should take two minutes. | 行。我可以切到副本库，大概两分钟。
B: Do it. I'll update the status page. | 切吧。我去更新状态页。
A: Done. Payments are going through. Errors are {back to normal}. | 好了。支付能走通了，错误率恢复正常了。
B: {Great work}. Let's keep {monitoring} for thirty minutes before we {call it}. | 干得好。我们再观察三十分钟，然后再收工。
~ 第二天的复盘
B: Morning, Daniel. Did you get any sleep? | 早，Daniel。你睡了没？
A: A little, ha. I'm writing the {postmortem} now. | 睡了一点，哈。我正在写复盘。
B: Thanks. Remember, it's {blameless}. We focus on the process, not on who ran the migration. | 谢谢。记住，是不追责的。我们关注流程，不关注是谁跑的迁移。
A: Got it. So the root cause is that we never tested the migration with real data size. | 明白。所以根本原因是我们从没用真实数据量测过这个迁移。
B: Right. And how long were we down in total? | 对。我们总共挂了多久？
A: Forty-two minutes. That brings our {uptime} this month to about 99.9%. | 四十二分钟。这样我们这个月的可用率大概是 99.9%。
B: Hmm, our {SLA} with two enterprise clients is 99.95%. I'll {give them a heads-up} today. | 嗯，我们和两个企业客户的 SLA 是 99.95%。我今天先跟他们打个招呼。
A: Should I add the action items to the doc? | 我要把待办事项加到文档里吗？
B: Yes, and give each one an owner. {Nice job} last night, really. | 要，每一项都指定负责人。昨晚干得真不错。
* We're seeing ... since ... | 从……开始我们看到…… | We're seeing a lot of timeouts since the last deploy. | 从上次部署之后，我们看到大量超时。
* Can we mitigate first and debug later? | 能不能先止血、后排查？ | Users can't log in. Can we mitigate first and debug later? | 用户登录不了。能不能先止血、后排查？
* I'm escalating this to ... because ... | 我要把这个升级给……，因为…… | I'm escalating this to the security team because it might be an attack. | 我要把这个升级给安全团队，因为可能是攻击。
* The root cause is that ... | 根本原因是…… | The root cause is that the certificate expired and nobody got an alert. | 根本原因是证书过期了，却没有人收到告警。
! 背下这条事故状态更新，出事时可以直接发到频道或状态页：Update: we're aware of an outage affecting checkout. The on-call engineer has escalated it, and the team is working on it in a war room. We have mitigated the issue, and payments are working again. We're still monitoring. A blameless postmortem will follow.
#44 黑五前的性能体检 | 电商平台的产品负责人 Lena 收到用户抱怨页面太慢，找全栈开发 Omar 开会，聊前端、后端，还有黑五能不能扛住。
@ Lena, Omar
A: Omar, customers keep saying the product page {feels slow}. Can you look into {performance} this sprint? | Omar，用户一直说商品页很慢。你这个迭代能看看性能吗？
B: Sure. I already checked. The {load time} on mobile is about six seconds. | 可以。我已经查过了，移动端加载时间大概六秒。
A: Six seconds? {That's way too long}. What's causing it? | 六秒？太久了。什么原因？
B: Mostly the JavaScript. Our {bundle size} is almost two megabytes. | 主要是 JavaScript。我们的打包体积快两兆了。
A: Ouch. Can we {optimize} it? | 哎哟。能优化吗？
B: Yeah. We can split the code and use {lazy loading} for the reviews and the image gallery. | 能。我们可以拆分代码，评论区和图片画廊用懒加载。
A: And the page {jumps around} a lot while it loads. Is that related? | 而且页面加载的时候老是跳来跳去，这有关系吗？
B: Partly. Some components {render} three or four times. I'll fix that too. | 有一部分关系。有些组件渲染了三四次，我也会一起修。
~ 后端也慢
A: What about the API? Search feels slow too. | 那 API 呢？搜索也感觉很慢。
B: The average {response time} is fine, but the p95 {latency} is over two seconds. | 平均响应时间没问题，但 p95 延迟超过两秒。
A: {In plain English}? | 说人话？
B: Ha. Most requests are fast, but about one in twenty is really slow. | 哈。大部分请求很快，但大约二十个里有一个特别慢。
A: Got it. Do we know where the {bottleneck} is? | 明白了。知道瓶颈在哪吗？
B: Not yet. I'm doing some {profiling} today. Also, memory keeps growing until the service restarts. | 还不知道。我今天做一下性能分析。另外，内存一直涨，直到服务重启。
A: Is that bad? | 这个严重吗？
B: It looks like a {memory leak}. And when memory is high, {CPU usage} goes up too, because of garbage collection. | 看起来是内存泄漏。而且内存高的时候，CPU 使用率也会因为垃圾回收跟着上去。
~ 黑五扛得住吗
A: {Big question}. Black Friday is in three weeks. Will we {scale}? | 关键问题来了。三周后就是黑五，我们扛得住吗？
B: {Honestly}, I'm not sure. We've never tested the search service {under load}. | 说实话，我不确定。我们从没在高负载下测过搜索服务。
A: Can you run a {benchmark} before then? | 在那之前你能跑个基准测试吗？
B: Yes. I'll run a load test and measure {throughput}, so how many requests per second we can handle. | 能。我会跑个压测，测一下吞吐量，也就是每秒能处理多少请求。
A: And if the numbers look bad? | 如果数据不好看呢？
B: Then we add caching and more instances. For us, {scalability} is mostly a database problem. | 那就加缓存、加实例。对我们来说，可扩展性主要是数据库的问题。
A: Okay. Can you share the results by next Friday? | 好。下周五前能把结果发出来吗？
B: {Will do}. I'll put the before-and-after numbers in a doc. | 好的。我会把优化前后的数据放到一个文档里。
* The bottleneck is ..., not ... | 瓶颈在……，不在…… | The bottleneck is the network, not the database. | 瓶颈在网络，不在数据库。
* ... is fine, but ... | ……没问题，但是…… | The average is fine, but the slowest requests take five seconds. | 平均值没问题，但最慢的请求要五秒。
* We've never tested ... under load. | 我们从没在高负载下测过…… | We've never tested the new checkout under load. | 我们从没在高负载下测过新的结账流程。
* I'll share the before-and-after numbers by ... | 我会在……前把优化前后的数据发出来 | I'll share the before-and-after numbers by Thursday. | 我周四前把优化前后的数据发出来。
! 背下这段性能汇报，周会上直接换数字用：Quick performance update. We cut the bundle size from 2 MB to 700 KB with lazy loading, so the load time on mobile dropped from six seconds to two and a half. On the backend, profiling showed a memory leak in the search service. After the fix, p95 latency is under 400 milliseconds, and the benchmark shows twice the throughput under load.
#45 要不要上微服务？ | Web3 创业公司 Ledgerly 的 CTO Hannah 想听听 Kevin 对后端负责人 Marco 微服务提案的看法。Kevin 认为问题不在单体，而在耦合。
@ Hannah, Kevin
A: Okay Kevin, {let's talk about} the {architecture}. Marco thinks we should move to {microservices}. | 好，Kevin，我们聊聊架构。Marco 觉得我们应该改成微服务。
B: I read his proposal. {To be honest}, I'm not sure we need that yet. | 我看了他的提案。说实话，我觉得我们现在还不一定需要。
A: Why not? Our {monolith} is getting hard to work with. | 为什么？我们的单体越来越难改了。
B: True, but the problem isn't the monolith itself. The code is {tightly coupled}. | 是，但问题不在单体本身，而是代码耦合太紧。
A: What do you mean? | 什么意思？
B: For example, the billing {module} reads the user tables directly. If we change one table, three features break. | 比如账单模块直接读用户表。我们改一张表，三个功能就坏了。
A: Yeah, {that's happened twice this month}. | 对，这个月已经发生两次了。
B: Right. So first, we {decouple} billing from users. Billing should only talk to users through a clear {interface}. | 对。所以第一步，把账单和用户解耦。账单只能通过一个清晰的接口和用户模块交流。
A: So, like, a small internal API? | 所以就是一个内部的小 API？
B: Exactly. And we keep a clean data {layer}. Controllers shouldn't run SQL. {Separation of concerns}. | 没错。再保持一个干净的数据层，控制器不应该直接跑 SQL。关注点分离。
~ 微服务的代价
A: But wouldn't microservices force us to do that anyway? | 但上了微服务，不也会逼我们这样做吗？
B: They would, but they also bring new problems. Network errors, more deploys, more monitoring. | 会，但也会带来新问题。网络错误、更多的部署、更多的监控。
A: Fair. We're only six engineers. | 有道理，我们才六个工程师。
B: {Exactly my point}. Ten services for six people feels like {over-engineering}. | 我就是这个意思。六个人维护十个服务，感觉是过度设计。
A: Ha, {fair enough}. What about the frontend? Is it in better shape? | 哈，有道理。那前端呢？情况好一点吗？
B: Better. Each {component} is small. But user data lives in three different stores. We need a {single source of truth}. | 好一些，每个组件都很小。但用户数据存在三个不同的 store 里，我们需要一个唯一数据源。
~ 定方案
A: Okay, so what's the plan? | 好，那计划是什么？
B: Step one: split the monolith into clear modules. Step two: remove every {dependency} that crosses module boundaries. | 第一步：把单体拆成清晰的模块。第二步：去掉所有跨模块边界的依赖。
A: Should we follow a specific {design pattern}? | 要用什么特定的设计模式吗？
B: Maybe the repository pattern for data access. It's a simple {abstraction}, and it makes testing easier. | 数据访问可以用仓储模式。这是个简单的抽象，还能让测试更容易。
A: Won't that add a lot of {boilerplate}? | 那不会多出很多样板代码吗？
B: A little. But the code will be much more {maintainable}. New people can {find their way around}. | 会多一点。但代码会好维护得多，新人也能很快摸清楚。
A: Okay, {I'm sold}. Can you write it up so Marco can review it? | 好，你说服我了。你能写成文档让 Marco 看看吗？
B: Sure. I'll {loop him in} and share a draft by Thursday. | 好的。我会拉上他，周四前发个草稿。
* The problem isn't ..., it's ... | 问题不在……，而在…… | The problem isn't React, it's how we manage state. | 问题不在 React，而在我们怎么管理状态。
* ... feels like over-engineering for ... | 对……来说，……感觉是过度设计 | A message queue feels like over-engineering for a team of three. | 对一个三人团队来说，上消息队列感觉是过度设计。
* Step one: ... Step two: ... | 第一步……第二步…… | Step one: add tests. Step two: refactor the payment module. | 第一步：加测试。第二步：重构支付模块。
* It makes ... easier. | 它让……更容易 | A clear interface makes testing much easier. | 清晰的接口让测试容易很多。
! 背下这段架构观点，开会讨论「要不要重构」时直接用：My take: we don't need microservices yet. Our monolith is fine. The real problem is that it's tightly coupled. Let's decouple the modules, give each one a clear interface, and keep a single source of truth for user data. That's simple, maintainable, and not over-engineering.
#46 对接客户的订单 API | 自由职业者 Leo 在帮客户做一个移动端，需要对接合作方 FitTrack 的订单 API。他约了对方的后端工程师 Ana 开了个 Zoom 会，一项项把问题问清楚。
@ Leo, Ana
A: Hi Ana, thanks for {jumping on}. I'm integrating your orders API, and I'm {running into} a few issues. | 嗨 Ana，谢谢你抽空上线。我在对接你们的订单 API，遇到了几个问题。
B: {No problem}. Which {endpoint}? | 没问题。哪个接口？
A: GET /orders. Every {request} returns a 401. | GET /orders。每个请求都返回 401。
B: Okay, 401 is an {authentication} error. We don't know who you are. Are you sending the {access token}? | 好，401 是认证错误，就是我们不知道你是谁。你有带访问令牌吗？
A: Yes, in a {header} called Token. | 带了，放在一个叫 Token 的请求头里。
B: Ah, {that's the issue}. It should be the Authorization header, with the word Bearer before the token. | 啊，问题就在这。应该放在 Authorization 请求头里，token 前面加上 Bearer。
A: Let me try... Okay, now I get a 403. | 我试试……好，现在变成 403 了。
B: {Progress}! A 403 means we know who you are, but you don't have permission. That's {authorization}. | 有进步！403 表示我们知道你是谁，但你没有权限。这是授权的问题。
A: {Got it}. So my token needs the orders scope? | 明白了。所以我的 token 需要 orders 权限范围？
B: Exactly. I'll add it now. Try again in a minute. | 对。我现在就加，一分钟后再试。
A: It works! The {response} looks good. | 成功了！响应看起来没问题。
~ 数据量和限流
A: Next question. Can I get all the orders in one call? There are about fifty thousand. | 下一个问题。我能一次拿到所有订单吗？大概有五万条。
B: No, we use {pagination}. You get a hundred per page, and each response has a next cursor. | 不行，我们有分页。每页一百条，每个响应里都有一个下一页的游标。
A: Do I pass the cursor as a {parameter}? | 游标是作为参数传吗？
B: Yes, just add it to the {query string}. Like ?cursor=abc. | 对，加到查询字符串里就行，比如 ?cursor=abc。
A: And is there a {rate limit}? I don't want to get blocked. | 有限流吗？我可不想被封。
B: Sixty requests per minute. If you go over, you get a 429 {status code}. Just wait a bit and retry. | 每分钟六十次。超了会返回 429 状态码，等一会儿再重试就好。
~ 订单变化怎么通知
A: Last thing. Do I need to poll for new orders every minute? | 最后一个问题。我需要每分钟轮询一次新订单吗？
B: {Please don't}, ha. We have a {webhook}. We send a POST to your URL whenever an order changes. | 千万别，哈。我们有 webhook，订单一有变化就往你的 URL 发一个 POST。
A: Nice. What does the {payload} look like? | 好。载荷长什么样？
B: It's in our docs. The {schema} is the same as the order object. | 文档里有。结构和订单对象一样。
A: And if you change the API later, will my code break? | 如果你们以后改了 API，我的代码会坏吗？
B: No. We do {versioning} in the URL, and v1 will be supported for at least a year. | 不会。我们在 URL 里做版本管理，v1 至少还会支持一年。
A: Great. Is there an {SDK} for TypeScript? | 太好了。有 TypeScript 的 SDK 吗？
B: There is, but {to be honest}, it's a bit outdated. The REST API is safer for now. | 有，但说实话有点过时了。现在直接用 REST API 更稳。
A: {Good to know}. Thanks, Ana. {This was super helpful}. | 了解。谢谢 Ana，这次真的帮大忙了。
* I'm running into ... when ... | 我在……的时候遇到了…… | I'm running into a CORS error when I call the API from the browser. | 我从浏览器调 API 的时候遇到了 CORS 错误。
* Every request returns ... | 每个请求都返回…… | Every request returns an empty list, even with a valid token. | 就算 token 是有效的，每个请求也都返回空列表。
* What does the ... look like? | ……长什么样？ | What does the error response look like? | 错误响应长什么样？
* If you change ..., will ...? | 如果你们改了……，……会……吗？ | If you change the schema, will you tell us in advance? | 如果你们改了结构，会提前通知我们吗？
! 背下这组状态码口诀，调接口时一眼看懂：401 = Who are you?（authentication 认证失败）；403 = I know who you are, but you can't do this.（authorization 没有权限）；404 = Wrong endpoint or no such thing.（找不到）；429 = Slow down, you hit the rate limit.（被限流）；500 = Our bad.（服务器出错，不是你的问题）
#47 和设计师对新的兑换页面 | 钱包 App 要上线新的代币兑换页。设计师 Nadia 和前端开发 Tom 在 Zoom 上一起过 Figma 设计稿，把开发前该问的都问清楚。
@ Nadia, Tom
A: Hey Tom, {did you get a chance to} look at the new swap page in Figma? | 嗨 Tom，你看过 Figma 里新的兑换页了吗？
B: Yeah, {I love it}. The {layout} is much cleaner than before. | 看了，我很喜欢。布局比以前清爽多了。
A: Thanks! Do you think you can make it {pixel-perfect}? | 谢谢！你觉得能做到像素级还原吗？
B: {Pretty close}. But the {styling} for the token picker is new. It's not in our {design system} yet. | 差不多吧。不过代币选择器的样式是新的，我们的设计系统里还没有。
A: Ah, {good catch}. I'll add it as a new component this week. | 啊，眼尖。我这周把它加成一个新组件。
B: Also, is it {responsive}? I only see the desktop version. | 还有，它是响应式的吗？我只看到了桌面版。
A: Oops. The mobile frames are on page two. And there's a {dark mode} version too. | 哎呀，移动端的画板在第二页。还有一版深色模式。
B: Nice. What about the {animation} when the swap is done? | 好。兑换完成时的动画呢？
A: Just a small fade. Nothing heavy. Users shouldn't have to wait for it. | 就一个小小的淡出，不要太重，别让用户等它。
~ 交互细节
B: What should we show while the price is updating? We need a {loading state}. | 价格更新的时候显示什么？我们需要一个加载状态。
A: A skeleton for the price row. Not a big spinner. | 价格那一行用骨架屏，别用大转圈。
B: Got it. And {form validation}? Like when the amount is bigger than the balance. | 明白。那表单校验呢？比如输入金额超过余额的时候。
A: Show the error {right under} the input, in red, as soon as they type. | 在输入框正下方用红字显示错误，一输入就显示。
B: Easy. The amount is already in a {hook}, so I can check it on every change. | 简单。金额已经放在一个 hook 里了，每次变化我都能检查。
A: How do you share the balance between components? Is it passed as a {prop}? | 余额在组件之间怎么共享？是作为 prop 传吗？
B: Right now, yes. But it's {getting messy}. We'll probably add proper {state management} with Zustand. | 现在是的，但越来越乱了。我们可能会用 Zustand 正经做一下状态管理。
~ 上线前的检查
A: One more thing. Can we make sure it's good for {accessibility}? Keyboard and screen readers. | 还有一件事。能确保无障碍做好吗？键盘操作和屏幕阅读器。
B: {Definitely}. I'll add labels and check the color contrast, especially in dark mode. | 当然。我会加上标签，检查颜色对比度，尤其是深色模式下。
A: And {cross-browser}? Last time Safari broke the gradients. | 那跨浏览器呢？上次 Safari 把渐变搞坏了。
B: {Don't remind me}. I'll test on Safari, Chrome and Firefox this time. | 别提了。这次我会在 Safari、Chrome 和 Firefox 上都测一遍。
A: Ha. Oh, and the page sometimes flashes on first load. What is that? | 哈。哦对了，页面第一次加载时有时会闪一下，那是什么？
B: That's a {hydration} issue. The server HTML doesn't match what React renders in the browser. I'll fix it. | 那是水合的问题。服务端的 HTML 和 React 在浏览器里渲染的不一致。我来修。
A: Thanks. {At the end of the day}, I care most about the {user experience}. | 谢谢。说到底，我最在意的还是用户体验。
B: Same. A pretty {user interface} doesn't help if the swap feels slow. | 我也是。兑换要是感觉很慢，界面再好看也没用。
A: {Couldn't agree more}. Let's sync again on Thursday. | 完全同意。我们周四再对一下。
* Did you get a chance to ...? | 你有空……了吗？（委婉催进度） | Did you get a chance to review my PR? | 你有空看我的 PR 了吗？
* Is it ...? I only see ... | 它是……吗？我只看到了…… | Is it final? I only see the draft version. | 这是定稿吗？我只看到了草稿版。
* What should we show while ...? | ……的时候我们该显示什么？ | What should we show while the transaction is pending? | 交易还在处理中的时候，我们该显示什么？
* ... doesn't help if ... | 如果……，……也没用 | A nice design doesn't help if users can't find the button. | 如果用户找不到按钮，设计再好看也没用。
! 背下这段前端 PR 描述，每次提交页面类改动都能套用：This PR builds the new swap page. The layout is responsive and supports dark mode. I added a loading state for the price, form validation for the amount, and keyboard support for accessibility. Tested cross-browser on Chrome, Safari and Firefox. Also fixed the hydration warning on first load.
#48 一起过一遍我的 PR | 中国开发 Wei 提了一个订单相关的 PR，资深后端 Ben 留了不少评论。两人开 Zoom 一条条过，顺便聊了重复扣款和每晚报表拖慢系统的问题。
@ Ben, Wei
A: Hey Wei, I {left a few comments} on your PR. Want to {go through them} together? | 嗨 Wei，我在你的 PR 上留了几条评论，要不要一起过一遍？
B: Sure. Is it the orders page? I know it's a bit slow. | 好啊。是订单页吗？我知道它有点慢。
A: Yeah. You have an {N+1 query} there. For fifty orders, you run fifty-one queries. | 对。那里有个 N+1 查询，五十个订单就要跑五十一条查询。
B: Oh no. I just used the {ORM} and didn't check the SQL. | 糟了。我只是用了 ORM，没看生成的 SQL。
A: {Happens to everyone}. Just load the items in one {query} with a join. | 谁都踩过这个坑。用一个 join 在一条查询里把商品都查出来就好。
B: Got it. Should I also add an {index}? | 明白。我还要加索引吗？
A: Yes, on the order_id {column} in the items {table}. Right now the {database} scans the whole table. | 要，给 items 表的 order_id 列加。现在数据库在全表扫描。
B: Isn't order_id already a {foreign key}? | order_id 不是已经是外键了吗？
A: It is, but Postgres doesn't index foreign keys automatically. Only the {primary key} gets one. | 是，但 Postgres 不会自动给外键建索引，只有主键会自动有。
B: {Good to know}. I always assumed it did. | 涨知识了。我一直以为会自动建。
~ 被扣了两次钱
A: Second thing. Did you see the bug report about double charges? | 第二件事。你看到重复扣款的 bug 报告了吗？
B: Yeah. Two users were charged twice for one order. | 看到了。有两个用户一个订单被扣了两次钱。
A: I think it's a {race condition}. If someone clicks Pay twice quickly, both requests see the same status. | 我觉得是竞态条件。如果有人快速点两次支付，两个请求看到的是同一个状态。
B: And both think the order is unpaid. {Makes sense}. | 所以两个请求都以为订单没付钱。说得通。
A: Exactly. {Concurrency} bugs like this never show up when you test locally. | 没错。这种并发 bug 在本地测试时永远不会出现。
B: How should I fix it? A lock? | 那我该怎么修？加锁？
A: A row lock works, or a unique constraint on the payment ID. Either way, the database protects {consistency} for us. | 行锁可以，或者给支付 ID 加个唯一约束。不管哪种，都是让数据库帮我们保证一致性。
~ 每晚的报表
B: Last question. The nightly report makes the whole app slow at 2 a.m. | 最后一个问题。每晚的报表会让整个应用在凌晨两点变慢。
A: It's a {cron job}, right? Running on the main database? | 那是个定时任务吧？跑在主库上？
B: Yeah. It builds a big sales report every night. | 对，每晚生成一份很大的销售报表。
A: Point it at the {read replica} instead. It has the same data, so the main database stays fast. | 改成连只读副本。数据是一样的，这样主库就不会被拖慢。
B: Nice. And the confirmation emails? They're still sent inside the request. | 好。那确认邮件呢？现在还是在请求里发的。
A: Move them to a {background job}. Put a message on the {queue}, and a worker sends the email later. | 挪到后台任务里。往队列里放一条消息，让 worker 之后去发邮件。
B: Okay. I also want to test the migration on staging today. | 好的。我今天还想在预发布环境测一下迁移。
A: Sure, but {double-check} there's a fresh {backup} first. {You can never be too careful}. | 可以，但先确认一下有最新的备份。小心驶得万年船。
B: {Will do}. Thanks, Ben. I learned a lot today. | 好的。谢谢 Ben，今天学到很多。
* Want to go through ... together? | 要不要一起过一遍……？ | Want to go through the test results together? | 要不要一起过一遍测试结果？
* I always assumed ... | 我一直以为…… | I always assumed the ORM handled that for us. | 我一直以为 ORM 会帮我们处理这个。
* Point it at ... instead. | 改成连……吧 | The tests are hitting production. Point them at staging instead. | 测试在连生产环境，改成连预发布吧。
* Either way, ... | 不管哪种（方法），…… | We can use a lock or a queue. Either way, we need a test for it. | 我们可以用锁，也可以用队列。不管哪种，都得给它写个测试。
! 背下这份后端 PR 自查清单，提 PR 前对着念一遍：Before I open a backend PR, I check five things. No N+1 query. An index on every column I filter by. No race condition when a user clicks twice. Slow work goes to a background job. And a fresh backup before any migration.
#49 给客户推荐托管方案 | Kevin 在做自由职业，客户 Sarah 是 NFT 票务创业公司 TicketDrop 的创始人，不太懂技术。上线前她约 Kevin 开会，问网站放在哪、开票那天扛不扛得住、每月要花多少钱。
@ Sarah, Kevin
A: Kevin, {quick question} before we launch. Where should we host the app? | Kevin，上线前问你个问题。我们的应用放在哪里比较好？
B: I'd suggest AWS. It's the {cloud provider} I know best, and their Singapore {region} is close to most of your users. | 我建议用 AWS。这是我最熟的云服务商，而且他们的新加坡区域离你大部分用户都很近。
A: Okay. Do we need our own {server}? | 好。我们需要自己的服务器吗？
B: Not really. I'd go {serverless} for the API. You only pay when someone uses it. | 不太需要。API 我建议用无服务器架构，有人用的时候才付钱。
A: {Sounds good}. Any downsides? | 听起来不错。有什么缺点吗？
B: One. If nobody calls the API for a while, the first request is slower. That's called a {cold start}. | 有一个。如果一段时间没人调用 API，第一个请求会慢一点，这叫冷启动。
A: How slow are we talking? | 大概慢多少？
B: About one second. For a ticket site, that's {totally fine}. | 一秒左右。对票务网站来说，完全没问题。
A: And the database? I really don't want to manage it myself. | 那数据库呢？我真的不想自己管。
B: {Neither do I}, ha. We'll use a {managed service}. AWS handles the updates and backups. | 我也不想，哈。我们用托管服务，升级和备份都由 AWS 负责。
A: Where do the event images go? | 活动图片放在哪？
B: In {storage}, an S3 {bucket}. And we put a {CDN} in front, so images load fast everywhere. | 放在存储里，一个 S3 存储桶。前面再加个 CDN，这样在哪图片都加载得快。
~ 域名和证书
A: I bought the {domain} last week. ticketdrop.io. What do you need from me? | 我上周买了域名，ticketdrop.io。你需要我提供什么？
B: Just access to your {DNS} settings. I'll point the domain to our app. | 只要你的 DNS 设置权限就行。我会把域名指向我们的应用。
A: Will the site have the little lock icon in the browser? | 网站在浏览器里会有那个小锁图标吗？
B: Yes. I'll set up a free {SSL certificate}. It renews automatically, so you don't have to {worry about it}. | 会。我会配一个免费的 SSL 证书，自动续期，你不用操心。
~ 开票那天和每月费用
A: {My biggest worry} is the big concert drop next month. Thousands of people at the same time. | 我最担心的是下个月那场大型演唱会开票，几千人同时进来。
B: The serverless part scales by itself. For the live seat map, I'll {provision} two small {instances}. | 无服务器那部分会自己扩容。实时座位图那部分，我会开两台小实例。
A: Only two? What if traffic {goes through the roof}? | 只有两台？如果流量暴涨怎么办？
B: We'll turn on {auto-scaling}. It adds instances when CPU goes up, and a {load balancer} spreads the traffic between them. | 我们会开自动扩容。CPU 一高就加实例，再用负载均衡器把流量分到各台上。
A: {Love it}. Last question. What's the monthly {cost}? | 太好了。最后一个问题，每个月要多少钱？
B: Around 80 to 150 dollars at the start. I'll set up a billing alert, so there are {no surprises}. | 刚开始大概 80 到 150 美元。我会设置一个账单提醒，保证不会有意外。
A: Perfect. {Let's go with that}. | 完美，就这么定了。
* I'd suggest ..., because ... | 我建议……，因为…… | I'd suggest Vercel, because the frontend is already in Next.js. | 我建议用 Vercel，因为前端本来就是 Next.js。
* I'd go ... for ... | ……我建议用…… | I'd go serverless for the API and a managed database for the data. | API 我建议用无服务器，数据用托管数据库。
* What do you need from me? | 你需要我提供什么？ | Happy to help with the launch. What do you need from me? | 很乐意帮忙上线。你需要我提供什么？
* ..., so there are no surprises. | ……，这样就不会有意外 | I'll send you the invoice draft first, so there are no surprises. | 我先把账单草稿发给你，这样就不会有意外。
! 背下这段给客户的托管方案说明，接单时直接改改就能用：Here's my hosting plan. AWS as the cloud provider, in the Singapore region. A serverless API, a managed service for the database, and images in an S3 bucket behind a CDN. For traffic spikes, auto-scaling with a load balancer. Estimated cost: 80 to 150 dollars a month, with a billing alert so there are no surprises.
#50 上线前的安全审查 | 管理后台下周五上线。安全工程师 Emma 刚做完安全审查，和开发 Raj 开会，一个个过发现的问题。
@ Emma, Raj
B: Hi Emma. Thanks for doing the {security review} on the admin dashboard. | 嗨 Emma，谢谢你帮管理后台做安全审查。
A: {Of course}. {Overall} it looks good, but I found two issues. | 应该的。总体不错，但我发现了两个问题。
B: {Uh-oh}. {Hit me}. | 糟糕。说吧。
A: First, the comment field has an {XSS} {vulnerability}. You render user input as raw HTML. | 第一，评论框有 XSS 漏洞。你把用户输入当成原始 HTML 渲染了。
B: Oh. So an {attacker} could inject a script? | 哦。所以攻击者可以注入脚本？
A: Exactly. And steal other admins' sessions. You need to {sanitize} the input, or just render it as plain text. | 对，还能盗走其他管理员的会话。你得过滤输入，或者直接当纯文本渲染。
B: Got it. What's the second one? | 明白了。第二个呢？
A: The search endpoint builds SQL by joining strings. That's a {textbook} {SQL injection}. | 搜索接口是用字符串拼接来生成 SQL 的，这是教科书级别的 SQL 注入。
B: Ugh, that's old code. I'll switch it to parameterized queries today. | 唉，那是老代码。我今天就改成参数化查询。
A: Thanks. Can you {patch} both before Friday's release? | 谢谢。周五发布前两个都能修好吗？
B: Yes, {for sure}. | 能，没问题。
~ 密码和用户数据
B: While we're at it, can you check how we store passwords? | 顺便问一下，你能看看我们是怎么存密码的吗？
A: I did. You {hash} them with bcrypt. That's good. | 看过了。你们用 bcrypt 做哈希，这没问题。
B: Phew. What about users' phone numbers and addresses? | 呼。那用户的手机号和地址呢？
A: That's {sensitive data}. We should {encrypt} it at rest and never write it to the logs. | 那是敏感数据。应该在存储时加密，而且绝不能写进日志。
B: Hmm, I think we log full request bodies in one place. | 嗯，我记得有个地方会把完整的请求体写进日志。
A: Then that's a {leak} {waiting to happen}. Please remove it. | 那就是个随时会发生的泄露，请删掉。
B: Will do. Oh, and I found AWS {credentials} in an old config file. | 好的。哦对了，我还在一个旧配置文件里发现了 AWS 的凭证。
A: {Rotate them right away}, and move them to the secrets manager. | 马上轮换掉，然后挪到密钥管理服务里。
~ 谁能访问什么
B: Last thing. Right now, every admin can do everything. | 最后一件事。现在每个管理员什么都能做。
A: Yeah, that's risky. We should add {role-based access}. Support staff only need to read orders. | 对，这很危险。我们应该加上基于角色的访问控制。客服只需要能看订单。
B: So, {least privilege}. Each role gets only the {permissions} it needs. | 所以就是最小权限原则。每个角色只给它需要的权限。
A: Exactly. And please turn on {two-factor authentication} for all admin accounts. | 没错。另外请给所有管理员账号开启双重认证。
B: Is that really needed? We're a small team. | 真的有必要吗？我们团队很小。
A: Small teams get hit by {phishing} all the time. One fake login email, and someone has your password. | 小团队一直被钓鱼攻击。一封假的登录邮件，别人就拿到你的密码了。
B: {Fair point}. I'll make 2FA required. Thanks for catching all this. | 说得对。我会把 2FA 设成必须的。谢谢你把这些都查出来。
* I found two issues. First, ... Second, ... | 我发现了两个问题。第一……第二…… | I found two issues. First, the token never expires. Second, there's no rate limit. | 我发现了两个问题。第一，token 永不过期。第二，没有限流。
* An attacker could ... | 攻击者可以…… | An attacker could reset any user's password with this link. | 攻击者可以用这个链接重置任何用户的密码。
* Can you patch ... before ...? | ……前你能修好……吗？ | Can you patch the login bug before the demo? | 演示之前你能把登录的 bug 修好吗？
* That's a ... waiting to happen. | 那是个迟早会出的…… | No backups at all? That's a disaster waiting to happen. | 一个备份都没有？那迟早要出大事。
! 背下这份发版前安全自查清单，做 security review 时逐条确认：Before every release: sanitize user input to stop XSS. Use parameterized queries against SQL injection. Hash passwords, and encrypt sensitive data. Never commit credentials. Follow least privilege with role-based access. Turn on two-factor authentication. Not sure? Ask for a security review.
#51 文档大改造 | Nova Labs 下周要办黑客松，开发者 Hannah 发现很多人卡在 SDK 安装上，于是拉后端同事 Ravi 开个短会，一起整理文档。
@ Hannah, Ravi
A: Hey Ravi, {got a sec}? We need to talk about the SDK documentation. | 嘿 Ravi，有空吗？我们得聊聊 SDK 的文档。
B: Uh-oh. That doesn't sound good. What happened? | 呃，听起来不太妙。怎么了？
A: Three people in the hackathon Discord {got stuck on} the installation. Same error every time. | 黑客松 Discord 里有三个人卡在安装这一步，每次都是同一个错误。
B: Let me guess. They're using Node 18? | 我猜猜，他们用的是 Node 18？
A: Yep. The README still says Node 18 works, but we dropped it last month. It's totally outdated. | 对。README 里还写着支持 Node 18，可我们上个月就不支持了。完全过时了。
B: {That's on me}. I changed the config and forgot to update the docs. | 这是我的锅。我改了配置，忘了更新文档。
A: {No big deal}. But can you add a prerequisites list at the top? | 没事。不过你能在最上面加一个前置条件列表吗？
B: Sure. Node 20 or later, pnpm, and a wallet with some testnet ETH. Anything else? | 好。Node 20 以上、pnpm，还有一个有测试网 ETH 的钱包。还有别的吗？
A: An RPC URL. People always forget that one. | RPC 地址。大家总是忘这个。
~ 重新组织文档
B: Honestly, the README is way too long. Nobody reads a wall of text. | 说实话，README 太长了。没人会看一大坨文字。
A: Agreed. Let's keep it concise and move the details into separate pages. | 同意。保持简洁，细节挪到单独的页面去。
B: So the README just has a short Getting Started section? | 那 README 里就只放一个简短的快速入门？
A: Exactly. Install, configure, send your first payment. Five minutes, {tops}. | 对。安装、配置、发出第一笔支付。最多五分钟。
B: I'll add a code snippet for each step, so people can just copy and paste. | 我每一步都配一个代码片段，大家直接复制粘贴就行。
A: Perfect. And can you draw a diagram of the payment flow? Wallet, SDK, contract, webhook. | 完美。你还能画一张支付流程图吗？钱包、SDK、合约、webhook。
B: Sure. And what about the longer stuff? | 没问题。那长一点的内容呢？
A: I'll write a full tutorial. Like, build a checkout page from scratch. | 我来写一个完整的教程，比如从零做一个结账页面。
B: Nice. Should we also record a video walkthrough? | 不错。要不要再录一个视频讲解？
A: Good idea. Ten minutes, max. I can do it on Thursday. | 好主意。最多十分钟，我周四可以录。
~ 收尾和规矩
B: What about the troubleshooting page? Half our Discord questions are the same five errors. | 那故障排查页面呢？Discord 里一半的问题都是那五个错误。
A: Let's turn those into an FAQ. "Why does my transaction fail?" That kind of thing. | 把这些整理成常见问题吧。比如「为什么我的交易失败了？」这种。
B: Got it. Oh, and the retry logic has zero comments. It's really hard to follow. | 明白。哦对了，重试逻辑一条注释都没有，很难看懂。
A: Yeah, add a few inline comments there. Just explain the why, not the what. | 是的，那里加几条行内注释。只解释为什么，别复述代码在干什么。
B: {Fair enough}. But how do we keep all this up to date next time? | 有道理。可下次怎么让这些文档保持最新呢？
A: Simple. If your PR changes behavior, it updates the docs too. No docs, no merge. | 简单。如果你的 PR 改了行为，就要顺便更新文档。没文档，不合并。
B: Ha, strict. But {I'm in}. I'll open a PR by tomorrow. | 哈，挺严格。不过我同意。我明天之前提 PR。
* Can you add ... to the README? | 你能把……加到 README 里吗？ | Can you add the new API key setup to the README? | 你能把新的 API key 配置步骤加到 README 里吗？
* The docs say ..., but actually ... | 文档上写的是……，但实际上…… | The docs say the limit is 100 requests, but actually it's 50. | 文档上写的限制是 100 次请求，但实际上是 50 次。
* Let's keep it concise and move ... into ... | 我们保持简洁，把……挪到……里 | Let's keep it concise and move the edge cases into the FAQ. | 保持简洁吧，把边界情况挪到常见问题里。
* If your PR changes ..., please update ... too. | 如果你的 PR 改了……，也请更新…… | If your PR changes the API, please update the docs too. | 如果你的 PR 改了 API，也请同步更新文档。
! 一份好 README 的模板，写自己的开源项目照抄这个结构：One-line summary of what it does. Prerequisites: Node 20 or later. Installation: one command. Getting Started: a short code snippet that works. A simple diagram of how it works. Troubleshooting and FAQ for common errors. Then a link to the full tutorial and the video walkthrough. Keep it concise, and keep the documentation up to date. Outdated docs are worse than no docs.
#52 评审一份 RFC | Aisha 写了一份 RFC，提议用自建索引器代替轮询 RPC 节点。她约资深工程师 Marco 开个视频会，听听他的评审意见。
@ Aisha, Marco
A: Hey Marco, thanks for reading my RFC. {Be honest}. How bad is it? | 嘿 Marco，谢谢你看我的技术提案。说实话，有多糟？
B: {Not bad at all}. The problem statement is really clear. Polling the RPC every ten seconds just doesn't scale. | 一点也不糟。问题陈述写得很清楚。每十秒轮询一次 RPC，确实撑不住了。
A: Yeah, we hit the rate limit almost every day now. | 是啊，我们现在几乎每天都撞到限流。
B: One thing, though. Can you add a non-goals section? People will ask about historical data. | 不过有一点。你能加一节「非目标」吗？肯定会有人问历史数据怎么办。
A: Good call. Migrating old data is {out of scope} for now. I'll {spell that out}. | 好建议。迁移旧数据这次不做。我会写清楚。
B: Great. And in Alternatives Considered, you only have two options. | 很好。还有，「备选方案」那一节你只写了两个。
A: A self-hosted indexer and a hosted subgraph. What am I missing? | 自建索引器和托管 subgraph。我漏了什么？
B: The boring one. Keep polling, but use WebSockets. You should explain why you rejected it. | 最无聊的那个：继续轮询，但改用 WebSocket。你得解释为什么不选它。
A: Fair. So, more rationale, less "trust me." | 有道理。所以要多写理由，少说「相信我」。
B: Exactly. A design doc isn't just about the answer. It's about the why. | 没错。设计文档不只是给出答案，更要讲清楚为什么。
~ 风险和验证
A: {For what it's worth}, I already built a proof of concept with the self-hosted option. | 顺便说一句，我已经用自建方案做了一个概念验证。
B: Oh, nice. Does it handle reorgs? | 哦，不错。能处理链重组吗？
A: In the prototype, yes. It rolls back the last few blocks and indexes them again. | 原型里可以。它会回滚最近几个区块，再重新索引。
B: Cool. So it's feasible. What's the biggest risk? | 酷。那就是可行的。最大的风险是什么？
A: The indexer falls behind, and users see old balances. | 索引器跟不上，用户看到的是旧余额。
B: And the mitigation? | 那应对措施呢？
A: If it's more than twenty blocks behind, we {fall back to} the RPC. Plus an alert. | 如果落后超过二十个区块，就退回用 RPC，同时触发告警。
B: Love it. Add a small pros and cons table too. People love tables. | 很好。再加一个优缺点的小表格。大家都爱看表格。
~ 上线和拍板
A: Okay. What about the rollout plan? | 好。那上线计划呢？
B: I'd run it in shadow mode first. Both systems run, and we evaluate the results side by side. | 我建议先跑影子模式。两套系统同时跑，我们把结果放在一起对比评估。
A: For a week? Then ten percent of users, then everyone? | 跑一周？然后放给 10% 的用户，再全量？
B: {Sounds about right}. Who needs to sign off? | 听起来差不多。谁需要批准？
A: You, Daniel from infra, and Priya for the frontend. | 你、基础设施组的 Daniel，还有负责前端的 Priya。
B: Send it to them today. I want a decision by Friday, so we're not stuck in comments for a month. | 今天就发给他们。我希望周五前能拍板，别在评论里耗一个月。
A: {Will do}. Thanks, Marco. This really helped. | 好的。谢谢 Marco，帮大忙了。
* ... is out of scope for this RFC. | ……不在这次方案的范围内 | Mobile support is out of scope for this RFC. | 移动端支持不在这次方案的范围内。
* We considered ..., but decided against it because ... | 我们考虑过……，但没选，因为…… | We considered Redis, but decided against it because we don't need persistence. | 我们考虑过 Redis，但没选，因为我们不需要持久化。
* The main risk is ..., and the mitigation is ... | 主要风险是……，应对措施是…… | The main risk is data loss, and the mitigation is daily backups. | 主要风险是数据丢失，应对措施是每天备份。
* Who needs to sign off on ...? | ……需要谁批准？ | Who needs to sign off on the new database schema? | 新的数据库表结构需要谁批准？
* I'd like a decision by ..., so ... | 我希望……之前能定下来，这样…… | I'd like a decision by Wednesday, so we can start next sprint. | 我希望周三前能定下来，这样下个 Sprint 就能开工。
! 一份 RFC 的骨架，背下来就能写自己的方案：Problem statement: what's broken and how bad it is. Goals and non-goals. Proposal. Alternatives considered, with pros and cons and the rationale for our choice. Risks, and a mitigation for each risk. Rollout plan. Who needs to sign off, and when we need a decision. Tip: build a proof of concept first, so everyone knows it's feasible.
#53 重写还是慢慢改？ | 开发 Tom 被支付服务的老代码折磨了两天，他找工程经理 Lena 聊，想推倒重写。Lena 有不同的想法。
@ Tom, Lena
A: Lena, {can I be honest}? The payments service is a nightmare. | Lena，我能说实话吗？支付服务简直是噩梦。
B: Ha. {Tell me how you really feel}. | 哈，别憋着，说说你的真实感受。
A: It's legacy code from 2019. One file, three thousand lines. Pure spaghetti code. | 那是 2019 年的老代码，一个文件三千行，纯纯的一团乱麻。
B: Yeah, I know. We have a lot of technical debt there. | 是啊，我知道。那里欠了很多技术债。
A: Yesterday's bug took me two days. The actual change was one line. | 昨天那个 bug 花了我两天，实际改动只有一行。
B: Ouch. So how did you fix it? | 惨。那你最后怎么修的？
A: {To be fair}, it's a bit hacky. I wrapped the call in a try-catch and retried three times. | 说句公道话，有点取巧。我把调用包在 try-catch 里，重试三次。
B: So it's a band-aid. | 所以是治标不治本。
A: Totally. It's quick and dirty, but it {stops the bleeding} for now. | 完全是。又快又糙，但至少先止血了。
B: Okay. As long as we both agree it's temporary. | 行，只要我们都同意这是临时的。
~ 推倒重写，还是一点点改？
A: Honestly, I think we should rewrite the whole thing in TypeScript. | 说真的，我觉得应该用 TypeScript 把整个服务重写。
B: Hmm. {I've seen that movie before}. Big rewrites take six months and ship nothing. | 嗯……这种剧情我见过。大重写一搞就是半年，啥也上不了线。
A: Fair point. So what do you suggest? | 有道理。那你有什么建议？
B: Let's go incremental. Move one endpoint at a time to a new service. | 我们一点点来，一次把一个接口挪到新服务里。
A: And once an endpoint is moved, we deprecate the old one? | 每挪完一个接口，就把旧的标记为废弃？
B: Exactly. Add a warning log, wait two releases, then delete it. | 对。加一条警告日志，等两个版本，然后删掉。
A: There's also a lot of dead code. Whole functions nobody calls. | 里面还有很多死代码，整个函数都没人调用。
B: That's low-hanging fruit. Delete it this sprint. | 这个最容易见效，这个 Sprint 就删掉。
~ 怎么说服产品经理
A: But how do we sell this to product? They only care about features. | 可是我们怎么说服产品那边？他们只关心功能。
B: Show them the numbers. How much time goes into maintenance every sprint? | 拿数据给他们看。每个 Sprint 有多少时间花在维护上？
A: Around thirty percent, I'd say. | 我估计三成左右。
B: That's our pitch. Every time we clean up one part, new features get faster. | 这就是我们的说辞。每清理好一块，新功能就能做得更快。
A: Should I list the worst code smells too? Long functions, magic numbers, copy-paste everywhere. | 要不要把最严重的代码坏味道也列出来？超长函数、魔法数字、到处复制粘贴。
B: Yes, but keep it short. And replace your retry hack with a permanent fix by the end of the month. | 要，但要简短。还有，月底前把你那个重试的临时方案换成彻底的修复。
A: {Deal}. I'll put it all in a doc today. | 成交。我今天就整理成文档。
* It's a bit hacky, but it works for now. | 有点取巧，但目前能用 | It's a bit hacky, but it works for now. I'll clean it up next sprint. | 有点取巧，但目前能用。下个 Sprint 我再整理。
* This is a temporary fix until ... | 这是个临时方案，等……之后再换掉 | This is a temporary fix until we upgrade the library. | 这是个临时方案，等我们升级这个库之后再换掉。
* Let's start with the low-hanging fruit, like ... | 先从最容易见效的事做起，比如…… | Let's start with the low-hanging fruit, like removing unused dependencies. | 先从最容易见效的做起，比如删掉没用的依赖。
* Instead of a full rewrite, let's ... | 与其推倒重写，不如…… | Instead of a full rewrite, let's add tests and refactor one module at a time. | 与其推倒重写，不如先补测试，再一次重构一个模块。
! 跟经理或产品经理申请时间还技术债，可以这样说：We have a lot of technical debt in the payments service. It's mostly legacy code and spaghetti code, and we spend 30% of every sprint on maintenance. I don't want a big rewrite. I suggest an incremental plan: first the low-hanging fruit, like deleting dead code. Then we clean up one module at a time and deprecate the old endpoints. No more band-aid fixes. Let's make it permanent.
#54 第一次远程结对 | Kevin 和同事 Yuki 第一次远程结对编程。仪表盘上的代币余额显示成了 NaN，Kevin 打字，Yuki 在旁边指挥。
@ Yuki, Kevin
A: Okay, {you drive}, I'll navigate. Can you share your screen? | 好，你来打字，我来指挥。你能共享一下屏幕吗？
B: Sure. Can you see my VS Code? | 好的。你能看到我的 VS Code 吗？
A: Yep. Could you zoom in a bit? The font is tiny on my side. | 能。你能放大一点吗？我这边字太小了。
B: How's that? | 这样呢？
A: Much better. So this is our first pair programming session. {No pressure}. | 好多了。这是我们第一次结对编程，别紧张。
B: Ha. So I'm the driver. I type, and you tell me where to go? | 哈。所以我是打字的那个，我来敲，你告诉我往哪走？
A: Exactly. Open formatBalance.ts. Can you scroll up to the top? | 对。打开 formatBalance.ts。能滚到最上面吗？
B: Here. This function takes the raw balance and the token decimals. | 这儿。这个函数接收原始余额和代币精度。
A: Hold on. What's on line twelve? | 等一下，第十二行是什么？
B: A variable called "d". No idea what it means. | 一个叫 d 的变量，不知道什么意思。
~ 找到 bug
A: Me neither. Let's rename it to "decimals". | 我也不知道。把它改名成 decimals 吧。
B: Done. Now, this loop goes through every token in the list. | 好了。然后这个循环会遍历列表里的每个代币。
A: Okay. Now look at this condition. What if decimals is undefined? | 好。再看这个条件。如果 decimals 是 undefined 会怎样？
B: Oh. We never check for that. We just divide by undefined. | 哦，我们根本没检查这个，直接拿 undefined 去做除法了。
A: {There it is}. That's our NaN. | 找到了，这就是 NaN 的来源。
B: Should I add an early return with zero? | 要不要加一个提前返回，返回 0？
A: Yeah, go ahead. | 好，加吧。
~ 顺手重构
B: Okay, it works. But this code is ugly. Four levels of nested ifs. | 好，能用了。但这段代码太丑了，四层嵌套的 if。
A: Agreed. Let's extract the formatting part into its own helper. | 同意。把格式化的部分抽成一个单独的辅助函数吧。
B: What arguments should it take? Just the amount and the decimals? | 它应该接收哪些参数？只要数量和精度？
A: Yep. And an optional callback for errors, so the UI can show a toast. | 对。再加一个可选的错误回调，这样界面可以弹个提示。
B: Got it. {Give me a sec}... Okay, done. | 明白。等我一下……好了。
A: Nice. Run the tests. If they pass, let's {call it a day}. | 不错。跑一下测试，通过的话今天就到这儿。
B: All green! That was actually fun. Same time tomorrow? | 全绿！还挺好玩的。明天同一时间？
A: {You bet}. Tomorrow, I'll drive. | 当然。明天换我打字。
* Can you scroll up / zoom in a bit? | 能往上滚一点 / 放大一点吗？ | Can you scroll down a bit? I want to see the return value. | 能往下滚一点吗？我想看看返回值。
* What's on line ...? | 第……行是什么？ | What's on line 88? It looks like a typo. | 第 88 行是什么？看着像是拼错了。
* This function takes ... and returns ... | 这个函数接收……，返回…… | This function takes an order ID and returns the order status. | 这个函数接收订单 ID，返回订单状态。
* Let's extract ... into ... | 我们把……抽成…… | Let's extract the validation into a separate function. | 我们把校验逻辑抽成一个单独的函数吧。
* Let's rename ... to ... | 我们把……改名成…… | Let's rename "tmp" to "pendingOrders". | 我们把 tmp 改名为 pendingOrders 吧。
! 结对编程的「遥控器口令」，背熟就能远程结对：You drive, I'll navigate. Can you zoom in a bit? Scroll up. Hold on, what's on line 12? This function takes two arguments and returns a promise. This variable name isn't clear, let's rename it. The condition inside the loop is nested too deep, let's extract it and use an early return. Okay, go ahead and run the tests.
#55 你打字，我来念 | 远程结对时，Daniel 的电脑突然没电了。只能由刚入职的中国开发者 Mei 共享屏幕打字，Daniel 把命令和代码一个符号一个符号念给她听。
@ Daniel, Mei
A: Okay, my laptop just died, so you type and I'll {read it out}. Ready? | 好，我电脑刚没电了，所以你来打，我念给你听。准备好了吗？
B: Ready. {Go easy on me}. I still mix up the symbol names. | 好了。手下留情啊，我还老是把符号名字搞混。
A: {No worries}. Open the terminal. Type cd, space, tilde, slash, projects. | 没事。打开终端，输入 cd，空格，波浪号，斜杠，projects。
B: Tilde is the wavy one, right? Top left of the keyboard? | 波浪号是那个弯弯的，对吧？键盘左上角那个？
A: Yep. Now: git checkout, dash b, fix dash fee dash display. | 对。然后输入 git checkout，-b，fix-fee-display。
B: Done. What's next? | 好了。接下来呢？
A: Let's check the logs. Cat error dot log, space, pipe, space, grep timeout. | 我们看看日志。cat error.log，空格，竖线，空格，grep timeout。
B: Wait, pipe is the vertical line? Above the backslash? | 等等，pipe 就是那个竖线？在反斜杠上面那个？
A: {That's the one}. Shift plus backslash. | 就是它。Shift 加反斜杠。
~ 改 TypeScript
B: Okay, the logs look fine. What's next? | 好，日志看起来没问题。接下来呢？
A: Open fees dot ts and go to line eighteen. | 打开 fees.ts，跳到第十八行。
B: Got it. Wow, so many parentheses here. | 好了。哇，这里好多圆括号。
A: Ha, yeah. Read me the return line. | 哈，是啊。把 return 那一行念给我听。
B: Return, double quote, Fee, colon, dollar sign, curly brace, fee, close curly, double quote, semicolon. | return，双引号，Fee，冒号，美元符号，花括号，fee，右花括号，双引号，分号。
A: {There's your bug}. With double quotes, the dollar sign part is just plain text. | 这就是 bug 所在。用双引号的话，美元符号那部分只是普通文本。
B: Oh, so I need a backtick on both ends. It's a template literal! | 哦，所以两头要改成反引号，这是模板字符串！
A: Exactly. Now line twenty-five. After "items", add square bracket, zero, close bracket. | 对。然后第二十五行，在 items 后面加左方括号，0，右方括号。
B: Done. And this if statement has one equals sign. Is that right? | 好了。还有这个 if 里只有一个等号，这样对吗？
A: Nope. Make it triple equals. Three equals signs. | 不对。改成三个等号。
~ 最后几处
B: Done. Anything else? | 改好了。还有吗？
A: Yes, the import at the top. It says import, asterisk, as utils. | 有，最上面的 import。现在写的是 import * as utils。
B: Should I keep the asterisk? | 星号要保留吗？
A: No, just import formatGwei, in curly braces. It's clearer. Then make getFee generic: angle bracket, T, close angle bracket, right before the parentheses. | 不用，用花括号只引入 formatGwei，更清楚。然后把 getFee 改成泛型：尖括号，T，右尖括号，放在圆括号前面。
B: Done. And this if says isReady, double ampersand, hasGas. Keep it? | 好了。还有这个 if 写的是 isReady && hasGas，保留吗？
A: Keep it. Last thing: set MAX underscore RETRIES to three in the env file. | 保留。最后一件事：在 env 文件里把 MAX_RETRIES 设成 3。
B: Saved! That was {quite a workout}. | 保存了！真是一场高强度训练。
A: Ha, {you nailed it}. Next time, you read it to me. | 哈，你完全搞定了。下次换你念给我听。
* Go to line ..., right after ... | 跳到第……行，紧跟在……后面 | Go to line 30, right after the closing curly brace. | 跳到第 30 行，就在右花括号后面。
* Change the ... to a ... | 把……改成…… | Change the double quotes to backticks. | 把双引号改成反引号。
* Is that a ... or a ...? | 那是……还是……？ | Is that a slash or a backslash? | 那是斜杠还是反斜杠？
* It's all caps, with underscores. | 全大写，用下划线连接 | The variable is API_KEY. It's all caps, with an underscore. | 变量是 API_KEY，全大写，中间用下划线。
* Open ..., ..., close ... | 左……，……，右……（念括号的套路） | Open paren, user ID, close paren. | 左括号，user ID，右括号。
! 符号速查表，结对时随口就能念：( ) parentheses, open paren / close paren。[ ] square bracket。花括号 curly brace, open curly / close curly。< > angle bracket。; semicolon。: colon。" double quote。\` backtick。. dot。- dash。_ underscore。/ slash。\\ backslash。* asterisk, 口语说 star。& ampersand。竖线 pipe。= equals sign，== double equals，=== triple equals，=> arrow。~ tilde。! bang。# hash。@ at。
#56 一次不甩锅的回顾会 | 质押页面上线后出了一个 APY 显示错误。Sprint 结束，Priya 主持回顾会，开发 Jonas 是第一个发言的人。
@ Priya, Jonas
A: Okay, everyone, {let's kick off} the retrospective. Same format as always: start, stop, continue. | 好，各位，回顾会开始。格式和往常一样：开始、停止、继续。
B: Can we do the good stuff first? I need some good news. | 能先说好消息吗？我需要一点好消息。
A: Ha, sure. So, what went well this sprint? | 哈，好啊。这个 Sprint 有什么做得好的？
B: We shipped the staking page on time. That's huge. | 质押页面按时上线了，这可是大事。
A: Totally. And the collaboration with design was great. Lucas joined every standup. | 完全同意。和设计的协作也很棒，Lucas 每次站会都参加了。
B: Yeah, we should keep doing that. It saved so much back-and-forth on Slack. | 对，这个应该继续保持。省了在 Slack 上好多来回沟通。
A: Let's celebrate that for a second. {Big shout-out} to Lucas and the whole team. | 我们为此庆祝一下。大大感谢 Lucas 和整个团队。
B: Yeah, well deserved. They worked really hard on it. | 是啊，实至名归，他们真的很拼。
~ 不太顺利的地方
A: Okay. What could have gone better? | 好，哪些地方本可以做得更好？
B: The APY bug. We showed 120% instead of 12% for about an hour. | APY 那个 bug。有大概一个小时，我们把 12% 显示成了 120%。
A: Right. And {just to be clear}, this is not about who wrote that line. No blame here. | 对。先说清楚，这不是要追究谁写了那行代码。这里不追责。
B: Thanks. {To be honest}, I was a bit nervous about bringing it up. | 谢谢。说实话，我本来有点紧张要不要提这件事。
A: That's why psychological safety matters. If people hide mistakes, we never fix them. | 这就是心理安全感重要的原因。大家要是藏着错误，我们就永远修不好。
B: So I think the root issue is the decimals. We format them in three different places. | 我觉得根本问题在精度处理上。我们在三个不同的地方做格式化。
A: And it's recurring. The same thing happened in March with the swap page. | 而且这是反复出现的问题。三月份兑换页面也出过一样的事。
B: Exactly. So it's not {a one-off}. | 没错。所以这不是偶然。
A: So, what are the lessons learned? | 那么，经验教训是什么？
B: One shared place for formatting, and a test for every token we support. | 格式化只放在一个公共的地方，并且给我们支持的每个代币都写测试。
~ 行动项
A: Good. Let's keep it constructive. Can we turn that into action items? | 很好。我们保持建设性，能把它变成具体的行动项吗？
B: Sure. I'll take ownership of the shared formatting helper. | 可以。公共的格式化函数由我来负责。
A: Great. And for accountability, let's put it in Jira with a due date. | 很好。为了明确责任，把它放进 Jira，并定个截止日期。
B: {Fair enough}. One more thing: no more Friday evening deploys. | 合理。还有一件事：别再周五晚上发版了。
A: Agreed. That weekend really hurt team morale. That goes in the "stop" column. | 同意。那个周末真的很打击团队士气。这条放进「停止」那一栏。
B: Cool. So overall, not a bad sprint? | 好。所以总体来说，这个 Sprint 还不错？
A: {Not bad at all}. Thanks, everyone. See you in two weeks! | 一点都不差。谢谢大家，两周后见！
* What went well was ... | 做得好的是…… | What went well was the code review speed. Most PRs got merged in a day. | 做得好的是代码评审的速度，大部分 PR 一天内就合并了。
* ... could have gone better. Next time, let's ... | ……本可以做得更好。下次我们…… | The release notes could have gone better. Next time, let's write them before the release. | 发布说明本可以写得更好。下次我们在发布前就写好。
* I think the root issue is ... | 我觉得根本问题是…… | I think the root issue is that we don't have a staging environment. | 我觉得根本问题是我们没有预发布环境。
* I'll take ownership of ... | ……由我来负责 | I'll take ownership of the on-call schedule. | 值班表由我来负责。
* We should keep doing ... | 我们应该继续保持…… | We should keep doing these short design reviews. | 我们应该继续保持这种简短的设计评审。
! 回顾会发言模板，轮到你时照着说：What went well: we shipped on time, and the collaboration with design was great. We should keep doing the daily check-ins. What could have gone better: the APY bug. It's a recurring problem, and I think the root issue is that our formatting code is in three places. Lessons learned: one shared helper and more tests. I'll take ownership of it. No blame, just a better process.
#57 演示日：无 Gas 支付 | Demo Day 上，主持人 Grace 请开发 Lucas 演示团队新做的「免 Gas 结账」功能（用 ERC-4337 的 paymaster 替用户付 Gas）。
@ Grace, Lucas
A: Okay, {welcome back}, everyone. Next up is Lucas. He's going to present our new gasless checkout. | 好，欢迎回来，各位。下一位是 Lucas，他会展示我们新做的免 Gas 结账。
B: Thanks, Grace. Hi all. Can everyone see my slides? | 谢谢 Grace，大家好。大家能看到我的幻灯片吗？
A: {Loud and clear}. | 看得清清楚楚。
B: Great. I'll start with a quick overview, then a live demo, and then questions. | 好。我先简单概述一下，然后现场演示，最后问答。
A: Sounds good. Take it away. | 好的，开始吧。
B: So, at a high level, users can now pay without holding any ETH. We pay the gas for them. | 从宏观上讲，用户现在付款不需要持有任何 ETH，我们替他们付 Gas。
A: Through a paymaster, right? | 是通过 paymaster 实现的，对吧？
B: Exactly. We'll do a deep dive on the paymaster in a separate session. | 没错。关于 paymaster，我们会另外安排一次深入分享。
A: Looking forward to it. Okay, show us the magic! | 很期待。好，让我们看看效果吧！
~ 现场演示
B: Okay, moving on to the demo. {Fingers crossed}. | 好，接下来是演示环节。祈祷一下。
A: Ha. The demo gods are watching. | 哈，演示之神在看着你呢。
B: So I connect a brand-new wallet. Zero ETH. I click "Pay." Hmm, it's still loading. Bear with me. | 我连接一个全新的钱包，余额是零。点「支付」。嗯，还在加载，稍等一下。
A: {Take your time}. | 不着急。
B: {There we go}! Paid, with no gas. And here's the transaction on Etherscan. | 好了！支付成功，没花 Gas。这是 Etherscan 上的交易记录。
A: Nice! Can you highlight the part that shows the paymaster? | 不错！你能把显示 paymaster 的那部分标出来吗？
B: Sure. See this field? That's our paymaster contract. It paid the gas. | 当然。看这个字段，这就是我们的 paymaster 合约，Gas 是它付的。
A: Love it. That's really clean. | 太棒了，非常清楚。
~ 总结和问答
B: Okay, quick recap. In a nutshell: no ETH needed, and fewer people drop off at checkout. | 好，快速回顾一下。简而言之：不需要 ETH，在结账环节流失的人更少了。
A: So what's the bottom line for the business? | 那对业务来说，结论是什么？
B: Conversion went up eighteen percent in the beta. That's the key takeaway. | 内测期间转化率提升了 18%。这就是最重要的一点。
A: Impressive! Okay, let's open it up for Q&A. First one from the chat: "What stops someone from draining the paymaster?" | 厉害！好，进入问答环节。聊天区第一个问题：「怎么防止有人把 paymaster 的钱耗光？」
B: {Great question}. We set a daily limit per user, and we only sponsor calls to our own contracts. | 好问题。我们给每个用户设了每日上限，而且只为调用我们自己合约的交易付 Gas。
A: Makes sense. Last one: can we share this presentation with the sales team? | 有道理。最后一个：这份分享能发给销售团队吗？
B: Of course. I'll make a shorter version for a non-technical audience. | 当然。我会给非技术的听众做一个精简版。
A: Perfect. Thanks, Lucas. Great job! | 完美。谢谢 Lucas，讲得太好了！
* I'll start with a quick overview, then ... | 我先简单概述一下，然后…… | I'll start with a quick overview, then show you the dashboard. | 我先简单概述一下，然后给大家看仪表盘。
* At a high level, ... | 从宏观上讲，…… | At a high level, it's just a queue and two workers. | 从宏观上讲，它就是一个队列加两个 worker。
* I want to highlight ... | 我想强调…… | I want to highlight one risk before we move on. | 继续之前，我想强调一个风险。
* In a nutshell, ... | 简而言之，…… | In a nutshell, the new API is faster and cheaper. | 简而言之，新 API 更快也更便宜。
* The key takeaway is ... | 最重要的一点是…… | The key takeaway is that we need better monitoring. | 最重要的一点是我们需要更好的监控。
! 五分钟技术分享的串场模板：Can everyone see my slides? Great. I'll start with a quick overview. At a high level, ... Okay, moving on to the live demo. Bear with me, it's loading. I want to highlight this part. Quick recap: in a nutshell, ... The key takeaway is ... The bottom line is ... Okay, let's open it up for Q&A.
#58 关于升职和加薪的一对一 | Kevin 加入团队已经半年。今天和经理 Sarah 的一对一，他准备好好聊聊自己的职业发展，还鼓起勇气提了加薪。
@ Sarah, Kevin
A: Hey Kevin! {How's it going}? Anything on your mind for our one-on-one today? | 嘿 Kevin！最近怎么样？今天一对一想聊点什么？
B: Hi Sarah. Actually, yes. I'd like to talk about my career growth. | 嗨 Sarah。其实有，我想聊聊我的职业发展。
A: {Love that}. {Go for it}. | 太好了，你说。
B: I've been here six months now. What do I need to do to get to the next level? | 我来了半年了。我要怎么做才能升到下一级？
A: Good question. And your performance review is next month, so {perfect timing}. | 好问题。而且你下个月就要绩效评估了，时机正好。
B: Great. So, what do you see as my strengths? | 好。那你觉得我的长处是什么？
A: Your frontend work is excellent. The wallet flow had zero bugs after launch. And you always take initiative. | 你的前端做得非常好，钱包流程上线后零 bug。而且你总是主动做事。
B: Thanks. And my weaknesses? Please be honest. | 谢谢。那我的短板呢？请直说。
A: Honestly? Meetings. You often stay quiet, even when you have the best idea in the room. | 说实话？开会。你经常不说话，哪怕你的想法是全场最好的。
B: Yeah, that's fair. My English is the main reason. | 是，这么说很公平。主要是因为我的英语。
~ 晋升路线
A: It's getting better fast, though. So, do you want to be a manager one day, or stay technical? | 不过你的英语进步很快。那你以后想做管理，还是继续做技术？
B: Technical, for sure. I want to become a senior engineer, and maybe a tech lead later. | 肯定是技术。我想先当高级工程师，以后也许做技术负责人。
A: Makes sense. Here, you can grow as an individual contributor without managing people. | 有道理。在我们这里，你不用带人也能走技术专家路线往上走。
B: So what does a promotion to senior need, exactly? | 那升高级具体需要什么？
A: Mainly scope. Lead one project end to end, and help others grow their skill set. | 主要是职责范围。独立带一个项目从头到尾，并且帮别人提升能力。
B: Like, mentor the new junior dev? | 比如带一带新来的初级开发？
A: Exactly. Dmitri {could really use} some help with Solidity testing. | 对。Dmitri 在 Solidity 测试方面正需要人帮。
B: Happy to. And I'll step up in meetings. At least one comment per call. | 乐意。我开会时也会更主动，每次至少发言一次。
~ 谈加薪
A: Perfect. Anything else on your list? | 很好。你清单上还有别的吗？
B: One more thing. {It's a bit awkward}, but can we talk about a raise? | 还有一件事。有点不好意思，不过我们能聊聊加薪吗？
A: Not awkward at all. That's what these meetings are for. | 一点都不尴尬，一对一本来就是聊这些的。
B: Okay. I'm doing more than my original role now, so I think it's fair to ask. | 好。我现在做的已经超出原来的职责了，所以我觉得提一下是合理的。
A: Agreed. I'll write down clear expectations for senior, and we'll review them in your performance review. | 同意。我会把升高级的标准写清楚，绩效评估时我们一起对照。
B: That sounds fair. Thanks, Sarah. This was really helpful. | 很公平。谢谢 Sarah，这次聊得很有帮助。
A: Anytime. {Keep it up}. | 随时找我。继续加油。
* I'd like to talk about ... | 我想聊聊…… | I'd like to talk about my goals for next quarter. | 我想聊聊我下个季度的目标。
* What do I need to do to ...? | 我需要怎么做才能……？ | What do I need to do to lead a project on my own? | 我需要怎么做才能独立带一个项目？
* I want to grow as ... | 我想往……方向发展 | I want to grow as a backend engineer, especially in system design. | 我想往后端工程师方向发展，尤其是系统设计。
* I'm doing more than ..., so I think it's fair to ... | 我现在做的超出了……，所以我觉得……是合理的 | I'm doing more than my job description, so I think it's fair to ask for a raise. | 我现在做的超出了岗位职责，所以我觉得提加薪是合理的。
* Can we set clear expectations for ...? | 我们能把……的标准说清楚吗？ | Can we set clear expectations for this project? | 我们能把这个项目的预期说清楚吗？
! 一对一谈职业发展的开场白，可以直接背：I'd like to talk about my career growth. I want to stay an individual contributor and grow into a senior engineer, maybe a tech lead later. What are my strengths, and what's my biggest weakness right now? What do you expect from a senior here? I'm happy to step up, take initiative, and mentor new people. And when the time is right, I'd like to discuss a promotion and a raise.
#59 客户问：多久能做完？ | 自由职业开发者 Wei 在和客户 Ethan 视频通话。Ethan 的 NFT 门票应用想加上 Base 链支持，赶三周后的一场大会。
@ Ethan, Wei
A: So, Wei, {quick question}. How long would it take to add Base support to the ticket app? | Wei，问个问题。给门票应用加上 Base 链支持，要多久？
B: Hmm, it's hard to say right now. I need to look at the contracts first. | 嗯，现在很难说。我得先看看合约。
A: Sure, but just a ballpark? Days? Weeks? | 当然，不过能给个大概吗？几天？几周？
B: Okay, a rough estimate: two weeks, give or take. | 好，粗略估计：两周左右。
A: Two weeks? I thought it was just changing a chain ID! | 两周？我以为只是改个链 ID！
B: Ha, {I wish}. We need to deploy the contracts on Base, and update the indexer and the wallet flow. | 哈，我也希望是这样。我们得把合约部署到 Base 上，还要改索引服务和钱包流程。
A: I see. So where does the complexity come from? | 明白了。那复杂度主要在哪？
B: Mainly payments. Your payment provider might not support Base yet. That's one of the big unknowns. | 主要是支付。你们的支付服务商可能还不支持 Base，这是最大的未知因素之一。
~ 最好和最坏的情况
A: Okay. What's the best case? | 好。那最好的情况呢？
B: If they already support it, eight working days. | 如果他们已经支持了，八个工作日。
A: And the worst case? | 那最坏的情况呢？
B: Worst case, we switch to another provider. That adds about a week. | 最坏的情况，我们换一家服务商，大概多出一周。
A: Hmm. The conference is in three weeks. Can you promise it'll be ready? | 嗯，大会是三周后。你能保证到时候做好吗？
B: {To be honest}, I can't guarantee it. There's too much uncertainty right now. | 说实话，我没法保证。现在不确定性太大了。
A: {Fair enough}. | 可以理解。
B: But realistically, two and a half weeks is safe. That includes a few days of buffer. | 不过现实点说，两周半是稳妥的，这里面包括了几天的缓冲时间。
~ 谈妥
A: Why the buffer? Don't developers usually overestimate? | 为什么要留缓冲？开发不是一般都会估多吗？
B: Ha, it's actually the opposite. Most of us underestimate. Testing and reviews always take longer than we think. | 哈，其实正好相反，大多数人都会估少。测试和评审总是比想象的更花时间。
A: Okay, {you've got a point}. What do you need from me? | 好吧，你说得有道理。你需要我做什么？
B: Ask your payment provider about Base by Friday. That answer changes everything. | 周五前问一下支付服务商支不支持 Base。这个答案决定一切。
A: Will do. And how much effort is it on your side? | 好的。那你这边的工作量是多少？
B: About sixty hours. I'll send you a written estimate tonight, with the best and worst case. | 大概六十个小时。我今晚给你发一份书面估算，写上最好和最坏的情况。
A: Perfect. {Let's go with that}. | 完美，就这么定了。
* It's hard to say until ... | 在……之前很难说 | It's hard to say until I see the database schema. | 在看到数据库结构之前，很难说。
* My rough estimate is ..., give or take ... | 我粗略估计是……，上下差…… | My rough estimate is ten days, give or take two. | 我粗略估计十天，上下差两天。
* Best case, ... Worst case, ... | 最好的情况……，最坏的情况…… | Best case, it's a config change. Worst case, we rewrite the module. | 最好的情况只是改个配置，最坏的情况要重写这个模块。
* I can't promise ..., but ... | 我不能保证……，但是…… | I can't promise it'll be perfect, but it'll be ready for the demo. | 我不能保证完美，但演示之前一定能好。
* Realistically, ... | 现实点说，…… | Realistically, we need one more developer to hit that date. | 现实点说，要赶上那个日期，我们还需要多一个开发。
! 客户问「多久能做完」时的标准回答，背下来直接用：It's hard to say until I look at the code, but here's a rough estimate. Ballpark, two weeks, give or take. Best case ten days, worst case three weeks. The biggest unknown is the payment provider. Realistically, I'd plan for two and a half weeks. That includes some buffer, because developers always underestimate. I can't guarantee the date yet, but I'll send you a written estimate tonight.
#60 第一个开源 PR | 中国开发者 Hao 给开源 TypeScript 库 ChainKit 提了第一个 PR。维护者 Zara 约他通个电话：PR 里有一个 AI 编出来的方法。
@ Zara, Hao
A: Hi Hao, thanks for jumping on a call. And thanks for your first PR to ChainKit! | 嗨 Hao，谢谢你抽空通话，也谢谢你给 ChainKit 提的第一个 PR！
B: Thanks for having me. I've used this library for a year, so I really wanted to {give back}. | 谢谢邀请。这个库我用了一年了，所以很想回馈一下。
A: We love new contributors. So, {quick question}. Did you use an AI assistant for some of it? | 我们很欢迎新贡献者。问个问题：PR 里有一部分是用 AI 助手写的吗？
B: Yeah, {I'll be upfront}. I used one for the tests and some of the docs. | 是的，我直说吧。测试和一部分文档是用 AI 写的。
A: That's totally fine. Most of us do. But one function calls "eth_getGasPriceV2." | 完全没问题，我们大多数人都在用。不过有个函数调用了 eth_getGasPriceV2。
B: Oh no. That's not a real RPC method? | 糟了，那不是真实存在的 RPC 方法吗？
A: Nope. The model hallucinated it. It looks real, but it doesn't exist. | 不是。那是模型编出来的，看着像真的，其实不存在。
B: {That's embarrassing}. I trusted the autocomplete too much. | 太丢人了。我太相信自动补全了。
A: {Happens to everyone}. That's why we ask people to verify every method against the spec. | 谁都遇到过。所以我们要求每个方法都对照规范核实一遍。
~ 怎么用好 AI
B: Got it. Do you use AI a lot as a maintainer? | 明白了。你作为维护者，平时 AI 用得多吗？
A: Every day. I use a coding agent to sort issues and automate boring stuff, like changelogs. | 每天都用。我用编程智能体整理 issue，把更新日志这种无聊的事自动化。
B: Does it really help your productivity? | 它真的能提高你的效率吗？
A: For sure. Maybe thirty percent. But I always review the output myself. | 当然，大概提高三成。但输出我都会自己再看一遍。
B: My problem is that the LLM forgets things in big files. | 我的问题是，文件一大，大模型就开始忘事。
A: Yeah, that's the context window. Only give it the files it needs, and write a clear prompt. | 对，那是上下文窗口的限制。只给它需要的文件，再把提示词写清楚。
B: Like, "Use viem, follow our test style, and don't add new dependencies"? | 比如「用 viem，按我们的测试风格写，不要加新依赖」？
A: Exactly. Code generation works way better with rules like that. | 没错。有这种规则，代码生成的效果会好很多。
~ 开源的规矩
B: One more question. Is it okay to generate the docs with AI too? | 还有个问题。文档也用 AI 生成可以吗？
A: Sure, just read them before you push. And one important thing: our license is MIT. | 可以，提交前自己读一遍就行。还有一件重要的事：我们的许可证是 MIT。
B: So I can't copy code from GPL projects into it, right? | 所以我不能把 GPL 项目的代码复制进来，对吧？
A: Right. That's {a big one} in open source. If you're not sure, ask in the PR. | 对。这在开源圈是大事。不确定的话就在 PR 里问。
B: Okay. I'll fix the method and push an update tonight. | 好的。我今晚修好这个方法，再推一次更新。
A: Great. Then I'm happy to merge. And if you want to contribute more, check the "good first issue" label. | 好。到时我就合并。如果你还想多做贡献，可以看看带「good first issue」标签的问题。
B: I will. Thanks, Zara. This was really helpful. | 一定。谢谢 Zara，收获很大。
* I'll be upfront: I used AI for ... | 我直说吧：……是用 AI 写的 | I'll be upfront: I used AI for the first draft of the tests. | 我直说吧：测试的初稿是用 AI 写的。
* The model hallucinated ... | 模型编造了…… | The model hallucinated a config option that doesn't exist. | 模型编了一个根本不存在的配置项。
* Always verify ... against ... | ……一定要对照……核实 | Always verify the contract address against the official docs. | 合约地址一定要对照官方文档核实。
* I want to contribute to ... | 我想为……做贡献 | I want to contribute to the docs first, then maybe some code. | 我想先给文档做贡献，然后也许再贡献一些代码。
* Happy to make any changes. | 有需要改的地方我都乐意改（PR 描述常用结尾） | Thanks for the review! Happy to make any changes. | 谢谢评审！有需要改的地方我都乐意改。
! 第一次给开源项目提 PR，描述可以这样写：Hi maintainers! This is my first contribution to the project. This PR adds gas estimation for Base. I'll be upfront: I used an AI assistant to generate the first draft of the tests, and I verified every method against the spec. All tests pass locally. I've read the license and the contributing guide. Happy to make any changes. Thanks for your time!
#61 入职第一周：区块链到底是什么 | Priya 刚从一家电商公司跳槽到 Web3 创业公司 Nova Labs 做后端，第一周她约了协议工程师 Marco 开个 Zoom，把区块链的基础概念捋一遍。
@ Priya, Marco
A: Hey Marco, thanks for {making time for this}. I have a lot of basic questions. Sorry in advance! | 嗨 Marco，谢谢你抽时间。我有一堆很基础的问题，先说声抱歉哈！
B: Ha, {there's no such thing as a dumb question}. Where do you want to start? | 哈，没有什么问题是蠢问题。你想从哪儿开始？
A: Okay, the big one. What actually is a blockchain? In plain English. | 好，先问最大的。区块链到底是什么？用大白话讲。
B: Think of it as a shared database. Every record goes into a block, and each block points to the one before it. | 你可以把它理解成一个共享的数据库。每条记录都放进一个块里，每个块都指向前一个块。
A: So it's literally a chain of blocks. {Makes sense}. Who stores this database? | 所以它真的就是一串块连起来。明白了。那谁来存这个数据库？
B: Thousands of computers. Each one is a node, and every node keeps a copy of the ledger. | 成千上万台电脑。每一台是一个节点，每个节点都存着一份账本。
A: So there's no main server? | 所以没有主服务器？
B: Right. Nodes talk to each other peer-to-peer. That's why we say it's decentralized. | 对。节点之间点对点通信。这就是为什么我们说它是去中心化的。
A: Okay. So the order database at my old job was centralized. One company, one server, one admin. | 好。那我上家公司的订单数据库就是中心化的。一个公司、一台服务器、一个管理员。
B: Exactly. If that admin changes a row, you just have to trust them. | 没错。管理员改了一行数据，你也只能相信他。
~ 谁说了算：共识机制
A: But if thousands of nodes have copies, how do they agree on the next block? | 可是那么多节点都有副本，它们怎么对下一个块达成一致？
B: Good question. That's consensus. Different chains use different rules for it. | 好问题。这就是共识。不同的链用不同的规则。
A: Is that the mining thing? With all the GPUs? | 是那个挖矿的东西吗？用一堆显卡那种？
B: That's proof of work. Bitcoin still uses it. Miners burn electricity to win the right to add a block. | 那是工作量证明，比特币还在用。矿工烧电来争夺出块的权利。
A: And Ethereum? | 那以太坊呢？
B: Ethereum moved to proof of stake in 2022. Now validators lock up 32 ETH instead of running mining rigs. | 以太坊 2022 年换成了权益证明。现在验证者质押 32 个 ETH，不用再开矿机了。
A: What if a validator cheats? | 如果验证者作弊呢？
B: They get slashed. They lose part of their stake, so they have {skin in the game}. | 会被罚没，丢掉一部分质押。所以他们是有切身利益的。
~ 这些特性对开发意味着什么
A: Got it. So once a block is final, nobody can edit it? | 懂了。所以一个块一旦确定了，就没人能改？
B: Yep, it's immutable. {For better or worse}. A bug in a deployed contract stays there forever. | 对，不可篡改。这是好事也是坏事。部署了的合约里有 bug，就永远留在那儿了。
A: That's a bit scary. What do people mean by permissionless? | 有点吓人。那大家说的 permissionless 是什么意思？
B: Anyone can run a node or send a transaction. Nobody has to approve you. | 任何人都可以跑节点、发交易，不需要谁批准你。
A: And trustless? It sounds kind of negative. | 那 trustless 呢？听起来有点负面。
B: Ha, I know. It means you don't need to trust a person. You trust the code and the math. | 哈，我懂。它的意思是你不需要信任某个人，你信的是代码和数学。
A: Last thing. Should I deploy my practice contracts to mainnet? | 最后一个问题。我的练习合约要部署到主网吗？
B: {Please don't}! Use a testnet like Sepolia. The ETH there is free, so mistakes cost nothing. | 千万别！用 Sepolia 这种测试网。那里的 ETH 是免费的，犯错也不花钱。
A: Good to know. This helped a lot. {I owe you a coffee}. | 了解了。帮了大忙，我欠你一杯咖啡。
B: Anytime. Ping me in Slack if anything else comes up. | 随时。有别的问题就在 Slack 上找我。
* Think of it as ... | 你可以把它理解成…… | Think of it as a Google Sheet that everyone can read but nobody can secretly edit. | 你可以把它理解成一个人人能看、但谁都没法偷偷改的 Google 表格。
* That's why we say ... | 这就是为什么我们说…… | No single company runs it. That's why we say it's decentralized. | 没有哪家公司在运营它，这就是为什么我们说它是去中心化的。
* What do people mean by ...? | 大家说的……到底是什么意思？ | What do people mean by "finality"? | 大家说的 finality 到底是什么意思？
* So ..., right? / So there's no ...? | 所以……，对吧？（复述确认自己听懂了） | So the validator gets paid for checking blocks, right? | 所以验证者检查区块是有报酬的，对吧？
! 背下这段 30 秒解释，客户或面试官问 What is a blockchain? 时直接用：A blockchain is a shared ledger. Every few seconds, new transactions go into a block. Thousands of nodes keep a copy and talk peer-to-peer, so it's decentralized, not centralized. They agree on each block through consensus: Bitcoin uses proof of work and mining, Ethereum uses proof of stake and validators. Once data is in, it's immutable. It's permissionless and trustless. And always test on testnet before mainnet!
#62 用户丢了助记词怎么办 | ChainPay 的客服负责人 Aisha 收到用户投诉：换了手机之后钱包打不开了。她在 Slack huddle 上找开发 Daniel 弄清楚情况，顺便讨论新手引导怎么改。
@ Aisha, Daniel
A: Hey Daniel, {got a minute}? A user says they lost access to their funds. | 嗨 Daniel，有空吗？有个用户说他的钱动不了了。
B: Oh no. What happened? | 哎呀。怎么回事？
A: They got a new phone and reinstalled our wallet app. Now it's asking for a seed phrase. | 他换了新手机，重装了我们的钱包 App。现在它要他输入助记词。
B: Did they back up the seed phrase when they set it up? | 他当初设置的时候有没有备份助记词？
A: They say no. Can we just reset it for them, like a password? | 他说没有。我们能不能像重置密码那样帮他重置一下？
B: {Unfortunately, no}. We never see their private key. It only lives on their device. | 很遗憾，不行。我们根本看不到他的私钥，它只存在他的设备上。
A: Wait, so we can't recover the account at all? | 等等，所以我们完全没办法恢复这个账户？
B: Without the seed phrase, nobody can recover it. Not us, not anyone. | 没有助记词，谁都恢复不了。我们不行，任何人都不行。
A: {That's rough}. They still have their wallet address, though. | 这也太惨了。不过他还记得自己的钱包地址。
B: The address is public. It comes from the public key. Anyone can send money to it. | 地址是公开的，它是从公钥推出来的。谁都可以往里面转钱。
A: But only the private key can move it out. | 但只有私钥才能把钱转出来。
B: Exactly. {I wish I had better news}. | 没错。真希望我能告诉你个好消息。
~ 签名到底安不安全
A: Okay. Another user asked about the Connect Wallet button. Is that safe? | 好吧。还有个用户问「连接钱包」按钮安不安全。
B: Yeah. Connecting just shares the address. Nothing moves. | 安全。连接只是把地址告诉我们，什么都不会转走。
A: But then MetaMask asks them to sign something. | 但是之后 MetaMask 会让他们签个东西。
B: Right. That proves they own the address. The wallet creates a signature with the private key. | 对。那是在证明地址是他们的。钱包用私钥生成一个签名。
A: So the key never leaves the wallet? | 所以私钥从来不离开钱包？
B: Never. We only get the signature, and we can verify it. {That said}, users should always read before they sign. | 从来不。我们只拿到签名，然后去验证它。话虽如此，用户签名之前一定要看清楚内容。
~ 改进新手引导
A: Got it. Should we tell people to buy a hardware wallet? | 明白了。我们要不要建议用户买个硬件钱包？
B: For big amounts, yes. A hardware wallet is a cold wallet. The keys stay offline. | 金额大的话，要。硬件钱包是冷钱包，私钥一直离线。
A: And our app is a hot wallet? | 那我们的 App 就是热钱包？
B: Yep. Great for daily payments, but it's online, so it's riskier. | 对。日常付款很方便，但它联网，所以风险更高。
A: Some users want us to just hold the keys for them. | 有些用户希望我们直接帮他们保管私钥。
B: That's custody. It's a big legal responsibility. Our product is self-custody {by design}. | 那叫托管，法律责任很大。我们的产品从设计上就是自我托管。
A: Then onboarding has to make the backup step impossible to skip. | 那新手引导就得让备份这一步没法跳过。
B: Agreed. Let's add a quick check. Users re-enter three words from their phrase. | 同意。我们加个小测验，让用户重新输入助记词里的三个词。
A: Love it. I'll {write up a ticket} and loop in design. | 好主意。我来写个工单，把设计也拉进来。
* Unfortunately, we can't ... | 很遗憾，我们没法…… | Unfortunately, we can't reverse a transaction once it's confirmed. | 很遗憾，交易一旦确认我们就没法撤回。
* Without ..., nobody can ... | 没有……，谁都没法…… | Without the private key, nobody can move these funds. | 没有私钥，谁都动不了这笔钱。
* That's a big ... responsibility. | 这是很大的……责任 | Holding user funds is a big legal responsibility. | 替用户保管资金是很大的法律责任。
* Let's make ... impossible to skip. | 我们让……没法跳过 | Let's make the security warning impossible to skip. | 我们让安全提示没法跳过。
! 写钱包引导文案时直接用：Your wallet holds your keys, not your coins. Back up your seed phrase on paper. If you lose it, you lose access forever, and nobody can recover it. Never share your private key. Your wallet address and public key are safe to share. Before you sign anything, read it. For big amounts, use a hardware wallet (a cold wallet), not a hot wallet. This is self-custody: no custody, no middleman.
#63 付款一直卡在 Pending | 产品经理 Tom 在 Slack huddle 上找开发 Yuki：一个客户说半小时前付了款，后台还显示 pending。Tom 想搞清楚怎么回事，以后好跟客户解释。
@ Tom, Yuki
A: Hey Yuki, {quick one}. A customer paid 30 minutes ago, but it still shows pending. | 嗨 Yuki，问个事。有个客户半小时前付了款，但还显示 pending。
B: Okay. Can you send me the tx hash? | 好。你能把交易哈希发我吗？
A: The what? | 什么？
B: The transaction hash. The long string that starts with 0x. It's in their wallet history. | 交易哈希。0x 开头的那串长字符，在他钱包的历史记录里。
A: Here you go. | 给你。
B: Thanks. Checking it on the block explorer now. Hmm, it's not in a block yet. | 谢谢。我在区块浏览器上查……嗯，它还没进块。
A: So the money's gone? | 所以钱没了？
B: No, no. {Don't panic}. It was broadcast, but it's still sitting in the mempool. | 没有没有，别慌。交易已经广播了，只是还在交易池里排队。
A: Mempool? | 交易池？
B: It's like a waiting room. Transactions wait there until they get picked. | 就像个候车室。交易在那儿等着被选中打包。
~ 为什么会卡住
A: Why is it taking so long? | 怎么这么久？
B: Their gas fee is too low. There's a huge NFT mint right now, so there's a lot of network congestion. | 他给的 gas 费太低了。现在有个很火的 NFT 在发售，网络特别拥堵。
A: So gas is basically a fee for using the network? | 所以 gas 基本上就是用网络的手续费？
B: {Pretty much}. You pay for each unit of gas, and the price is in gwei. | 差不多。你为每一单位的 gas 付钱，价格用 gwei 计算。
A: And right now the price {went through the roof}. | 然后现在价格涨疯了。
B: Yep. Transactions that pay more go first. | 对。给钱多的交易先打包。
A: Can the customer fix it? | 客户能自己解决吗？
B: Yes. They can hit Speed Up in their wallet. It resends the same transaction with the same nonce and a higher fee. | 能。他在钱包里点「加速」就行。它会用同一个 nonce、更高的手续费重新发这笔交易。
A: Why the same nonce? | 为什么要同一个 nonce？
B: The nonce is a counter for each sender. Only one transaction per nonce can go through, so the new one replaces the old one. | Nonce 是每个发送方的计数器。一个 nonce 只能成功一笔交易，所以新的会替换掉旧的。
A: Got it. And what if they set the gas limit too low? | 懂了。那要是 gas 上限设太低呢？
B: Then it fails, and they still pay for the gas used. {That one hurts}. | 那交易会失败，而且已经用掉的 gas 照样要付。那才叫肉疼。
~ 到账以后
A: Okay, I told them to speed up the transaction. | 好，我让他给交易加速了。
B: Nice, it's in a block now. One confirmation. | 不错，已经进块了。一个确认。
A: Can we mark the order as paid? | 我们可以把订单标成已付款了吗？
B: Let's wait for finality. That's about 13 minutes on Ethereum. After that, it can't be reversed. | 等到最终性吧。在以太坊上大概 13 分钟。过了那之后就不可能被回滚了。
A: {Fair enough}. And the recipient is definitely us? | 有道理。接收方确定是我们吧？
B: Yep, it's our treasury address. It's all on-chain, so anyone can check. | 对，是我们的金库地址。全都在链上，谁都能查。
A: Should we put the order details on-chain too? | 订单详情也要上链吗？
B: No, that would cost a fortune. We keep them off-chain in our database and just save the tx hash. | 不用，那得花一大笔钱。我们把它们放在链下的数据库里，只存交易哈希。
A: {Makes sense}. Thanks, Yuki. {You saved my afternoon}. | 有道理。谢了 Yuki，你救了我一下午。
* Can you send me the ...? I'll look into it. | 能把……发我吗？我来查一下 | Can you send me the contract address? I'll look into it. | 能把合约地址发我吗？我来查一下。
* It's still ... , but ... | 它还在……，不过…… | It's still pending, but the funds are safe. | 还在 pending，不过资金是安全的。
* Why is it taking so long? | 怎么这么久？ | Why is the deployment taking so long? | 部署怎么这么久？
* Let's wait for ... before we ... | 我们等……之后再…… | Let's wait for three confirmations before we ship the order. | 我们等三个确认之后再发货。
* That would cost a fortune. | 那得花一大笔钱 | Storing images on-chain would cost a fortune. | 把图片存在链上得花一大笔钱。
! 给客户解释「为什么还 pending」的标准答复：Your transaction was broadcast, but it's still in the mempool because of network congestion. The gas fee was too low, so please speed up the transaction in your wallet. It uses the same nonce, so you won't pay twice. After a few confirmations and finality, we'll mark it as paid. You can check the tx hash, sender and recipient on the block explorer. Everything on-chain is public; your personal data stays off-chain.
#64 第一个 Solidity PR 的代码评审 | Kevin 写了他的第一个正式合约（一个会员订阅合约），资深合约工程师 Lena 在 Zoom 上共享屏幕，和他一起过这个 PR。
@ Lena, Kevin
A: Okay, I {pulled up} your PR. Nice work for a first smart contract! | 好，我把你的 PR 打开了。作为第一个智能合约，写得不错！
B: Thanks! {Go easy on me}. It's my first time writing Solidity for real. | 谢谢！手下留情啊。这是我第一次正经写 Solidity。
A: Ha, no worries. Let's start at the top. The constructor sets the owner. Good. | 哈，放心。我们从上往下看。构造函数里设置了 owner，很好。
B: Yeah, it only runs once, when we deploy. | 对，它只在部署的时候运行一次。
A: Right. Now, your state variables. Why is the price a constant? | 对。然后是状态变量。价格为什么是常量？
B: Oh, the client might want to change it later. I'll make it a normal state variable. | 哦，客户以后可能想改价格。我把它改成普通的状态变量。
A: Yep. And you used a mapping for members. That's the right call. | 嗯。会员用了 mapping，这个选对了。
B: Address to expiry time. Lookups are cheap that way. | 地址对应到期时间，这样查起来很便宜。
A: Do you really need the struct, though? It only has one field. | 不过你真的需要这个结构体吗？它只有一个字段。
B: Hmm, {good point}. I'll remove it and keep things simple. | 嗯，有道理。我把它删掉，保持简单。
~ 函数和权限
A: Next, subscribe(). It takes ETH, so it has to be payable. | 接下来是 subscribe()。它要收 ETH，所以必须是 payable。
B: It is. And I added a require statement to check the amount. | 已经是了。我还加了一条 require 语句检查金额。
A: Nice. Maybe use a custom error instead. It's cheaper and clearer. | 不错。也可以改用自定义错误，更便宜也更清楚。
B: {Will do}. What about withdraw()? | 好的。那 withdraw() 呢？
A: Right now, anyone can call it. You need an onlyOwner modifier on it. | 现在谁都能调用它。你得给它加个 onlyOwner 修饰器。
B: Oh no. {Good catch}. That's a big one. | 天哪。好眼力，这个问题可大了。
A: It happens. Also, emit an event when someone subscribes. The frontend needs it. | 常有的事。另外，有人订阅的时候要发出一个事件，前端需要它。
B: So the UI can listen for a Subscribed event? | 这样界面就能监听 Subscribed 事件？
A: Exactly. And isMember() should be a view function. It only reads data, so it's free to call from the UI. | 没错。还有 isMember() 应该是只读函数。它只读数据，所以从界面调用是免费的。
~ 编译和前端对接
B: Got it. After the fixes, I compile and send the ABI to the frontend team? | 明白。改完之后，我编译一下，把 ABI 发给前端团队？
A: Yep. The compiler gives you the bytecode and the ABI. The EVM runs the bytecode. | 对。编译器会产出字节码和 ABI，EVM 运行的是字节码。
B: And the frontend uses the ABI to interact with the contract. | 前端用 ABI 来和合约交互。
A: {You got it}. Push the fixes, and I'll {take another look} this afternoon. | 完全正确。把修改推上来，我下午再看一遍。
B: Thanks, Lena. This was super helpful. | 谢谢 Lena，这对我帮助特别大。
* That's the right call. | 这个决定是对的 | Using a mapping here is the right call. | 这里用 mapping 是对的。
* Do we really need ...? | 我们真的需要……吗？ | Do we really need to store the name on-chain? | 我们真的需要把名字存在链上吗？
* Right now, anyone can ... | 现在谁都可以……（指出问题） | Right now, anyone can change the price. | 现在谁都可以改价格。
* After the fixes, I'll ... | 改完之后我会…… | After the fixes, I'll ping you for another review. | 改完之后我再找你看一遍。
! Code review 速记口诀：constructor runs once; state variables cost gas; a mapping can't loop; a struct groups fields; a modifier guards the door; emit an event for the UI; payable takes ETH; a view function is free; a require statement says no. Compile Solidity into bytecode, the EVM runs it, and the ABI lets you interact with the smart contract.
#65 上测试网之前的部署检查 | Tidal 团队周五要把质押合约部署到测试网。合约负责人 Omar 和刚入职的 Hannah 在 Zoom 上结对，逐项过部署前的检查清单。
@ Omar, Hannah
A: Okay, {let's go through the checklist}. Tests first. Where are we? | 好，我们把检查清单过一遍。先说测试，进展如何？
B: All unit tests pass on my local network. I'm using Anvil. | 单元测试在我的本地链上全部通过了，我用的是 Anvil。
A: Nice. Did you run the fuzzing tests too? | 不错。模糊测试也跑了吗？
B: Yes, ten thousand runs. Foundry throws random inputs at every function. | 跑了，一万轮。Foundry 会往每个函数里塞随机输入。
A: And the invariants? | 不变量呢？
B: Total staked always equals the sum of user balances. It held every time. | 质押总量永远等于用户余额之和，每一轮都成立。
A: {Love to see it}. What about the mainnet fork test? | 太棒了。主网分叉测试呢？
B: That's next. I want to test against the real USDC contract. | 下一步就做。我想用真实的 USDC 合约来测。
~ 连接网络和测试币
A: Which RPC are you using for Sepolia? | 你 Sepolia 用的是哪个 RPC？
B: A free public one. It keeps timing out, though. | 一个免费的公共节点。不过老是超时。
A: Yeah, {don't rely on} public endpoints. Use our Alchemy key. Same for the provider in the frontend. | 嗯，别指望公共节点。用我们的 Alchemy key，前端的 provider 也一样。
B: Got it. Oh, and my deploy script failed last night. Something about the chain ID. | 好的。对了，我的部署脚本昨晚失败了，好像跟链 ID 有关。
A: Ha, classic. Sepolia is 11155111. You probably had 1, which is mainnet. | 哈，经典错误。Sepolia 是 11155111。你大概填了 1，那是主网。
B: Oops. {Good thing it failed}. | 哎呀。还好它失败了。
A: Do you have enough test ETH? | 你测试用的 ETH 够吗？
B: Not really. The faucet only gives me 0.05 ether a day. | 不太够。水龙头一天只给 0.05 个以太币。
A: I'll send you some. And remember, the script takes amounts in wei, not ether. | 我转一些给你。还有记住，脚本里的金额单位是 wei，不是 ether。
B: Right. Ten to the eighteen. I {learned that the hard way}. | 对，10 的 18 次方。我是吃过亏才记住的。
~ 升级和验证
A: Last thing. The contract is upgradeable, right? | 最后一项。合约是可升级的，对吧？
B: Yes. Users talk to the proxy contract, and it forwards calls to the implementation contract. | 对。用户和代理合约交互，代理再把调用转给实现合约。
A: Did you check the storage layout? | 存储布局检查了吗？
B: Yep, every storage slot. New variables only go at the end. | 检查了，每个存储槽都看了。新变量只加在最后面。
A: Perfect. And make sure it shows up as a verified contract on Etherscan. | 完美。还要确保它在 Etherscan 上是已验证源码的合约。
B: Will do. What about gas optimization? Should I do it now? | 好的。那 gas 优化呢？现在就做吗？
A: Not yet. {Make it work first}, then make it cheap. | 先不急。先让它跑起来，再让它省钱。
B: {Sounds like a plan}. I'll deploy Friday morning and post the addresses in the channel. | 就这么办。我周五上午部署，然后把地址发到频道里。
* Where are we on ...? | ……进展到哪了？ | Where are we on the mainnet fork tests? | 主网分叉测试进展到哪了？
* Don't rely on ... | 别依赖 / 别指望…… | Don't rely on the public RPC for production. | 生产环境别依赖公共 RPC。
* Make sure it ... | 确保它…… | Make sure it's verified before we announce the address. | 公布地址之前确保合约已经验证。
* I learned that the hard way. | 我是吃过亏才学会的 | Always check the chain ID. I learned that the hard way. | 一定要检查链 ID，我是吃过亏才学会的。
! 部署前检查清单（可以直接贴到 PR 里）：Tests pass on a local network. Fuzzing and invariant tests are green. Integration tests run on a mainnet fork. RPC, provider and chain ID are correct. Amounts are in wei, not ether. Test ETH from the faucet. The deploy script is repeatable. Upgradeable setup: proxy contract plus implementation contract, no storage slot changes. Every address is a verified contract. Gas optimization comes last.
#66 客户想发一个游戏代币 | 自由开发者 Mei 和游戏项目 Orbit 的创始人 Lucas 开第一次需求会。Lucas 想为游戏发一个代币，但对代币设计懂得不多，Mei 帮他把需求理清楚。
@ Lucas, Mei
A: So, {long story short}, we want our own token for the game. | 长话短说，我们想为游戏发一个自己的代币。
B: Cool. A standard ERC-20? | 好啊。标准的 ERC-20 吗？
A: I think so. Players earn it and spend it. Every coin is the same. | 我觉得是。玩家赚它、花它，每个币都一样。
B: Then ERC-20 is right. It's fungible, so one token is always worth the same as another. | 那 ERC-20 就对了。它是同质化的，所以每一枚代币价值都一样。
A: Great. How many should we make? | 好。我们应该发多少？
B: That's {your call}. What total supply do you have in mind? | 这个你来定。你心里想的总量是多少？
A: One billion. Can we mint more later? | 十亿。以后还能再增发吗？
B: We can, but holders usually hate that. It dilutes them. | 可以，但持有人通常很反感，这会稀释他们的份额。
A: Hmm. What about burning? | 嗯。那销毁呢？
B: Sure. We can burn tokens when players buy items. They're gone forever. | 可以。玩家买道具的时候我们就销毁代币，永久消失。
~ 代币经济和分配
A: Okay. Our advisor keeps saying "tokenomics". {Honestly, I'm a bit lost}. | 好。我们的顾问一直在说 tokenomics。说实话我有点懵。
B: It's just the plan for your token. Who gets it, when they get it, and why they'd want it. | 其实就是代币的整体计划：谁拿到、什么时候拿到、为什么会想要它。
A: Twenty percent goes to the team. | 百分之二十给团队。
B: Then I'd add vesting. Say, a one-year cliff, then monthly unlocks for three years. | 那我建议加上解锁期。比如锁一年，之后三年按月解锁。
A: Why? | 为什么？
B: Investors look at circulating supply, not just the total. If the team can dump on day one, {that's a red flag}. | 投资人看的是流通量，不只是总量。如果团队第一天就能砸盘，那就是危险信号。
A: Fair. We also want an airdrop for our early players. | 有道理。我们还想给早期玩家空投。
B: Nice. We'll need some bot filtering, though. Airdrops attract a lot of farmers. | 不错。不过得过滤一下机器人，空投会招来很多撸毛的人。
~ 支付和技术细节
A: One more thing. Can players pay with USDC? | 还有一件事。玩家能用 USDC 付款吗？
B: Yes. USDC is a stablecoin, but {watch out}. It uses 6 decimals, not 18 like most tokens. | 可以。USDC 是稳定币，不过要注意，它是 6 位小数，不像大多数代币是 18 位。
A: Good to know. Anything else on the payment side? | 了解。支付这块还有别的吗？
B: Players will see an approval pop-up first. It sets an allowance, so our contract can pull the USDC. | 玩家会先看到一个授权弹窗。它设置一个授权额度，这样我们的合约才能扣 USDC。
A: Why not just a normal transfer? | 为什么不直接普通转账？
B: A contract can't take tokens from your balance by itself. You have to approve it first. | 合约没法自己从你的余额里拿代币，你得先授权给它。
A: Got it. Can you send me a quote by Friday? | 明白了。你周五之前能给我个报价吗？
B: {Sure thing}. I'll include a one-page tokenomics draft too. | 没问题。我顺便附一页代币经济的草案。
* That's your call. | 这个你来决定 | Six decimals or eighteen? That's your call. | 6 位小数还是 18 位？你来定。
* What ... do you have in mind? | 你心里想的……是什么？ | What timeline do you have in mind? | 你心里想的时间线是怎样的？
* If ..., that's a red flag. | 如果……，那就是危险信号 | If the team can mint unlimited tokens, that's a red flag. | 如果团队可以无限增发，那就是危险信号。
* I'd add ... | 我建议加上…… | I'd add a pause function, just in case. | 我建议加个暂停功能，以防万一。
! 给客户讲代币设计的提纲：An ERC-20 token is fungible. Decide the total supply, who can mint, and when you burn. Plan the tokenomics: team tokens need vesting, so the circulating supply grows slowly and holders feel safe. An airdrop rewards early users. For payments, use a stablecoin, check the decimals, and remember: approval sets an allowance before any transfer from the user's balance.
#67 帮插画师规划 NFT 发售 | 插画师 Sofia 想发一个 NFT 系列。她和开发 Raj 在 Google Meet 上聊技术方案，Raj 一边解释，一边帮她管理预期。
@ Sofia, Raj
A: Hi Raj! So, I'm planning my first NFT collection. 500 pieces. | 嗨 Raj！我在计划我的第一个 NFT 系列，500 件作品。
B: Awesome. {Congrats on taking the leap}. Is every piece one of a kind? | 太棒了，恭喜你迈出这一步。每件作品都是独一无二的吗？
A: Yes. They're all different. | 是的，每件都不一样。
B: Then ERC-721 is the standard. Each token is non-fungible, with its own ID. | 那就用 ERC-721 标准。每个代币都是非同质化的，有自己的 ID。
A: And where do the images live? On the blockchain? | 那图片放在哪儿？区块链上吗？
B: Usually not. That's way too expensive. The token points to metadata, a small JSON file with the name, traits and image link. | 一般不放，太贵了。代币指向元数据，就是一个小的 JSON 文件，里面有名称、属性和图片链接。
A: And the images? | 那图片呢？
B: We pin them on IPFS. That way, nobody can quietly swap them later. Not even us. | 我们把它们固定在 IPFS 上。这样以后谁也没法偷偷换掉，连我们也不行。
A: Oh, I like that. Collectors {care a lot about that stuff}. | 哦，我喜欢这个。收藏者很在意这些。
B: They do. It also proves provenance. Anyone can see you're the original creator. | 确实。它还能证明来源，任何人都能看到你是原创作者。
~ 发售流程
A: My community wants early access. | 我的社区想要提前购买的机会。
B: Easy. We do an allowlist. Those wallets can mint a day early. | 简单，做个白名单。这些钱包可以提前一天铸造。
A: Can we hide the art until the mint is over? | 能不能在铸造结束之前先把作品藏起来？
B: Sure, that's a reveal. Everyone sees a placeholder first. Then we switch the metadata to the real art. | 可以，这叫开图。大家先看到占位图，然后我们再把元数据切换成真实作品。
A: Fun! And it stops people from picking pieces by rarity, right? | 有意思！这样也能防止大家按稀有度挑作品，对吧？
B: Exactly. Otherwise bots grab the rare ones first. | 没错。不然机器人会先把稀有的抢走。
~ 上市以后
A: After the mint, where do people trade them? | 铸造之后，大家在哪儿交易？
B: On any marketplace, like OpenSea or Magic Eden. | 任何交易市场都行，比如 OpenSea 或 Magic Eden。
A: And I get a royalty on every resale? | 每次转售我都能拿到版税吗？
B: {Honestly, it depends}. We can set 5% in the contract, but many marketplaces treat it as optional now. | 说实话，看情况。我们可以在合约里设 5%，但现在很多市场把版税当成可选的。
A: Hmm, {that's a bummer}. | 嗯，那挺扫兴的。
B: Yeah. That's why a lot of artists add utility instead. Like holder-only prints or studio visits. | 是啊。所以很多艺术家会改为加一些实际用途，比如持有人专属的实体版画或者工作室参观。
A: I love that. And what about the floor price? People keep asking me. | 我喜欢这个。那地板价呢？大家一直在问我。
B: That's the cheapest listing in the collection. {I'd avoid promising anything about it}. | 那是这个系列里最便宜的挂单价。我建议不要对它做任何承诺。
A: Got it. It's art first. A digital asset with a story. | 明白。艺术优先，是一个有故事的数字资产。
B: {That's the right mindset}. I'll send you a timeline tomorrow. | 这个心态就对了。我明天把时间表发给你。
* Congrats on ... | 恭喜你…… | Congrats on your first mainnet launch! | 恭喜你第一次上主网！
* That way, nobody can ... | 这样一来，谁都没法…… | We use a multisig. That way, nobody can move the funds alone. | 我们用多签钱包，这样谁都没法一个人动这笔钱。
* Honestly, it depends. | 说实话，要看情况 | Will gas be cheap on launch day? Honestly, it depends. | 发售那天 gas 会便宜吗？说实话，要看情况。
* I'd avoid + -ing ... | 我建议不要…… | I'd avoid promising a fixed launch date. | 我建议不要承诺固定的上线日期。
! 给艺术家客户的 NFT 方案一句话版：Your collection is ERC-721, so every NFT is non-fungible. The metadata and images live on IPFS, which protects provenance and proves you're the creator. We open an allowlist first, then a reveal. Holders trade on a marketplace. The floor price and royalty aren't guaranteed, so we add real utility. Rarity is fun, but the digital asset is the art itself.
#68 给设计师讲 DeFi 仪表盘 | 设计师 Ben 要给一个 DeFi 资产仪表盘画界面，但他之前只做过银行 App。开发 Nadia 在 Zoom 上共享 Figma，一屏一屏给他讲每个数字是什么意思。
@ Ben, Nadia
A: Okay, {I'll be honest}. I've designed banking apps, but DeFi is totally new to me. | 好，我实话实说。我做过银行 App 的设计，但 DeFi 对我来说是全新的。
B: No worries. DeFi is basically banking apps, but the bank is a set of smart contracts. | 没关系。DeFi 基本上就是银行 App，只不过银行变成了一组智能合约。
A: And each app is called a protocol? | 每个应用就叫一个协议？
B: Right. Like Uniswap or Aave. Our dashboard shows a user's positions across all of them. | 对，比如 Uniswap 或 Aave。我们的仪表盘把用户在这些协议里的仓位都展示出来。
A: Let's start with the swap screen. | 我们先从兑换页开始。
B: Sure. Uniswap is a DEX, a decentralized exchange. There's no order book. It's an AMM. | 好。Uniswap 是一个 DEX，就是去中心化交易所。它没有订单簿，是一个自动做市商。
A: Meaning? | 意思是？
B: Prices come from a formula. Users trade against a liquidity pool, a big pot of two tokens. | 价格是公式算出来的。用户和一个流动性池交易，池子就是装着两种代币的大锅。
A: Who puts the tokens in the pot? | 谁往锅里放代币？
B: Liquidity providers. They earn a fee on every trade. | 流动性提供者。每笔交易他们都能赚手续费。
A: Then what's this slippage warning? | 那这个滑点警告是什么？
B: Big trades move the price. Slippage is the gap between the price you see and the price you get. | 大单会推动价格。滑点就是你看到的价格和实际成交价之间的差距。
~ 收益和风险
A: Okay. Next card: yield. Users want to see their APY. | 好。下一张卡片：收益。用户想看他们的年化收益率。
B: Yep. Make it big, but add a tooltip. Those numbers change every day. | 对。字体可以大一点，但加个提示，这些数字每天都在变。
A: What about impermanent loss? A user asked about it. | 那无常损失呢？有个用户问过。
B: That's when the two token prices move apart. LPs can end up with less than if they'd just held. | 就是两种代币价格走势分开的时候，做 LP 的人最后可能比单纯拿着币还亏。
A: {Ouch}. Should we show that? | 好惨。我们要展示这个吗？
B: Definitely. Hiding risks is {how people get burned}. | 一定要。隐藏风险就是让用户吃大亏的原因。
A: And staking? Is that risky too? | 那质押呢？也有风险吗？
B: Less so. Users lock ETH to help secure the network and earn rewards. It's simpler. | 风险小一些。用户锁定 ETH 帮助保护网络并获得奖励，比较简单。
~ 借贷页面
A: Last screen: lending. | 最后一屏：借贷。
B: Users deposit collateral, like ETH, and borrow stablecoins against it. | 用户存入 ETH 之类的抵押品，然后以它为抵押借稳定币。
A: What if ETH crashes? | 要是 ETH 暴跌呢？
B: Then they face liquidation. The protocol sells their collateral to repay the loan. | 那他们就会被清算。协议会卖掉他们的抵押品来还贷款。
A: {Yikes}. How does the protocol even know the price? | 天哪。协议怎么知道价格的？
B: From an oracle, usually Chainlink. It brings real prices on-chain. | 通过预言机，一般是 Chainlink。它把真实价格带到链上。
A: Got it. And this TVL number in the header? | 明白了。那头部这个 TVL 数字呢？
B: Total value locked. Bigger isn't always better, but {people love that number}. | 总锁仓价值。不一定越大越好，但大家就是爱看这个数字。
* ... is basically ..., but ... | ……基本上就是……，只不过…… | A DAO is basically a company, but the rules live in smart contracts. | DAO 基本上就是一个公司，只不过规则写在智能合约里。
* ... is the gap between ... and ... | ……就是……和……之间的差距 | Latency is the gap between the click and the response. | 延迟就是点击和响应之间的时间差。
* Hiding ... is how people get burned. | 隐藏……就是让人吃亏的原因 | Hiding fees is how people get burned. | 隐藏费用就是让人吃亏的原因。
* What if ...? | 要是……怎么办？ | What if the oracle goes down? | 要是预言机挂了怎么办？
! 一分钟 DeFi 地图：A DeFi protocol is a set of contracts. On a DEX (an AMM), you swap against a liquidity pool; low liquidity means more slippage, and LPs face impermanent loss. In lending, you post collateral and borrow against it; an oracle gives the price, and if it drops, liquidation. Yield is shown as APY. Staking secures the network. TVL shows the size.
#69 我们该部署到哪条链？ | ChainPay 的用户一直抱怨手续费太高。CTO Elena 和开发 Jonas 开会，讨论要不要把支付合约从以太坊主网迁到二层网络，以及选哪一条。
@ Elena, Jonas
A: So, users are complaining about fees again. A five-dollar payment shouldn't cost two dollars in gas. | 用户又在抱怨手续费了。一笔 5 美元的付款不该花 2 美元的 gas。
B: Agreed. Honestly, I think it's time to move to a layer 2. | 同意。说实话，我觉得是时候迁到二层网络了。
A: {Walk me through it}. Why not just stay on layer 1? | 给我讲讲。为什么不直接留在一层网络上？
B: Mainnet is built for security, not cheap payments. Rollups are the main scaling solution now. | 主网的设计重点是安全，不是便宜的支付。现在 rollup 是主要的扩容方案。
A: How does a rollup actually work? | Rollup 到底是怎么工作的？
B: It runs transactions off mainnet, bundles them up, and posts the data back to Ethereum. | 它在主网之外执行交易，打包起来，再把数据提交回以太坊。
A: So Ethereum is still where settlement happens? | 所以结算还是在以太坊上完成的？
B: Exactly. That's the big difference from a sidechain. A sidechain has its own validators. | 没错。这就是它和侧链最大的区别，侧链有自己的验证者。
A: And what's data availability? It {keeps coming up}. | 那数据可用性是什么？这个词老是出现。
B: The rollup has to publish its data, so anyone can rebuild the state. Otherwise you just trust the operator. | Rollup 必须公开它的数据，这样谁都能重建状态。不然你就只能信任运营方。
~ Optimistic 还是 ZK
A: Okay. Arbitrum or a ZK chain? | 好。选 Arbitrum 还是 ZK 链？
B: Arbitrum is an optimistic rollup. It assumes transactions are valid unless someone submits a fraud proof. | Arbitrum 是乐观 rollup。它默认交易都有效，除非有人提交欺诈证明。
A: {What's the catch}? | 那有什么坑？
B: The withdrawal period. Moving funds back to mainnet through the official bridge takes about seven days. | 提款期。通过官方桥把资金转回主网大约要七天。
A: Seven days? Our merchants {won't love that}. | 七天？我们的商户可不会喜欢。
B: Most people use fast bridges, so it's minutes in practice. ZK rollups use a zero-knowledge proof, so they're faster anyway. | 大部分人用快速桥，实际几分钟就到。ZK rollup 用零知识证明，本来就更快。
A: Then why not just go ZK? | 那为什么不直接选 ZK？
B: Tooling, mostly. Arbitrum is fully EVM-compatible, so our Solidity code just works. Less risk for us. | 主要是工具链。Arbitrum 完全兼容 EVM，我们的 Solidity 代码可以直接用，风险更小。
~ 风险和下一步
A: Who orders the transactions on these chains? | 这些链上的交易是谁来排序的？
B: The sequencer. Right now it's usually run by one company. If it goes down, the chain stalls. | 排序器。现在一般是一家公司在运营。它要是宕机，整条链就停了。
A: Hmm, {not ideal}. And bridges? I keep reading about bridge hacks. | 嗯，不太理想。那跨链桥呢？我老看到桥被黑的新闻。
B: Yeah, cross-chain bridges are a huge target. We'll stick to the official bridge and a couple of well-audited ones. | 是啊，跨链桥是黑客的重点目标。我们只用官方桥和一两个审计过的桥。
A: What about merchants who hold funds on other chains? | 那些在其他链上有资金的商户怎么办？
B: Interoperability is getting better, but it's still messy. Let's launch on one chain and {keep it simple}. | 互操作性在变好，但还是挺乱的。我们先在一条链上线，保持简单。
A: Sounds good. Can you write up a one-pager by Thursday? | 好。你周四之前能写一页纸的方案吗？
B: Sure. I'll compare the two layers on fees, security and withdrawal times. | 可以。我会从手续费、安全性和提款时间三方面对比这两层。
* Walk me through ... | 给我讲讲……（一步步说） | Walk me through the deployment process. | 给我讲讲部署流程。
* What's the catch? | 有什么坑 / 代价？ | Fees are 90% lower? What's the catch? | 手续费低 90%？那代价是什么？
* That's the big difference from ... | 这是它和……最大的区别 | It settles on Ethereum. That's the big difference from a sidechain. | 它在以太坊上结算，这是它和侧链最大的区别。
* Let's ... and keep it simple. | 我们先……，保持简单 | Let's support one wallet first and keep it simple. | 我们先只支持一个钱包，保持简单。
! 面试被问「L1 和 L2 有什么区别」时可以这样答：Ethereum is the layer 1 and the settlement layer. A layer 2 is a scaling solution: a rollup runs transactions off-chain and posts the data back, so data availability matters. An optimistic rollup uses a fraud proof and has a withdrawal period; a ZK rollup uses a zero-knowledge proof. Most L2s have one sequencer today. A sidechain is different: it has its own security. To move funds, you bridge them, and cross-chain interoperability is still hard. Most L2s are EVM-compatible.
#70 审计报告电话会 | 审计公司的 Rachel 刚交了初版审计报告。协议负责人 Hiro 和她开会，逐条过一遍发现的问题，商量修复方案和上线前还要做什么。
@ Hiro, Rachel
A: Hi Rachel. Thanks for the report. {I'll admit}, the first page made me a bit nervous. | 嗨 Rachel，谢谢你的报告。说实话，第一页看得我有点紧张。
B: Ha, that's normal. Overall, the code is solid. We have one critical finding, two highs, and a few lows. | 哈，很正常。总体来说代码质量不错。有一个严重问题、两个高危，还有几个低危。
A: Okay, {let's start with the bad news}. | 好，先说坏消息吧。
B: The critical one is reentrancy in withdraw(). You send ETH before you update the balance. | 严重的那个是 withdraw() 里的重入。你在更新余额之前就转了 ETH。
A: So an attacker could call back in and withdraw again? | 所以攻击者可以回调进来再提一次？
B: Exactly. They could drain the whole vault in one transaction. | 没错。他们能在一笔交易里把整个金库掏空。
A: {Yikes}. How do we fix it? | 天哪。怎么修？
B: Update the balance first, then send. And add a reentrancy guard to be safe. | 先更新余额，再转账。为了保险，再加一个重入锁。
~ 两个高危问题
A: Got it. What are the highs? | 明白。那两个高危呢？
B: First, access control. Anyone can call setFeeRecipient(). There's no owner check. | 第一个是权限控制。谁都能调用 setFeeRecipient()，没有 owner 检查。
A: Ugh, {that's on me}. I removed it while testing and forgot to put it back. | 唉，这怪我。我测试的时候删掉了，忘了加回去。
B: It happens. The second is your price source. You read the price from a single DEX pool. | 常有的事。第二个是你的价格来源，你从单个 DEX 池子读价格。
A: And someone could move that price with a flash loan? | 有人可以用闪电贷操纵那个价格？
B: Right. Borrow millions, push the price, exploit the contract, repay. All in one block. It's a classic attack vector. | 对。借几百万、拉价格、攻击合约、还钱，全在一个区块里完成。这是典型的攻击途径。
A: So we switch to Chainlink? | 那我们换成 Chainlink？
B: Yes, or a time-weighted price. We also flagged front-running on the swap function. | 对，或者用时间加权价格。我们还标出了 swap 函数的抢跑问题。
A: Because of MEV bots? | 是因为 MEV 机器人吗？
B: Yep. They watch the mempool and jump in front of users. Add a deadline and a minimum amount out. | 对。它们盯着交易池，插到用户前面。加一个截止时间和最小输出数量就行。
A: And the integer overflow note? It's about an unchecked block, right? | 那个整数溢出的备注呢？是关于一个 unchecked 代码块的吧？
B: Yeah, that's a low. Solidity 0.8 checks by default, but unchecked skips it. Just add a comment explaining why it's safe. | 对，那是个低危。Solidity 0.8 默认会检查，但 unchecked 会跳过。加个注释说明为什么安全就行。
~ 上线前的最后防线
A: Anything else before mainnet? | 上主网之前还有别的吗？
B: Put the admin keys in a multisig. Three of five signers is pretty standard. | 把管理员密钥放进多签钱包。五个签名人里要三个，这是很常见的配置。
A: We planned to. And a timelock? | 我们本来就打算这么做。时间锁呢？
B: Definitely. Give users 48 hours to see any upgrade coming. Otherwise, people will {worry about} a rug pull. | 一定要。给用户 48 小时看到即将到来的升级。不然大家会担心你们跑路。
A: Fair. Should we also pay for formal verification? | 有道理。我们还要花钱做形式化验证吗？
B: For the vault math, yes. And launch a bug bounty after the fixes. {Audits don't catch everything}. | 金库的数学逻辑值得做。修完之后再上一个漏洞赏金计划。审计没法发现所有问题。
A: Makes sense. Honestly, you're the most helpful auditor we've worked with. | 有道理。说真的，你是我们合作过的最给力的审计师。
B: Ha, thanks! Send me the commit hashes when you're done, and we'll {do a fix review}. | 哈，谢谢！改完把 commit 哈希发我，我们做一次修复复查。
* Let's start with the bad news. | 先说坏消息吧 | Okay, let's start with the bad news. The launch will slip a week. | 好，先说坏消息：上线要推迟一周。
* That's on me. | 这是我的锅 | The broken build? That's on me. I'll fix it now. | 构建挂了？是我的锅，我马上修。
* ... to be safe. | 为了保险起见…… | Let's add a pause function to be safe. | 为了保险起见，我们加个暂停功能吧。
* Otherwise, people will ... | 不然大家会…… | Add a timelock. Otherwise, people will think you can change the rules overnight. | 加个时间锁，不然大家会觉得你们一夜之间就能改规则。
* Send me ... when you're done. | 你弄完把……发我 | Send me the PR link when you're done. | 你弄完把 PR 链接发我。
! 审计电话会上可以直接用的总结发言：Thanks for the audit. We'll address every finding. The critical one is reentrancy, and the highs are access control and a flash loan attack vector. Front-running and MEV are covered with a deadline and a minimum amount out. Integer overflow is low. Before mainnet: a multisig, a 48-hour timelock, formal verification on the vault math, and a bug bounty. We don't want anyone to drain the pool or call it a rug pull. Can the auditor do a fix review next week? Good security means no exploit.
#71 测试版 dApp 走查 | 产品负责人 Tom 在试用支付 dApp 的测试版，和前端开发 Yuki 开视频，一边点一边提问。
@ Tom, Yuki
A: Hey Yuki, I'm {playing around with} the staging build of the dApp. Got a few questions. | 嘿 Yuki，我在试 dApp 的测试版，有几个问题。
B: Sure, {go ahead}. I'll share my screen too. | 好，你问吧。我也共享一下屏幕。
A: So I clicked the connect button, and MetaMask showed a big warning. Is that normal? | 我点了连接按钮，MetaMask 弹出一个大警告。这正常吗？
B: Oh, you're on the wrong network. Staging runs on Base Sepolia. | 哦，你连错网络了。测试环境跑在 Base Sepolia 上。
A: Ha, {my bad}. Can the app just fix it for me? | 哈，我的错。应用能直接帮我切吗？
B: Yep. See the banner? Click "Switch network" and the wallet does the rest. | 可以。看到那个横幅了吗？点「切换网络」，剩下的钱包会搞定。
A: Nice. Now it's asking me to sign a message. Will that cost me gas? | 不错。现在它让我签名一条消息。这要花 Gas 吗？
B: Nope, it's free. That's Sign-In with Ethereum. It just proves you own the address. | 不用，免费的。这是以太坊登录，只是证明这个地址是你的。
A: Got it. And it shows "tom.eth" instead of my address. Cool. | 明白了。而且它显示「tom.eth」而不是我的地址，酷。
B: Right. We look up your ENS name. If there isn't one, we show a short address. | 对，我们会查你的 ENS 名。没有的话就显示缩短的地址。
~ 发交易，盯状态
A: Okay, let me try a payment. Oops, I hit reject by accident. Now there's a big red error. | 好，我试一笔付款。哎呀，我不小心点了拒绝，现在有个大红色报错。
B: Ah, {that's on me}. If the user rejected the request, we should just reset the button. | 啊，这是我的问题。如果用户拒绝了请求，我们应该直接把按钮恢复。
A: Trying again. Confirmed in the wallet... and the list updated right away. | 再试一次。钱包里确认了……列表马上就更新了。
B: That's optimistic UI. We add the payment as "pending" before it's confirmed. | 那是乐观更新。交易确认之前，我们先把这笔付款显示成「待处理」。
A: And what if it fails? | 那要是失败了呢？
B: We watch the transaction status. If it fails, we remove it and show a retry button. | 我们会盯着交易状态。失败的话就把它移掉，显示一个重试按钮。
A: {Makes sense}. Why do the pool stats load before I even connect? | 有道理。为什么我还没连钱包，池子数据就加载出来了？
B: Those are read calls. No wallet needed. Only write calls need a signature. | 那些是读调用，不需要钱包。只有写调用才需要签名。
~ 历史数据和免 Gas
A: Last thing. The payment history page {takes forever} to load. | 最后一件事。付款历史页面加载要好久。
B: Yeah, I know. Right now an event listener fills it in the browser. That doesn't scale. | 对，我知道。现在是浏览器里的事件监听器在填数据，这样撑不住。
A: So what's the fix? | 那怎么解决？
B: An indexer. I'd deploy a subgraph, so we can load the whole history with one query. | 用索引器。我打算部署一个子图，这样一次查询就能拿到全部历史。
A: Sounds good. Oh, and clients keep asking. Can we make it gasless for their customers? | 听起来不错。哦对了，客户一直在问：能不能让他们的顾客不用付 Gas？
B: We can, with account abstraction. A paymaster pays the gas, and we cover the cost. | 可以，用账户抽象。由 paymaster 付 Gas，费用我们来出。
A: How long would that take? | 那要多久？
B: {Ballpark}, two weeks. Let me write it up and {get back to you} tomorrow. | 粗略估计两周。我写个方案，明天回复你。
A: Perfect. Great work, Yuki. This already feels way smoother. | 完美。干得好 Yuki，现在已经顺多了。
* That's ... It just ... | 那是……，它只是…… | That's a read call. It just fetches the price from the contract. | 那是一个读调用，它只是从合约里取价格。
* If the user ..., we should just ... | 如果用户……，我们直接……就好 | If the user closes the modal, we should just keep their form data. | 如果用户关掉弹窗，我们直接保留他们填的表单数据就好。
* Right now ... That doesn't scale. | 现在是……，这样撑不住 | Right now we load every NFT one by one. That doesn't scale. | 现在我们是一个个加载 NFT，这样撑不住。
* Ballpark, ... | 粗略估计…… | Ballpark, it'll take three days, including tests. | 粗略估计三天，包括测试。
* Let me write it up and get back to you ... | 我写个方案，……回复你 | Let me write it up and get back to you by Friday. | 我写个方案，周五前回复你。
! 一个 dApp 的完整用户流程，开会时照着说：Click the connect button. On the wrong network? Switch network. Then sign a message (Sign-In with Ethereum, free). Read calls load data without a wallet. A write call needs a confirmation. Optimistic UI shows "pending", we watch the transaction status, and if the user rejected it, we just reset the button.
#72 想申请 DAO 的资助 | Kevin 想给一个 DAO 做治理看板，申请资助前先在 Discord 语音里请教核心贡献者 Aisha。
@ Aisha, Kevin
A: Hey Kevin, {thanks for hopping on}. I saw your post in the grants channel. | 嘿 Kevin，谢谢你来语音。我看到你在资助频道发的帖子了。
B: Thanks for {making time}. I'm new to how a DAO works, so {bear with me}. | 谢谢你抽时间。我对 DAO 怎么运作还很陌生，请多包涵。
A: No problem. In short, token holders run the governance. Any big change needs a vote. | 没问题。简单说，治理由持币人来做。任何大的改动都需要投票。
B: Is it one person, one vote? | 是一人一票吗？
A: No, one token, one vote. So your voting power depends on how many tokens you hold. | 不是，一币一票。所以你的投票权重取决于你持有多少代币。
B: Doesn't that give whales too much power? | 那巨鲸的权力不会太大吗？
A: {That's a fair point}. That's why we push people to delegate to active members. | 说得有道理。所以我们鼓励大家把票委托给活跃的成员。
B: And how do you know enough people voted? | 那怎么知道投票的人够不够？
A: We need quorum. That's four percent of the supply. We use Snapshot, so voting is free. | 要达到法定票数，也就是总量的 4%。我们用 Snapshot，所以投票是免费的。
~ 聊聊资助
B: Got it. So, my idea is a dashboard that shows every proposal and how each delegate voted. | 明白。我的想法是做一个看板，展示每个提案，以及每个代表是怎么投的。
A: {Love it}. People always complain that the forum is too hard to follow. | 很喜欢。大家老是抱怨论坛太难跟进了。
B: How does the grant work? Do you pay it all at once? | 资助是怎么运作的？是一次性付清吗？
A: No, the treasury pays in milestones. Usually thirty percent upfront. | 不是，金库按里程碑付款。一般先付 30%。
B: That's fair. It keeps the incentives clear on both sides. | 很合理。这样双方的激励都很清楚。
A: Exactly. We care a lot about alignment. We'd love you to stick around after the grant. | 没错。我们很看重利益一致。我们也希望资助结束后你能继续留下来。
B: For sure. So who makes the final call? The core team? | 当然。那最后谁拍板？核心团队吗？
A: Not anymore. That's the whole point of decentralization. Token holders elect a grants committee. | 现在不是了。这就是去中心化的意义。持币人会选出一个资助委员会。
~ 融入社区
B: Nice. Anything I should do before I apply? | 不错。申请之前我需要做些什么吗？
A: Post a draft on the forum and {get some feedback} from the community first. | 先在论坛上发个草稿，听听社区的反馈。
B: Will do. Is there anyone who can help with translations later? | 好的。之后有人能帮忙做翻译吗？
A: Yes, through our ambassador program. We have ambassadors in eight countries. | 有，通过我们的大使计划。我们在八个国家都有大使。
B: Great. Oh, one last thing. Someone DMed me and offered to "speed up" my grant. | 太好了。哦，最后一件事。有人私信我，说可以帮我「加快」资助流程。
A: That's a scam. {Block and report}. A real moderator will never DM you first. | 那是骗子。拉黑举报。真正的管理员绝不会先私信你。
B: Ha, I thought so. Thanks, Aisha. I'll post the draft this week. | 哈，我就觉得是。谢谢 Aisha，我这周就发草稿。
A: {Looking forward to it}. And welcome to the community! | 期待哦。欢迎加入社区！
* In short, ... | 简单说…… | In short, users vote, and the team builds what passes. | 简单说，用户投票，团队去做通过的提案。
* That's why we ... | 所以我们才…… | That's why we test every upgrade on a fork first. | 所以我们每次升级都先在分叉网络上测试。
* That's the whole point of ... | 这正是……的意义所在 | That's the whole point of a multisig. No single person can move the money. | 这正是多签的意义所在：没有任何一个人能单独动这笔钱。
* Anything I should ... before I ...? | 在……之前，我需要……什么吗？ | Anything I should read before I start on the contracts? | 开始写合约之前，有什么需要我先看的吗？
! 一个提案的一生：post on the forum → get feedback from the community → vote on Snapshot → reach quorum → the treasury pays the grant. 背下来申请资助时用：Hi, I'd love to apply for a grant to build a governance dashboard. I'll post a draft on the forum first and get feedback from the community.
#73 要不要去一家加密创业公司 | Kevin 拿到一家 Web3 支付创业公司的 offer，有点犹豫，约在币圈工作多年的 Priya 视频聊聊。
@ Kevin, Priya
A: So Priya, I got an offer from a crypto startup. Honestly, I'm a bit nervous. | 那个 Priya，我拿到一家加密创业公司的 offer。说实话，我有点紧张。
B: {Congrats}! What are you nervous about? | 恭喜！你紧张什么？
A: The market. Prices are so volatile. What if the company runs out of money? | 市场。价格波动这么大。万一公司没钱了怎么办？
B: {Fair enough}. Ask them how much runway they have, and if it's in stablecoins. | 有道理。问问他们的钱还能撑多久，是不是放在稳定币里。
A: Good tip. They raised money in the last bull market. | 好建议。他们是在上一轮牛市融的资。
B: Then check if they survived a bear market. Those teams are usually solid. | 那就看看他们有没有熬过熊市。熬过来的团队一般都很靠谱。
A: They did. They kept building the whole time. | 熬过来了。他们一直在做产品。
B: What are they building? | 他们在做什么？
A: Payments for online shops. Shops get paid in stablecoins on Ethereum and Base. | 给网店做支付。商家在以太坊和 Base 上收稳定币。
B: Okay, that's not hype. That's real adoption. Stablecoins {actually work}. | 好，这可不是炒作，这是真实的落地。稳定币是真的有用。
~ 热点和山寨币
A: But my friend says I should join an altcoin project. {More upside}. | 但我朋友说我应该去一个山寨币项目，上涨空间更大。
B: Hmm, {I'd be careful}. A lot of those just chase the narrative of the month. | 嗯，我会谨慎一点。很多那种项目只是追当月的热点。
A: Like AI agents last year? | 比如去年的 AI agent？
B: Exactly. Real-world assets are different. Big banks are actually putting treasuries on-chain. | 没错。现实世界资产就不一样，大银行是真的在把国债搬上链。
A: And Bitcoin? My whole family only asks me about Bitcoin. | 那比特币呢？我全家人只会问我比特币。
B: Ha, {same here}. But for developers, Ethereum and its ecosystem have way more jobs. | 哈，我家也一样。不过对开发者来说，以太坊和它的生态工作机会多得多。
~ 监管、合规和团队
A: What about regulation? That part worries me. | 那监管呢？这部分我挺担心的。
B: It's much clearer now in the US and Europe. Payment companies take compliance very seriously. | 现在美国和欧洲都清楚多了。支付公司都非常重视合规。
A: Right. They want me to build the KYC flow first. | 对。他们想让我先做 KYC 流程。
B: That's great experience. Will you integrate with a centralized exchange too? | 这经验很好。你们也要对接中心化交易所吗？
A: Yes, for cash-out. Users can move funds to Coinbase in one click. | 要，用来提现。用户一键就能把钱转到 Coinbase。
B: Sounds like a solid team. How big are they? | 听起来是个靠谱的团队。他们多少人？
A: Twelve people. Still early stage. | 十二个人，还在早期。
B: Then you'll {get to} own a lot. My advice: ask about the runway, then {go for it}. | 那你能负责很多东西。我的建议是：问清楚资金能撑多久，然后就去吧。
A: Thanks, Priya. That really helps. I work in crypto now, I guess! | 谢谢 Priya，真的很有帮助。看来我现在要在币圈工作了！
* Ask them how much ... they have | 问问他们有多少…… | Ask them how much budget they have before you send a quote. | 报价之前先问问他们有多少预算。
* That's not hype. That's ... | 这不是炒作，这是…… | That's not hype. That's real revenue from real users. | 这不是炒作，这是真实用户带来的真实收入。
* I'd be careful. A lot of ... | 我会谨慎一点，很多…… | I'd be careful. A lot of those clients don't pay on time. | 我会谨慎一点，那种客户很多都不按时付款。
* For developers, ... has way more ... | 对开发者来说，……的……多得多 | For developers, TypeScript has way more jobs than Rust. | 对开发者来说，TypeScript 的工作机会比 Rust 多得多。
! 加入一家 Web3 公司之前，背下这四个问题去问对方：How much runway do you have? Is the treasury in stablecoins or your own token? Did you survive a bear market? Is the product real adoption, or just hype around a new narrative?
#74 黑客松找队友 | 前端开发 Leo 在 ETHGlobal 线上黑客松的 Discord 里发帖找队友，Solidity 开发 Sofia 回复了他。
@ Sofia, Leo
A: gm Leo! I saw your post in the team-finding channel. Still looking to team up? | 早啊 Leo！我看到你在找队友频道的帖子了。还在找人组队吗？
B: gm! Yes! I'm a frontend dev. I need someone who's good at Solidity. | 早！是的！我是前端，需要一个擅长 Solidity 的人。
A: {Perfect match}. I've been writing contracts for three years. Is this your first hackathon? | 正好互补。我写合约三年了。这是你第一次参加黑客松吗？
B: Yeah. I've done lots of side projects, but never a hackathon. | 对。我做过很多个人项目，但从没参加过黑客松。
A: You'll love it. So, which prize are we going for? | 你会喜欢的。那我们冲哪个奖？
B: The Base track has a bounty for consumer apps. Ten thousand dollars. | Base 赛道有一个消费类应用的赏金，一万美元。
A: Nice. What's the idea? | 不错。点子是什么？
B: A group savings app. Friends save together in USDC, and nobody needs to know about gas. | 一个群组储蓄应用。朋友们一起存 USDC，谁都不需要懂 Gas。
A: {I'm in}. Let's do this. | 算我一个。干吧。
~ 截止前的深夜
B: Okay, it's 2 a.m. and the contract keeps reverting. {I'm losing it}. | 好吧，凌晨两点了，合约一直回滚。我要崩溃了。
A: Ha, {welcome to hackathons}. Found it. Wrong token address. Fixed. | 哈，欢迎来到黑客松。找到了，代币地址写错了，已经修好。
B: You're a legend. When's the submission deadline again? | 你太强了。提交截止时间是几点来着？
A: 9 a.m. We need a demo video and the GitHub link. | 早上九点。要一个演示视频和 GitHub 链接。
B: And the pitch? | 那路演呢？
A: Only if we make the finals. Three minutes, live, in front of the judges. | 进了决赛才要。三分钟，现场，在评委面前讲。
B: Okay. I'll {keep it simple}: problem, demo, why now. | 好。我会讲得简单点：问题、演示、为什么是现在。
A: Love it. And hey, stay off Discord tonight. Too much FOMO and FUD. | 很好。还有，今晚别刷 Discord 了，全是 FOMO 和 FUD。
B: Ha, someone just posted "alpha" about a new memecoin. Total degen stuff. | 哈，刚有人发了一个新 meme 币的「内幕」，纯赌狗行为。
A: Classic. Not financial advice, DYOR... now {get back to work}! | 经典。不构成投资建议，自己研究吧……快回去干活！
~ 结果出来了
B: Sofia! We made the finals! | Sofia！我们进决赛了！
A: No way! WAGMI! | 不会吧！我们都会成功的！
B: Win or lose, I want to keep working on this. Maybe build in public on X? | 不管输赢，我都想继续做下去。要不在 X 上公开构建？
A: {Hundred percent}. And we have to meet IRL at the next ETHGlobal event. | 百分之百支持。而且下次 ETHGlobal 活动我们一定要线下见一面。
B: Deal. First coffee's on me. | 一言为定。第一杯咖啡我请。
* Still looking to ...? | 还在找……吗？ | Still looking to hire a frontend dev for the hackathon? | 黑客松还在找前端开发吗？
* I'm a ... I need someone who's good at ... | 我是……，需要一个擅长……的人 | I'm a backend dev. I need someone who's good at design. | 我是后端，需要一个擅长设计的人。
* Which ... are we going for? | 我们冲哪个……？ | Which track are we going for this time? | 这次我们冲哪个赛道？
* Win or lose, I want to ... | 不管输赢，我都想…… | Win or lose, I want to finish the mobile version. | 不管输赢，我都想把移动版做完。
! 背熟这段 3 分钟黑客松路演开头：Hi judges, we're Team Piggy. The problem: saving money with friends is awkward and slow. Here's our demo. (show it) Why now? Stablecoins on L2s are fast and almost free. Users never see gas. Thank you, we'd love your feedback!
#75 给票务公司老板讲 NFT 门票 | 自由职业开发者 Daniel 和演出票务公司的老板 Maria 第一次视频沟通。Maria 完全不懂区块链，但被假票和黄牛搞得很头疼。
@ Maria, Daniel
A: Daniel, {let me be honest}. I don't really get blockchain. My team says we need it. | Daniel，我说实话。我不太懂区块链，是我团队说我们需要它。
B: {No worries}. Let's start with your business. What's your biggest pain point right now? | 没关系。我们先从你的业务说起。你现在最大的痛点是什么？
A: Fake tickets. And scalpers who resell them for three times the price. | 假票。还有黄牛，把票以三倍的价格倒卖。
B: Got it. And the resale sites take a big cut too, right? | 明白。转售网站也要抽一大笔吧？
A: Twenty percent! That middleman makes more than we do. | 百分之二十！那个中间商赚得比我们还多。
~ 用大白话讲原理
B: Okay. In simple terms, each ticket becomes a digital item that can't be copied. | 好。简单来说，每张票都变成一个无法复制的数字物品。
A: Like a PDF? | 像 PDF 那样？
B: {Not quite}. Let me use an analogy. Think of it as a concert wristband with a chip, but on your phone. | 不完全是。我打个比方。你可以把它想成一个带芯片的演唱会手环，只不过在手机上。
A: Okay, that I understand. But what is it, technically? | 好，这个我懂了。那技术上它到底是什么？
B: Under the hood, it's an NFT. Essentially, a public record of who owns each ticket. | 底层是一个 NFT。本质上就是一份公开记录，写着每张票归谁。
A: Wait, NFTs? Aren't those the monkey pictures? | 等等，NFT？不就是那些猴子图片吗？
B: Ha, {I get that a lot}. Forget the hype. This is a real-world use of the same tech. | 哈，好多人这么问。忘掉那些炒作吧，这是同一种技术在现实中的应用。
A: And we can set rules? Like, no reselling for more than ten percent above face value? | 那我们能定规则吗？比如转卖价格不能比票面高 10% 以上？
B: Exactly. And you earn a fee on every resale. That's the value proposition for you. | 没错。而且每次转卖你都能收一笔费用。这就是对你来说的价值所在。
~ 顾客会不会用
A: My customers aren't crypto people, though. My mom buys tickets from us! | 不过我的顾客不是玩加密的。我妈都在我们这儿买票！
B: {Totally fair}. So we keep it user-friendly. They sign up with email. No wallet, no seed phrase. | 完全理解。所以我们会做得很好用。用邮箱注册，不用钱包，也不用助记词。
A: What about fees? Gas, or whatever it's called? | 那手续费呢？叫 Gas 还是什么来着？
B: Behind the scenes, we pay it. It's less than one cent per ticket. | 在后台由我们来付，每张票不到一美分。
A: So the onboarding is just like any other app? | 所以注册上手就跟其他应用一样？
B: Yes. Less friction means more sales. That's how this stuff goes mainstream. | 对。阻力越小，卖得越多。这些东西就是这样变成主流的。
A: Any risks I should know about? | 有什么风险是我需要知道的吗？
B: One big one. Transfers are irreversible. If a fan sends a ticket to the wrong person, we can't undo it. | 有一个大的：转移是不可逆的。如果粉丝把票发错了人，我们没法撤回。
A: Okay, {good to know}. Honestly, this is the first time crypto made sense to me. | 好，知道了。说实话，这是我第一次听懂加密这些东西。
B: Ha, {I'll take that}! I'll send you a one-page proposal. No jargon, I promise. | 哈，我就当这是夸奖了！我会给你发一页的方案，保证没有术语。
* In simple terms, ... | 简单来说…… | In simple terms, gas is a small fee to process a payment. | 简单来说，Gas 就是处理一笔付款的一点手续费。
* Think of it as ..., but ... | 你可以把它想成……，只不过…… | Think of it as a bank transfer, but it arrives in seconds. | 你可以把它想成银行转账，只不过几秒钟就到账。
* Under the hood, it's ... Essentially, ... | 底层是……，本质上…… | Under the hood, it's a smart contract. Essentially, it's code that holds the money. | 底层是一个智能合约，本质上就是一段管钱的代码。
* What's your biggest pain point with ...? | 在……方面你最大的痛点是什么？ | What's your biggest pain point with your current payment provider? | 你现在的支付服务商最让你头疼的是什么？
* Less ... means more ... | ……越少，……越多 | Fewer steps mean more sign-ups. | 步骤越少，注册的人越多。
! 给客户讲任何技术都用这四步（背下来）：1. What's your biggest pain point right now? 2. In simple terms, it ... 3. Think of it as ..., but ... 4. Under the hood, it's ..., but your customers never see that. One thing to know: on-chain transfers are irreversible.
#76 简历和 LinkedIn 大改造 | Kevin 准备投海外远程岗位，请在新加坡做技术招聘的朋友 Hannah 帮他看简历和 LinkedIn。
@ Hannah, Kevin
A: Okay Kevin, I read your resume. {Can I be blunt}? | 好 Kevin，我看了你的简历。我能直说吗？
B: Please. That's why I'm here. | 请说，我就是为这个来的。
A: It reads like a job description. "Responsible for frontend." "Worked on APIs." | 它读起来像职位描述。「负责前端」「参与 API 开发」。
B: Hmm, that's how we usually write it in China. | 嗯，我们在中国一般都这么写。
A: {Makes sense}. But here, recruiters look for achievements. What did you actually change? | 可以理解。但在这边，招聘方看的是成果。你实际带来了什么改变？
B: Well, I rebuilt the checkout page. Conversion went up by 18 percent. | 嗯，我重做了结账页面，转化率提升了 18%。
A: See? {That's gold}. Put it first, and quantify everything like that. | 看到没？这就是干货。放在第一条，其他的都像这样量化。
B: Got it. By the way, should I call it a CV or a resume? | 明白。顺便问一下，我应该叫它 CV 还是 resume？
A: For US companies, resume. For Europe, CV. Same thing, really. | 投美国公司说 resume，投欧洲说 CV，其实是一回事。
B: And can I send one version everywhere? | 那我能一个版本投所有地方吗？
A: No. Tailor it for each job posting. Use their keywords, like "wagmi" or "Solidity". | 不行。每个职位都要针对性地改。用他们的关键词，比如「wagmi」或「Solidity」。
~ LinkedIn 主页
B: Okay. What about LinkedIn? Nobody ever messages me. | 好。那 LinkedIn 呢？从来没人给我发消息。
A: Let me {pull up} your profile... Your headline just says "Software Engineer." | 我打开你的主页看看……你的标题栏只写了「软件工程师」。
B: Is that bad? | 这样不好吗？
A: It's too generic. Try "Senior Full-Stack Engineer, React and Web3, open to remote." | 太泛了。试试「高级全栈工程师，React 和 Web3，接受远程」。
B: Nice. Should I turn on Open to Work? | 不错。要开启「求职中」吗？
A: Yes, but set it to recruiters only. Your current boss won't see it. | 要，但设成只对招聘方可见，你现在的老板就看不到了。
B: And endorsements? I only have like three. | 那技能认可呢？我只有三个左右。
A: {Don't sweat it}. Nobody really checks those. A link to your portfolio matters way more. | 别在意，没人真看那个。放上你的作品集链接重要得多。
~ 投递
B: Okay, last question. There's a role at a DeFi startup. Should I apply now? | 好，最后一个问题。有家 DeFi 创业公司有个职位，我现在就投吗？
A: Fix the resume first. Then write a short cover letter. Four sentences, max. | 先改简历。然后写一封简短的求职信，最多四句话。
B: Do they even read those? | 他们真的会看吗？
A: Sometimes. But {here's a tip}. Do you know anyone there? A referral beats a cold application every time. | 有时会。但给你个建议：你在那边认识人吗？内推每次都比海投强。
B: Actually, a guy from my Discord works there. | 其实我 Discord 群里有个人就在那儿上班。
A: {There you go}. Message him today. | 这不就有了。今天就给他发消息。
* Can I be blunt? | 我能直说吗？ | Can I be blunt? This landing page has too much text. | 我能直说吗？这个落地页字太多了。
* What did you actually ...? | 你实际……了什么？ | What did you actually ship last quarter? | 你上个季度实际上线了什么？
* Tailor ... for each ... | 每个……都要针对性地改…… | Tailor your proposal for each client. | 给每个客户的提案都要针对性地改。
* A ... beats a ... every time. | ……每次都比……强 | A working demo beats a long proposal every time. | 能跑的演示每次都比长篇提案强。
* Verb + what + number | 简历要点公式：动词 + 做了什么 + 数字 | Migrated the dashboard to Next.js, which cut load time by 60%. | 把后台迁移到 Next.js，加载时间缩短了 60%。
! 两个模板直接套用。简历每一条：Rebuilt the checkout flow in React, which increased conversion by 18%. LinkedIn 标题栏：Senior Full-Stack Engineer · React, TypeScript, Web3 · Open to remote. 投递顺序：tailor your resume → find a referral → apply with a short cover letter.
#77 一条私信换来一次内推 | 正在转 Web3 的前端开发 Wei 在 LinkedIn 上给柏林一家钱包公司的资深工程师 Lena 发了私信，之后两人视频聊了 15 分钟。
@ Wei, Lena
A: Hi Lena! I came across your talk on account abstraction. {Super helpful}. | 嗨 Lena！我看到了你关于账户抽象的演讲，特别有帮助。
B: Oh, thank you! Glad it helped. | 哦，谢谢！很高兴对你有帮助。
A: {Quick context}: I'm a frontend dev moving into Web3. And we have a mutual connection, Marco. | 简单介绍一下：我是正在转 Web3 的前端开发。我们还有个共同好友 Marco。
B: Ha, Marco! {Small world}. How can I help? | 哈，Marco！世界真小。有什么能帮你的？
A: I'd love to pick your brain about wallet UX. Would you be open to a 15-minute coffee chat? | 我很想向你请教钱包体验方面的问题。你愿意花 15 分钟视频聊聊吗？
B: Sure. Most cold messages I get just say "Hi." Yours was actually specific. | 可以。我收到的陌生私信大多只有一句「你好」，你的倒是很具体。
A: Ha, I figured it was worth a shot. No pressure if you're busy. | 哈，我想着值得一试。你要是忙也完全没关系。
B: Thursday works. I'll send you a link. | 周四可以，我发个链接给你。
~ 15 分钟视频聊天
B: So, what are you most interested in? Wallets, DeFi, infra? | 那你最感兴趣的是什么？钱包、DeFi 还是基础设施？
A: Wallets, for sure. I love making complex things simple for users. | 肯定是钱包。我很喜欢把复杂的东西给用户做简单。
B: {Good to hear}. We're actually hiring right now. | 很高兴听你这么说。我们现在正好在招人。
A: Oh, really? I don't want to {make it awkward}, but is there an open position for frontend? | 哦，真的吗？我不想搞得尴尬，不过有前端的空缺职位吗？
B: Yes. A senior frontend role, fully remote. Honestly, you sound like a good fit. | 有。一个高级前端岗位，全远程。说实话，听起来你挺合适的。
A: That would be an amazing opportunity. How should I apply? | 那真是个很棒的机会。我该怎么申请？
B: Don't apply through the website. Let me refer you. Referrals get looked at first. | 别从官网投。我来内推你，内推的会优先看。
A: {I really appreciate that}. Who would I talk to first? | 真的很感谢。我会先跟谁聊？
B: Tom, our hiring manager. He's super chill. I'll give him a warm intro by email. | Tom，我们的用人经理，人很随和。我发邮件给他引荐一下你。
A: Amazing. I'll send you my resume tonight. | 太好了。我今晚就把简历发给你。
~ 收尾
B: Perfect. And {keep it up}. This kind of networking really works. | 好极了。继续保持，这样拓展人脉真的有用。
A: Thanks, Lena. Whatever happens, let's keep in touch. | 谢谢 Lena。不管结果怎样，我们保持联系。
B: Definitely. Good luck, Wei! | 一定。祝你好运，Wei！
* I came across your ... and ... | 我看到了你的……，…… | I came across your post on gas optimization and learned a lot. | 我看到了你那篇关于 Gas 优化的帖子，学到了很多。
* I'd love to pick your brain about ... | 我很想向你请教…… | I'd love to pick your brain about freelancing for European clients. | 我很想向你请教给欧洲客户做外包的经验。
* Would you be open to a quick ...? | 你愿意……一下吗？ | Would you be open to a quick call on Friday? | 你周五愿意简单通个电话吗？
* No pressure if ... | 如果……也完全没关系 | No pressure if now isn't a good time. | 如果现在不方便也完全没关系。
* Is there an open position for ...? | 有……的空缺职位吗？ | Is there an open position for a smart contract engineer? | 有智能合约工程师的空缺职位吗？
! 背熟这条 LinkedIn 陌生私信，换掉人名和话题就能发：Hi Lena, I came across your talk on account abstraction. Super helpful! I'm a senior frontend dev moving into Web3, and I saw we have a mutual connection, Marco. I'd love to pick your brain about wallet UX. Would you be open to a 15-minute coffee chat? No pressure if you're busy!
#78 和招聘人员的初筛电话 | 钱包公司 Orbit 的招聘人员 Emily 给 Kevin 打了第一通电话，聊岗位、远程、薪资和面试流程。
@ Emily, Kevin
A: Hi Kevin, it's Emily from Orbit. Is now still a good time? | 嗨 Kevin，我是 Orbit 的 Emily。现在还方便吗？
B: Yes, {perfect timing}. Thanks for setting up this screening call. | 方便，时间刚好。谢谢你安排这次初筛电话。
A: {Of course}. So, I've seen your resume. What made you apply? | 应该的。我看过你的简历了。你为什么会投这个岗位？
B: I've done frontend for twelve years, and wallet UX for the last two. And I love your product. | 我做了十二年前端，最近两年做钱包体验。而且我很喜欢你们的产品。
A: Great. Just to confirm, this is a full-time role. Is that okay? | 好的。先确认一下，这是一个全职岗位，可以吗？
B: Yes. I'm also open to part-time or a contract role at first. Whatever's easier for you. | 可以。一开始兼职或者合同制我也都可以，看你们哪种方便。
A: Good to know. Where are you based? Would you relocate? | 好的。你在哪个城市？愿意搬过来吗？
B: I'm in Chengdu. I'd prefer to stay remote. I can overlap with Europe until midnight. | 我在成都。我更希望远程。我可以和欧洲时间重叠到午夜。
A: That works. And what about work authorization? | 可以。那工作许可呢？
B: I'd work as a contractor from China, so no visa is needed. | 我会以合同工身份在中国工作，所以不需要签证。
A: Perfect. Any questions about the role so far? | 很好。目前对岗位有什么问题吗？
B: Yes. What's the team size, and what's the tech stack? | 有。团队多大？技术栈是什么？
A: Six engineers. React, viem, and Foundry for the contracts. | 六个工程师。React、viem，合约用 Foundry。
~ 谈钱和时间
A: Okay, now the {fun part}. What are your salary expectations? | 好，现在聊点有意思的。你的期望薪资是多少？
B: {That's a great question}. Could you share the range for this role first? | 好问题。你能先说说这个岗位的薪资范围吗？
A: Sure. It's 90 to 120K US dollars a year, plus equity. | 当然。每年九万到十二万美元，外加股权。
B: Thanks. Based on my experience, I'm aiming for the top of that range. | 谢谢。根据我的经验，我希望在这个范围的上限。
A: Noted. Total compensation also includes some tokens. | 记下了。总薪酬里还包括一些代币。
B: Great. And benefits? I know they're different for contractors. | 很好。那福利呢？我知道合同工的不太一样。
A: Contractors get a hardware budget and paid time off. | 合同工有设备补贴和带薪假。
B: {Sounds fair}. Oh, and my notice period is one month. | 听起来挺公平。哦对了，我的离职通知期是一个月。
A: Okay. So your earliest start date would be early March? | 好。那你最早的入职日期是三月初？
~ 面试流程
B: That's right. Could you walk me through the interview process? | 对。能给我讲讲面试流程吗？
A: Sure. Three rounds after this. First a take-home assignment, then a technical call, then the founders. | 当然。这次之后还有三轮：先是一个带回家的作业，然后技术面，最后见创始人。
B: Is there a time limit on the assignment? | 作业有时间限制吗？
A: It's about four hours of work, and you get a week. | 大概四个小时的工作量，给你一周时间。
B: Great. {Looking forward to it}. Thanks, Emily. | 太好了，很期待。谢谢 Emily。
A: Thank you! {You'll hear from me} by Friday. | 谢谢你！周五前我会联系你。
* Just to confirm, ... | 先确认一下，…… | Just to confirm, the role is fully remote? | 先确认一下，这个岗位是全远程的吧？
* I'd prefer to ..., but I'm open to ... | 我更希望……，不过……我也可以 | I'd prefer full-time, but I'm open to a contract to start. | 我更希望全职，不过先签合同制我也可以。
* Could you share ... first? | 能先说说……吗？ | Could you share the budget for this project first? | 能先说说这个项目的预算吗？
* Based on my experience, I'm aiming for ... | 根据我的经验，我期望…… | Based on my experience, I'm aiming for around 110K. | 根据我的经验，我期望在 11 万左右。
* Could you walk me through ...? | 能给我讲讲……吗？ | Could you walk me through a typical week on the team? | 能给我讲讲团队里典型的一周是什么样的吗？
! 初筛电话五个必备回答，背熟：1. I'd prefer to stay remote. 2. I'd work as a contractor from China, so no visa is needed. 3. Could you share the range for this role first? 4. My notice period is one month, so my earliest start date is ... 5. Could you walk me through the interview process?
#79 行为面试：三个故事 | 开发者 Hao 参加 Nova Labs 的终面，工程经理 Rachel 问了三道行为题：压力、分歧和失败。
@ Rachel, Hao
A: Thanks for joining, Hao. Today is mostly behavioral questions. Is that okay? | 谢谢你来，Hao。今天主要是行为面试题，可以吗？
B: Sure. {I'm ready when you are}. | 好的，你随时可以开始。
A: Great. Tell me about a time you worked under pressure. | 好。说说你在压力下工作的一次经历。
B: Okay. The situation: two years ago, a client moved our launch up by two weeks. | 好。背景是：两年前，一个客户把我们的上线时间提前了两周。
A: Ouch. That's a tight deadline. | 哎哟，那时间可够紧的。
B: Yeah. My task was the whole checkout flow. So I took the lead on cutting the scope. | 是啊。我的任务是整个结账流程，所以我主动牵头砍需求范围。
A: What did you do, exactly? | 你具体做了什么？
B: I listed every feature, and we kept the five that really mattered. I also collaborated with QA to test in parallel. | 我列出了所有功能，只保留了五个真正重要的。我还和测试同事协作，并行测试。
A: And the outcome? | 那结果呢？
B: We launched on time with zero critical bugs. And the client signed a second contract. | 我们按时上线，没有严重 bug。客户还签了第二份合同。
A: {Very clear answer}. You clearly know the STAR method. | 回答很清楚。你显然很熟悉 STAR 法。
B: Ha, {guilty}. I practiced a lot. | 哈，被你发现了，我练了很多次。
~ 分歧和冲突
A: Next one. Tell me about a disagreement with a teammate. | 下一个。说说你和队友之间的一次分歧。
B: Sure. Our designer wanted seven onboarding screens. I thought it was way too many. | 好的。我们的设计师想要七个引导页，我觉得太多了。
A: So, a real conflict. How did you handle it? | 那算是真正的冲突了。你是怎么处理的？
B: I didn't argue in Slack. I took the initiative and set up an A/B test. | 我没有在 Slack 上争。我主动搭了一个 A/B 测试。
A: {Smart move}. What happened? | 聪明的做法。然后呢？
B: The short version won by 30 percent. She was happy too, because we decided with data, not opinions. | 短版本的效果好了 30%。她也很满意，因为我们是用数据而不是个人意见做的决定。
A: That's great teamwork. | 这就是很好的团队合作。
~ 一次失败
A: Last one. Tell me about a failure. | 最后一个。说说你的一次失败。
B: Okay. Last year I shipped a token page without monitoring. A price feed broke, and nobody noticed for six hours. | 好的。去年我上线了一个代币页面，没加监控。一个价格源坏了，六个小时都没人发现。
A: {That's rough}. What did you learn from it? | 那可真难受。你从中学到了什么？
B: Looking back, I treated monitoring as "nice to have." Now it's part of my definition of done. | 回头看，我当时把监控当成了「有更好、没有也行」。现在它是我完成标准的一部分。
A: And did the team adapt too? | 团队也做了调整吗？
B: Yes. We added alerts to every release checklist. It hasn't happened since. | 是的。我们在每次发布的检查清单里都加了告警，之后再也没发生过。
A: {Honest and specific}. I like that. | 诚实又具体，我喜欢。
* The situation was ... | 当时的情况是…… | The situation was that our only backend dev quit a week before launch. | 当时的情况是，我们唯一的后端开发在上线前一周离职了。
* My task was ..., so I ... | 我的任务是……，所以我…… | My task was the wallet flow, so I started with the riskiest part. | 我的任务是钱包流程，所以我先从风险最大的部分做起。
* The outcome was ... | 结果是…… | The outcome was a 25 percent increase in sign-ups. | 结果是注册量增加了 25%。
* Looking back, I should have ... | 回头看，我当时应该…… | Looking back, I should have pushed back on the deadline earlier. | 回头看，我当时应该更早对截止时间提出异议。
* The biggest thing I learned from it was ... | 我从中学到的最重要的一点是…… | The biggest thing I learned from it was to share bad news early. | 我从中学到的最重要的一点，是坏消息要早点说。
! 背一个完整的 STAR 答案（约 1 分钟），面试前换成你自己的故事：Situation: Two weeks before launch, the client moved the date up. Task: I owned the checkout flow. Action: I took the lead on scope, kept the five key features, and collaborated with QA to test in parallel. Result: We launched on time with zero critical bugs, and the client signed a second contract. Looking back, I learned to cut scope early, not late.
#80 现场编程：两笔付款凑出目标金额 | 开发者 Mei 在线上技术面里做一道题，面试官 Daniel 在共享编辑器里看她写代码。
@ Daniel, Mei
A: Okay Mei, here's the problem. Given an array of payment amounts and a target, return two payments that add up to the target. | 好 Mei，题目是这样的：给你一个付款金额数组和一个目标值，返回加起来等于目标值的两笔付款。
B: Got it. Do you mind if I think out loud? | 明白。我边想边说，你介意吗？
A: {Please do}. That's exactly what we want to hear. | 请说，我们就想听这个。
B: First, {a couple of quick questions}. Is the array sorted? And can amounts repeat? | 首先，问几个小问题。数组是排好序的吗？金额会重复吗？
A: Not sorted. Repeats are possible. Just return the two indices. | 没排序，可能重复。返回两个下标就行。
B: Okay. The brute force way is to check every pair with two loops. | 好。暴力解法是用两层循环检查每一对。
A: And the time complexity? | 时间复杂度呢？
B: O of n squared. The space complexity is O of 1, because we don't store anything. | O(n²)。空间复杂度是 O(1)，因为我们什么都不存。
A: Good. {Can we do better}? | 很好。能更好吗？
~ 优化
B: Hmm, let me think... I need faster lookups. What data structure gives me that? A hash map. | 嗯，让我想想……我需要更快的查找。哪种数据结构能做到？哈希表。
A: {Go on}. | 继续说。
B: I iterate over the array once. For each amount, I check if the target minus that amount is already in the map. | 我遍历数组一次。对每个金额，检查目标值减去它的结果是不是已经在 map 里。
A: And if it's not? | 如果不在呢？
B: Then I store the amount and its index, and move on. Does that make sense? | 那就把这个金额和它的下标存进去，继续往下走。这样讲清楚吗？
A: Makes total sense. So what's the Big O now? | 完全清楚。那现在复杂度是多少？
B: O of n time, and O of n space. We trade memory for speed. | 时间 O(n)，空间 O(n)。用空间换时间。
A: Is that optimal? | 这是最优的吗？
B: I think so. We have to look at every amount at least once anyway. | 我觉得是。反正每个金额至少都得看一次。
~ 检查边界情况
A: Okay, let's look at your code. What happens with two equal amounts, like 50 and 50? | 好，我们看看你的代码。如果有两个相同的金额，比如 50 和 50，会怎样？
B: I check the map before I store the amount, so it should still work. | 我是先查 map 再存，所以应该没问题。
A: Right. But what if the array is empty? | 对。但如果数组是空的呢？
B: Oh, {good catch}. Right now it returns undefined. I'll return an empty array instead. | 哦，眼尖。现在会返回 undefined，我改成返回空数组。
A: Nice. Would recursion help here at all? | 不错。递归在这里有用吗？
B: Not really. Recursion is great for trees. For a flat list, a loop is simpler. | 不太有用。递归适合处理树，平铺的列表用循环更简单。
A: Agreed. And if the input were sorted, what algorithm would you use? | 同意。如果输入是排好序的，你会用什么算法？
B: Off the top of my head, two pointers. One from each end. That's O of 1 space. | 凭印象的话，双指针，两头各一个。空间是 O(1)。
A: {That's all from me}. You explained everything really clearly. | 我这边就这些了。你每一步都讲得很清楚。
B: Thanks, Daniel. {That was fun}, actually. | 谢谢 Daniel，其实挺好玩的。
* Do you mind if I ...? | 我……你介意吗？ | Do you mind if I write some pseudocode first? | 我先写一点伪代码，你介意吗？
* The brute force way is to ... That's O of ... | 暴力解法是……，复杂度是…… | The brute force way is to sort first. That's O of n log n. | 暴力解法是先排序，复杂度是 O(n log n)。
* What if I use a ...? | 要是我用……呢？ | What if I use a set to track the values I've seen? | 要是我用一个 set 记录见过的值呢？
* ... Does that make sense? | ……这样讲清楚吗？ | I'll handle the empty input first, then the main loop. Does that make sense? | 我先处理空输入，再写主循环。这样讲清楚吗？
* Off the top of my head, ... | 凭印象，…… | Off the top of my head, a binary search would work here. | 凭印象，这里用二分查找应该可以。
! 技术面试五步口头模板，每道题都这么走：1. Clarify: Is the array sorted? Can values repeat? 2. Brute force: The brute force way is ... That's O of n squared. 3. Optimize: Let me think... What if I use a hash map? 4. Code and think out loud. 5. Test: What about an empty array? Does that make sense?
#81 设计一个钱包交易记录服务 | Kevin 在面试加密钱包公司 Orbit Wallet 的高级后端岗位，面试官 Priya 让他在 45 分钟里设计一个「交易记录」服务。
@ Priya, Kevin
A: OK, Kevin. Here's the prompt. Design a service that shows a user's transaction history in our wallet app. | 好，Kevin，题目是这样的：设计一个服务，在我们的钱包 App 里展示用户的交易记录。
B: Got it. Before I {jump into} the design, can I ask a few {clarifying questions}? | 明白。开始设计之前，我能先问几个问题确认一下需求吗？
A: Of course. {Go ahead}. | 当然，请说。
B: For functional requirements, users open the app and see their recent transactions. Do we need search or filters? | 功能需求方面，用户打开 App 能看到最近的交易。需要搜索或者筛选吗？
A: Let's keep it simple. Just the latest transactions, newest first. | 简单点，只要最新的交易，按时间倒序。
B: OK. For non-functional requirements, I'm guessing low latency matters. How much traffic are we talking about? | 好的。非功能需求方面，我猜低延迟很重要。我们说的流量大概是多少？
A: About ten million daily users. Most of them just open the app and look. | 大概一千万日活。大部分人只是打开 App 看一眼。
B: So it's very read-heavy. Let me do a quick back-of-the-envelope estimate. | 那就是读多写少。我快速粗算一下。
A: Sure, {take your time}. | 好，不着急。
B: Ten million users, ten opens a day. That's about 1,200 reads per second on average. Maybe five times that at peak. | 一千万用户，每人每天打开十次，平均每秒大约 1200 次读，高峰期可能是五倍。
~ 先画整体，再谈扩展
B: OK, here's my high-level design. An indexer reads new blocks and writes transactions to a database. The app reads through an API. | 好，这是我的整体设计：一个索引服务读取新区块，把交易写进数据库，App 通过 API 来读。
A: {Makes sense}. What happens when one database can't keep up? | 有道理。一个数据库扛不住的时候怎么办？
B: The easy first step is vertical scaling. Just a bigger machine. But that {hits a wall} pretty fast. | 最简单的第一步是垂直扩展，换一台更大的机器。但这很快就会到头。
A: Right. So what's next? | 对。那下一步呢？
B: Since it's read-heavy, I'd add replication and send reads to replicas. The API layer gets horizontal scaling behind a load balancer. | 既然读多写少，我会加主从复制，把读请求发到副本上。API 层放在负载均衡后面做水平扩展。
A: And when the data is too big for one database? | 那数据大到一个库放不下的时候呢？
B: Then sharding by wallet address. Each user's data lives on one shard, so queries stay simple. | 那就按钱包地址分片。每个用户的数据都在一个分片上，查询还是很简单。
A: Nice. How does the indexer handle a sudden spike, like a big NFT mint? | 不错。那遇到流量突增，比如一个大的 NFT 铸造活动，索引服务怎么扛？
B: I'd push new blocks into a message queue. The indexer reads from it at its own pace, so nothing gets lost. | 我会把新区块推进消息队列，索引服务按自己的节奏去读，这样什么都不会丢。
~ 挂了怎么办
A: OK, let's talk about failures. Do you see a single point of failure here? | 好，我们聊聊故障。你觉得这里有单点故障吗？
B: Hmm, yes. The primary database. If it goes down, nobody can see anything. | 嗯，有。主数据库。它一挂，谁都看不到数据了。
A: So how would you fix that? | 那你怎么解决？
B: Add redundancy. Replicas in two availability zones, with automatic failover if the primary dies. | 加冗余。在两个可用区放副本，主库挂了就自动故障转移。
A: Good. Here, is high availability or strong consistency more important? | 很好。在这个场景里，高可用和强一致哪个更重要？
B: Availability. Eventual consistency is fine. If a new transaction shows up two seconds late, {no one will notice}. | 高可用。最终一致性就够了。新交易晚两秒出现，没人会注意到。
A: I like that you explained the {trade-off}. Five minutes left. Anything you'd improve? | 我喜欢你把取舍讲清楚了。还剩五分钟，还有什么想优化的吗？
B: I'd cache the first page for each user. That's what almost everyone looks at. | 我会给每个用户的第一页加缓存，因为几乎所有人只看第一页。
* Before I jump into ..., can I ask a few clarifying questions? | 在开始……之前，我能先问几个问题确认一下吗？ | Before I jump into the code, can I ask a few clarifying questions about the input? | 写代码之前，我能先问几个关于输入的问题吗？
* The easy first step is ..., but ... | 最简单的第一步是……，但是…… | The easy first step is a bigger server, but it gets expensive fast. | 最简单的第一步是换更大的服务器，但很快就会变得很贵。
* If ... goes down, ... | 如果……挂了，…… | If the cache goes down, every request hits the database. | 如果缓存挂了，所有请求都会打到数据库上。
* ... is fine here, because ... | 这里用……就够了，因为…… | A simple cron job is fine here, because the report only runs once a day. | 这里用一个简单的定时任务就够了，因为报表一天只跑一次。
* The trade-off is ... | 代价是……；取舍在于…… | The trade-off is a bit more complexity for much better uptime. | 代价是复杂度高一点，但可用性好很多。
! 系统设计面试五步走，背下来每次照着说：First, I'll clarify the functional requirement list and the non-functional requirement list. Second, a quick back-of-the-envelope estimate of traffic: is it read-heavy? Third, a high-level design. Fourth, scaling: vertical scaling first, then replication, horizontal scaling and sharding, with a message queue for spikes. Finally, I'll remove every single point of failure with redundancy and failover, and explain why high availability with eventual consistency is good enough.
#82 最后一轮面试和 Offer 电话 | Jason 刚面完 DeFi 数据公司 Fernway Labs 的最后一轮，招聘专员 Hannah 先跟他收尾；三天后，她打电话来谈 Offer。
@ Hannah, Jason
A: OK, we're almost at time. Do you have any questions for us? | 好，时间差不多了。你有什么问题想问我们吗？
B: Yes, two quick ones. What does success look like in the first six months? | 有，两个小问题。前六个月做到什么样算成功？
A: {Great question}. Ship the new staking dashboard and own the frontend architecture. | 好问题。上线新的质押看板，并且负责整个前端架构。
B: Got it. And how would you describe the team culture? | 明白。那您怎么形容团队文化？
A: Very async, low ego. People write things down, and nobody micromanages. | 非常异步，大家没什么架子。习惯把事情写下来，也没人盯着你干活。
B: That {sounds like a great fit} for me. What are the next steps? | 这听起来很适合我。接下来的流程是什么？
A: We'll decide by Friday. Either way, you'll hear from me. We don't ghost people. | 我们周五前做决定。不管结果怎样，我都会联系你。我们不会把人晾着不回。
B: I really appreciate that. Even if it's a rejection, I'd love some feedback. | 太感谢了。就算没通过，我也很想听听反馈。
A: Of course. Thanks for your time today, Jason. | 当然。谢谢你今天抽时间，Jason。
B: Thank you. I'll send a quick thank-you note to the panel tonight. | 谢谢。我今晚给几位面试官发封简短的感谢信。
~ 三天后：Offer 电话
A: Hi Jason! {I've got good news}. We'd like to make you an offer. | 嗨 Jason！好消息，我们想给你发 Offer。
B: That's amazing. Thank you! I'm really excited. | 太棒了，谢谢！我真的很激动。
A: The base salary is 100K a year, plus a 10% annual bonus. | 底薪是一年十万美元，另外有 10% 的年终奖。
B: OK. Could you {walk me through} the rest of the package? | 好的。能跟我讲讲整个薪资包的其他部分吗？
A: Sure. Some equity, a learning budget, and a few home office perks. It's all in the email. | 当然。有一些股权、学习经费，还有几项居家办公福利。邮件里都写了。
B: Thanks. Before I accept, can I ask about the salary range for this role? | 谢谢。在我接受之前，能问一下这个岗位的薪资范围吗？
A: It's 95 to 120K. We think the offer is very competitive for a remote role. | 是 9.5 万到 12 万。我们觉得这个 Offer 在远程岗位里很有竞争力。
B: It's a good offer. {To be honest}, though, I have another offer at 115K. | 这个 Offer 很好。不过说实话，我手上还有一个 11.5 万的 Offer。
A: I see. So you'd like to negotiate? | 明白。所以你想谈一谈？
B: Yes. I'd much rather join Fernway. So here's my counteroffer: 115K base. | 是的。我更想加入 Fernway。所以我的还价是：底薪 11.5 万。
A: Hmm. That's at the top end. If we can't get there, would a signing bonus help? | 嗯，这接近上限了。如果底薪到不了，签约奖金能帮上忙吗？
B: Yes, that could work. 108K plus a 10K signing bonus would {close the gap} for me. | 可以，这个方案行。10.8 万加一万签约奖金，对我来说差距就补上了。
A: {Fair enough}. If I can get that approved, are you ready to accept? | 合理。如果我能把这个批下来，你就准备接受了吗？
B: Yes. If we get there, I'll decline the other offer this week. | 是的。如果能谈成，我这周就去拒掉另一个 Offer。
A: Perfect. {Leave it with me}. I'll call you back by Monday. | 好极了。交给我吧，我周一前给你回电话。
* Could you walk me through ...? | 能跟我详细讲讲……吗？ | Could you walk me through the equity part of the offer? | 能跟我讲讲 Offer 里股权那部分吗？
* Before I ..., can I ask ...? | 在我……之前，能问一下……吗？ | Before I sign, can I ask when the first review is? | 签字之前，能问一下第一次绩效评估是什么时候吗？
* I'd much rather ..., so ... | 我更想……，所以…… | I'd much rather work with your team, so I wanted to be open with you. | 我更想加入你们团队，所以想跟你坦诚说一下。
* If ... can't ..., would ... help? | 如果……做不到，……能不能帮上忙？ | If the base can't move, would an extra week of vacation help? | 如果底薪动不了，多给一周假期可以吗？
* ... would close the gap for me. | ……就能补上我的差距了。 | A 5K signing bonus would close the gap for me. | 五千的签约奖金就能补上我的差距了。
! 谈薪四句话，背下来照着说：Thank you, I'm really excited about this offer. Before I accept, could you tell me the salary range? I'd much rather join your team, so here's my counteroffer: [number] base. If the base can't go higher, would a signing bonus help? 记住：说完数字就停，等对方开口。
#83 为什么我的提案没人回？ | Kevin 在 Upwork 上投了二十份提案，一个回复都没有。他找已经做了五年自由职业的 Aisha 帮他看看问题出在哪。
@ Aisha, Kevin
B: Aisha, {can I pick your brain} for a minute? I sent twenty proposals on Upwork. Zero replies. | Aisha，能请教你一下吗？我在 Upwork 上投了二十份提案，零回复。
A: Ouch. {Been there}. Show me one. | 哎呀，我也经历过。给我看一份。
B: Here. "Dear Sir, I am a senior developer with twelve years of experience..." | 这个。「尊敬的先生，我是一名有十二年经验的高级开发者……」
A: OK, I see the problem. The client doesn't care about you yet. They care about their problem. | 好，我知道问题在哪了。客户现在还不关心你，他们只关心自己的问题。
B: Hmm. So what should I write first? | 嗯，那开头应该写什么？
A: Start with their project. Show them you actually read the post. That alone makes you stand out. | 从他们的项目说起，让他们知道你真的看了需求。光这一点就能让你脱颖而出。
B: Got it. What about price? Should I bid low to win my first job? | 明白。那价格呢？我要不要报低一点，先拿下第一单？
A: A bit lower is fine at the start. But don't go too cheap. Clients think cheap means risky. | 刚开始稍微低一点没问题，但别太便宜。客户会觉得便宜就是有风险。
B: Makes sense. And should I do fixed-price or hourly? | 有道理。那我应该接一口价还是按小时？
A: Fixed-price for small, clear jobs. For anything open-ended, use your hourly rate. | 小而清楚的活接一口价。范围不确定的，一律按时薪来。
~ 重写开头
B: OK, version two. "Hi Mark, you need a staking page for your token by May." | 好，第二版：「Hi Mark，你需要在五月前给你们的代币做一个质押页面。」
A: Much better! Now add something relevant. Have you built a similar project? | 好多了！再加点相关的内容。你做过类似的项目吗？
B: Yes! A DeFi dashboard last year. I could add a link. | 做过！去年做了一个 DeFi 看板，我可以放个链接。
A: Even better, write a short case study. Problem, what you built, result. Three lines is enough. | 更好的做法是写个简短的案例：问题、你做了什么、结果。三行就够。
B: Nice. And should I end with "Waiting for your reply"? | 好。那结尾写「等待您的回复」可以吗？
A: No, too passive. Ask one smart question, or offer a {quick call}. | 不行，太被动了。问一个有水平的问题，或者提议简单通个电话。
~ 慢慢积累信誉
B: My other problem is, I have no rating yet. Clients don't trust new freelancers. | 我还有个问题，我现在一个评分都没有，客户不信任新人。
A: True. So {go after} small jobs first and over-deliver. Every five-star review builds your track record. | 没错。所以先接小活，交付得比预期更好。每个五星评价都在积累你的记录。
B: And ask happy clients for a testimonial? | 然后请满意的客户写条好评？
A: Exactly. Also, pick a niche. "Web3 frontends for DeFi" beats "I can do everything." | 对。还有，选一个细分方向。「专做 DeFi 的 Web3 前端」比「我什么都能做」强多了。
B: {That makes a lot of sense}. I used to think freelance life meant taking any job I could get. | 很有道理。我以前以为做自由职业就是能接什么活就接什么活。
A: Ha, no. The goal is a few repeat clients who {keep coming back}. That's where the real money is. | 哈，不是的。目标是有几个一直回来找你的老客户，真正赚钱靠的是他们。
B: Thanks, Aisha. {I owe you a coffee}. | 谢谢你 Aisha，我欠你一杯咖啡。
A: {Make it two}. Now go rewrite those proposals! | 两杯吧。现在快去重写那些提案！
* You need ... by ... | 您需要在……之前完成……（提案第一句：复述客户需求） | You need a mobile-friendly checkout page by the end of June. | 您需要在六月底之前完成一个适配手机的结账页面。
* I've built a similar project for ... Here's the link: ... | 我给……做过一个类似的项目，链接在这里：…… | I've built a similar project for an NFT marketplace. Here's the link: ... | 我给一个 NFT 交易平台做过类似的项目，链接在这里：……
* Here's how I'd approach it: ... | 我打算这样做：…… | Here's how I'd approach it: first a quick audit, then a clean rebuild of the forms. | 我打算这样做：先快速检查一遍，再把表单干净地重做。
* Quick question: ... | 想先问个问题：…… | Quick question: do you already have the API docs, or should I start from the contract ABI? | 想先问一下：你们已经有 API 文档了吗，还是我直接从合约 ABI 开始？
* Happy to jump on a quick call this week if that helps. | 如果方便，这周可以简单通个电话。 | Happy to jump on a quick call on Tuesday or Wednesday if that helps. | 如果方便，周二或周三可以简单通个电话。
! Upwork 提案模板，背下来每次换内容就能用：Hi Mark, you need a staking page for your token by May. I'm a freelance Web3 frontend developer, and my niche is DeFi. I built a similar project last year. Here's a short case study: [link]. Here's how I'd approach yours: ... Quick question: ... Happy to jump on a quick call this week. Best, Kevin.
#84 第一次需求沟通电话 | 自由开发者 Mei 和跑步 App「Stride」的创始人 Daniel 开一个 30 分钟的需求沟通电话，聊他们想加的链上积分奖励功能。
@ Mei, Daniel
A: Hi Daniel, thanks for {making the time} for this discovery call. I read your brief, but I'd love to hear it {in your own words}. | 嗨 Daniel，谢谢你抽时间来开这个需求沟通电话。你们的需求说明我看了，不过还是想听你亲口讲讲。
B: Sure. Stride is a running app. We want to reward users with tokens when they hit their goals. | 好的。Stride 是一个跑步 App。我们想在用户达成目标时奖励他们代币。
A: Love it. Who's the target user? Crypto people, or regular runners? | 很棒。目标用户是谁？币圈的人，还是普通跑步爱好者？
B: Regular runners. Most of them have never used a wallet. | 普通跑步的人。他们大部分从来没用过钱包。
A: Good to know. So the wallet part should be basically invisible. | 这点很重要。那钱包这部分基本上要做到让用户无感。
B: Exactly. {To be honest}, I don't have much domain knowledge in Web3. That's why we need you. | 没错。说实话，我对 Web3 不太懂，所以才需要你。
A: No problem. {That's what I'm here for}. Can you tell me about your existing system? | 没问题，这就是我来的意义。能说说你们现有的系统吗？
~ 技术现状
B: We have a React Native app and a Node backend. Our in-house team built both. | 我们有一个 React Native 的 App 和一个 Node 后端，都是我们自己团队做的。
A: Great. So I'd integrate with your backend, not replace anything. | 很好。那我就对接你们的后端，什么都不用替换。
B: Right. Oh, and we use a third-party service for login. | 对。哦对了，我们登录用的是一个第三方服务。
A: That's fine. Many of them support embedded wallets now, so that could {make life easier}. | 没问题。现在很多这类服务都支持内嵌钱包，可能会省不少事。
B: Nice. What else do you need to know? | 不错。你还需要了解什么？
A: Who's involved in decisions? Is it just you, or is there a cofounder too? | 哪些人参与决策？只有你，还是还有一个联合创始人？
B: I'm the decision maker on budget. But Lena, our product manager, will be your point of contact. | 预算是我拍板。不过我们的产品经理 Lena 会跟你对接。
~ 钱和时间
A: Perfect. Can I ask about budget? Even a rough range helps me {shape the proposal}. | 好的。能问一下预算吗？就算是个大概范围，也能帮我把方案做得更准。
B: We're thinking 15 to 20K for the first version. | 第一版我们大概想花一万五到两万美元。
A: That's realistic. Do you have a launch date in mind? | 这个预算是合理的。你们心里有上线日期吗？
B: Before the Berlin Marathon in late September. That date is fixed. | 九月底柏林马拉松之前。这个日期改不了。
A: Doable, if we keep the scope tight. The first deliverable could be a working demo in three weeks. | 只要范围控制得紧，是可以做到的。第一个交付物可以是三周后的一个能跑的演示版。
B: Sounds good. How do you usually like to work? | 听起来不错。你一般喜欢怎么合作？
A: In one-week iterations. I share a build every Friday, you give feedback, and we adjust. | 一周一个迭代。我每周五给你们一个版本，你们反馈，我们再调整。
B: I like that. A short feedback loop {works much better} for us. | 我喜欢这样。反馈周期短，对我们来说好得多。
A: Great. I'll send a proposal by Thursday. If it looks good, we can do a kickoff next week. | 好的，我周四之前发方案给你。如果没问题，我们下周就可以开启动会。
B: {Sounds like a plan}. Thanks, Mei! | 就这么定了。谢谢你，Mei！
* I'd love to hear it in your own words. | 我想听你亲口讲一讲。 | I read the job post, but I'd love to hear the problem in your own words. | 招聘帖我看了，不过还是想听你亲口说说遇到的问题。
* Can you tell me about ...? | 能跟我说说……吗？ | Can you tell me about your current deployment process? | 能跟我说说你们现在的部署流程吗？
* Even a rough range helps me ... | 就算是个大概范围，也能帮我…… | Even a rough range helps me suggest the right option. | 就算是个大概范围，也能帮我推荐合适的方案。
* Doable, if we ... | 如果我们……，是可以做到的。 | Doable, if we skip the admin panel in phase one. | 如果第一期不做管理后台，是可以做到的。
* If it looks good, we can ... | 如果没问题，我们就可以…… | If it looks good, we can start on Monday. | 如果没问题，我们周一就可以开始。
! Discovery call 问题清单，背下来每次照着问：Can you tell me the project in your own words? Who's the target user? Can you tell me about your existing system? Do we need to integrate with any third-party services? Who's the decision maker, and who's my point of contact? Do you have a budget range and a launch date in mind?
#85 谈价格、定金和怎么付款 | 自由开发者 Kevin 给电商品牌 Kiteboard 发了报价，产品负责人 Tom 打电话来谈价钱和付款方式。
@ Tom, Kevin
A: Hi Kevin, thanks for the quote. {To be honest}, it's a bit higher than we expected. | 嗨 Kevin，谢谢你的报价。说实话，比我们预想的高一点。
B: I understand. Can I ask what number you had in mind? | 理解。能问一下你们心里的数字是多少吗？
A: Around 12K. Your quote says 18. Could you lower your rate and keep the same scope? | 大概一万二，你的报价是一万八。你能降点价，但范围不变吗？
B: {I'd rather not}. My pricing is already fair for senior work. But we can reduce the scope. | 这个我不太想。我的定价对资深开发来说已经很公道了。不过我们可以缩小范围。
A: What do you mean? | 什么意思？
B: Let's {push} the admin dashboard to phase two. Then phase one is 13.5K. | 我们把管理后台挪到第二期，这样第一期是一万三千五。
A: OK, {that works for us}. | 好，这样我们可以接受。
~ 怎么付款
B: Great. For payment terms, I usually ask for a 30% deposit upfront. | 好的。付款方式方面，我一般要求预付 30% 的定金。
A: Upfront? Our finance team normally pays net 30. | 预付？我们财务一般是开票后 30 天付款。
B: Net 30 is fine for later invoices. But for new clients, I need the deposit before I start. | 后面的账单按 30 天付没问题。但对新客户，我需要先收定金再开工。
A: {Fair enough}. And the rest? | 合理。那剩下的呢？
B: Split into three milestones. You pay after you approve each one. | 分成三个里程碑。每个阶段你们验收之后再付。
A: What if we're not happy with something? Do we get a refund? | 那如果我们有不满意的地方呢？能退款吗？
B: You never pay for a milestone {until you approve it}. I'll fix any issues first. | 每个阶段你们验收之前都不用付钱。有问题我会先改好。
A: And if our payment is late? | 那如果我们付款晚了呢？
B: There's a 2% late fee after 30 days. But honestly, I've never had to use it. | 逾期 30 天以上会收 2% 的逾期费。不过说实话，我还从没真的收过。
~ 发票和到账
A: OK. How do you want to get paid? Wire transfer? | 好。你想怎么收款？电汇吗？
B: Wire transfer works. I can also get paid in crypto, USDC, if that's easier for you. | 电汇可以。如果你们方便，我也可以用 USDC 之类的加密货币收款。
A: Wire is easier for finance. Do you need anything from us for tax? | 电汇对财务来说更简单。税务方面你需要我们提供什么吗？
B: No, but I'll send you a W-8BEN form with my first invoice, since I'm not in the US. | 不用，不过因为我不在美国，我会在第一张账单里附上一份 W-8BEN 表格。
A: Perfect. Please also send a receipt when the deposit arrives. Finance loves paperwork. | 好极了。定金到账后也请发一张收据，财务最爱这些文件了。
B: Ha, will do. And after launch, if you need ongoing support, I offer a monthly retainer. | 哈，没问题。还有，上线之后如果需要长期支持，我有包月服务。
A: How does that work? | 怎么收费？
B: Ten billable hours a month for a fixed fee. Unused hours don't {roll over}. | 每月固定费用，包含十个可计费工时。没用完的工时不能累积到下个月。
A: {Sounds reasonable}. Let's talk about it after launch. | 听起来挺合理。上线之后我们再聊。
* Can I ask what number you had in mind? | 能问一下你心里的数字是多少吗？ | Before I adjust anything, can I ask what number you had in mind? | 我调整之前，能先问一下你心里的数字是多少吗？
* I'd rather not ..., but we can ... | 我不太想……，不过我们可以…… | I'd rather not cut my rate, but we can drop the animations. | 我不太想降价，不过可以把动画效果去掉。
* For new clients, I ask for ... | 对新客户，我会要求…… | For new clients, I ask for a 50% deposit on projects under 5K. | 对新客户，五千以下的项目我会要求付 50% 定金。
* You never pay for ... until ... | 在……之前，你都不用为……付钱。 | You never pay for a feature until you've tested it yourself. | 你自己测试之前，任何功能都不用付钱。
* Please find attached ... for ... | 附件是……的…… | Please find attached the invoice for milestone two. Payment is due within 15 days. | 附件是第二阶段的账单，请在 15 天内付款。
! 付款条件这样写进报价邮件：My payment terms are simple. A 30% deposit upfront, then the rest split into three milestones. Each invoice is due net 15, with a small late fee after 30 days. I accept wire transfer, or I can get paid in crypto (USDC). I'll send a receipt for every payment.
#86 过合同，以及第一次「需求膨胀」 | 自由开发者 Leo 和客户 Northpeak Labs 的运营负责人 Rachel 一起过合同；两周后，Rachel 想「顺便」加一个新功能。
@ Rachel, Leo
A: Hi Leo. Did you {get a chance to} read the contract? | 嗨 Leo，合同你看过了吗？
B: I did, thanks. Most of it looks good. I just have a few questions. | 看了，谢谢。大部分都没问题，只有几个小问题。
A: Sure, {go ahead}. | 好，你说。
B: First, the NDA. I'm happy to sign it. Can I still show the project in my portfolio? | 第一个是保密协议，我很乐意签。项目上线后我还能放到作品集里吗？
A: Only the public parts. Anything confidential, like user data, stays private. | 只能放公开的部分。用户数据这类机密的东西不能公开。
B: Totally fair. Next, the intellectual property. You own the code once the final invoice is paid, right? | 完全合理。第二个是知识产权：尾款付清后代码归你们，对吧？
A: Right. Is that a problem? | 对。有问题吗？
B: No, that's standard. But I'd like to keep my own reusable libraries. Can we add a clause about that? | 没有，这很常规。不过我想保留我自己的通用库。能不能加一条这方面的条款？
A: I think so. What else? | 应该可以。还有吗？
B: The liability section. Right now it's unlimited. Would you be open to capping it at the project fee? | 赔偿责任那部分，现在是无上限的。你们能接受把上限定在项目费用吗？
A: I'll check with our lawyer, but that sounds reasonable. | 我要跟律师确认一下，不过听起来挺合理。
B: Thanks. Also, there's a 30-day warranty. I'll fix any bugs for free during that time. | 谢谢。另外有 30 天质保，这期间有 bug 我都免费修。
A: Great. And either side can terminate with two weeks' notice? | 好的。双方都可以提前两周通知终止合同，对吧？
B: Yes, as long as the work done so far is paid. | 对，只要把已经完成的部分结清就行。
~ 两周后
A: Hey Leo, {quick favor}. Can you add a referral program too? It's pretty small. | 嗨 Leo，帮个小忙。你能顺便加一个推荐奖励功能吗？挺小的。
B: {Happy to help}. But it's not in the statement of work, so I'll need to send a change request. | 很乐意帮忙。不过它不在工作范围说明里，所以我得发一份变更申请。
A: Oh. I thought it was just a small revision. | 哦，我以为这只是个小修改。
B: Revisions are changes to existing features. This is a new feature. It's about three extra days. | 修改是指改已有的功能，这个是新功能，大概要多三天。
A: Hmm. Can't you just {squeeze it in}? | 嗯，你不能顺手挤一挤时间做了吗？
B: {I'd rather not}. Little extras like this are how scope creep starts. It's not good for either of us. | 我不太想这么做。这种小小的额外需求就是范围膨胀的开始，对我们双方都不好。
A: {Fair point}. So what do you need? | 有道理。那你需要什么？
B: A three-day deadline extension, plus the extra fee. I'll send it to you in writing today. | 截止日期延后三天，再加上额外费用。我今天书面发给你。
A: OK. Once we both sign it, it's part of the agreement? | 好。我们双方签字之后，它就是协议的一部分了？
B: Exactly. It's legally binding, just like the original terms and conditions. | 没错。它和原来的条款与条件一样，具有法律约束力。
* Most of it looks good. I just have a few questions about ... | 大部分都没问题，只是对……有几个问题。 | Most of it looks good. I just have a few questions about the payment schedule. | 大部分都没问题，只是对付款时间安排有几个问题。
* Would you be open to ...? | 你们能接受……吗？ | Would you be open to splitting the payment into two milestones? | 你们能接受把付款分成两个阶段吗？
* Happy to help. But it's not in ..., so ... | 很乐意帮忙。不过这不在……里，所以…… | Happy to help. But it's not in the original scope, so I'll send a quick quote first. | 很乐意帮忙。不过这不在原来的范围里，所以我先发个简单的报价。
* ... is/are how ... starts. | ……就是……的开始。 | Unclear requirements are how most project fights start. | 需求不清楚就是大部分项目纠纷的开始。
* I'll send it to you in writing ... | 我会……把它书面发给你。 | I'll send it to you in writing after the call. | 通话结束后我会书面发给你。
! 客户要加需求时，回复这段（中英都背）：Happy to help with this! Since it's not in the statement of work, I'll treat it as a change request. It adds about three days, so we'll need a short deadline extension and an extra fee. I'll send the details in writing today, and I'll start as soon as you sign. 先说好，再说流程，最后给具体数字。
#87 每周汇报：先说好消息，再说坏消息 | 自由开发者 Kevin 每周五和 NFT 票务平台 Mintbox 的创始人 Emma 开 15 分钟的 Zoom。这周他得告诉她，上线要推迟了。
@ Emma, Kevin
A: Hi Kevin! {Happy Friday}. What do you have for me? | 嗨 Kevin！周五快乐。这周有什么进展？
B: Hi Emma. I'll start with the good news. The checkout flow is done, as promised. | 嗨 Emma。先说好消息：结账流程做完了，跟之前说的一样。
A: Oh nice! So we're on schedule? | 哦太好了！所以我们是按计划的？
B: Mostly. The ticket page and the wallet login are on track too. | 大部分是。票务页面和钱包登录也都按计划在走。
A: "Mostly"? That sounds like there's bad news coming. | 「大部分」？听起来后面有坏消息啊。
B: Ha, {you know me too well}. Yeah, there's one thing I want to {flag} early. | 哈，你太了解我了。是的，有件事我想早点提出来。
~ 坏消息
A: OK. {Hit me}. | 好，你说吧。
B: Unfortunately, the launch will slip by about a week. | 不巧的是，上线大概要推迟一周。
A: A week? What happened? | 一周？出什么事了？
B: We're still waiting on the audit report. The auditors pushed us back five days. | 我们还在等审计报告。审计方把我们往后推了五天。
A: Ugh. That's {out of our hands}, I guess. | 唉，这也不是我们能控制的。
B: Right. But I didn't want to wait until the last minute to tell you. I'd rather be proactive. | 对。但我不想拖到最后一刻才告诉你，我宁愿主动早点说。
A: I really appreciate that. And sorry for the delay in my replies this week. Investor meetings. | 真的很感谢。还有，这周我回消息慢了，不好意思，一直在见投资人。
B: {No worries}. The good thing is, the delay only affects the smart contract. Everything else keeps moving. | 没关系。好在这次延期只影响智能合约，其他部分都在照常推进。
~ 管理预期
A: OK. So what do I tell our partners? | 好。那我该怎么跟合作方说？
B: I'd say mid-May, not May 8th. It's better to manage expectations now. | 我建议说五月中旬，而不是 5 月 8 日。现在就把预期管理好比较好。
A: You don't want to promise the 8th, {just in case}? | 你不想先承诺 8 号，万一能赶上呢？
B: No. I'd rather not overpromise and underdeliver. If we finish early, that's a nice surprise. | 不了。我不想承诺太多、最后做不到。如果提前完成，那就是个惊喜。
A: Fair. Can you write something short to reassure them? | 有道理。你能写一段简短的话让他们放心吗？
B: Sure. Something like, "Rest assured, the product is ready. We're just waiting for the final security check." | 当然。大概这样写：「请放心，产品已经准备好了，我们只是在等最后的安全审查。」
A: Perfect. And you'll keep sending the weekly update? | 很好。你会继续发周报吧？
B: Of course. Every Friday, plus a message {the moment} the audit comes back. | 当然。每周五一次，审计结果一出来我马上发消息给你。
A: Thanks, Kevin. Honestly, this is exactly why we hired you. | 谢谢你，Kevin。说实话，这正是我们请你的原因。
* I'll start with the good news. ... | 我先说好消息。…… | I'll start with the good news. The payment flow passed all the tests. | 先说好消息：支付流程所有测试都通过了。
* I want to flag ... early. | 我想早点提出……（风险或问题） | I want to flag a possible risk with the API limits early. | 我想早点提出 API 限额可能带来的风险。
* Unfortunately, ... will slip by ... because ... | 不巧的是，……会推迟……，因为…… | Unfortunately, the release will slip by two days because the app store review is slow. | 不巧的是，发布会推迟两天，因为应用商店审核比较慢。
* We're still waiting on ... | 我们还在等……（卡在对方那里） | We're still waiting on the production API keys from your team. | 我们还在等你们团队的生产环境 API 密钥。
* It's better to ... now than to ... later. | 现在……，比以后……要好。 | It's better to cut one feature now than to miss the launch later. | 现在砍掉一个功能，比以后错过上线要好。
! 延期通知邮件模板，背下来直接用：Hi Emma, quick update. Good news first: the checkout flow is done, as promised. Unfortunately, the launch will slip by about a week, because we're still waiting on the audit report. Rest assured, everything else is on schedule. To manage expectations, I'd suggest telling partners mid-May. I'll keep you posted in my weekly update. Best, Kevin.
#88 通话前的彩排：练习对难缠客户说「不」 | 客户 Victor 要求明天就上线新功能，而且不加钱。自由开发者 Yuki 打电话前找朋友 Kevin 帮她彩排，Kevin 扮演客户。
@ Kevin, Yuki
A: So what's going on with your client? | 你那个客户到底怎么了？
B: Victor wants the swap feature live by tomorrow. For free. He says it's urgent. | Victor 要兑换功能明天就上线，还不给钱。他说很紧急。
A: Tomorrow? That's completely unrealistic. | 明天？这根本不现实。
B: I know. And it wasn't a request. It was a demand. He also sent a long complaint about the timeline. | 我知道。而且那不是请求，是命令。他还发了一大段话抱怨时间安排。
A: Hmm. Has he done this before? | 嗯，他以前也这样吗？
B: Twice. Every week there's a new "tiny" feature. | 两次了。每周都有一个新的「小」功能。
A: That's a red flag. But OK, let's practice. I'll be Victor. Ready? | 这是个危险信号。不过好吧，我们练一下。我来演 Victor，准备好了吗？
~ 彩排
A: "Yuki, we need this live tomorrow. Our competitor just launched theirs!" | 「Yuki，我们明天就要上线。我们的竞争对手刚刚上线了！」
B: "I understand your frustration, Victor. That's {a tough spot}." | 「我理解你的不满，Victor。这确实很难办。」
A: Good start. "So you'll do it?" | 开头不错。「所以你会做吧？」
B: "I'm afraid tomorrow isn't possible. The swap needs a security review first. That part is non-negotiable." | 「恐怕明天不行。兑换功能必须先做安全审查，这一点没得商量。」
A: "Come on, it's one feature. Just work the weekend." | 「拜托，就一个功能。周末加个班嘛。」
B: "What I can do is ship a simple price page tomorrow. The full swap can go live next Friday." | 「我能做的是明天先上一个简单的价格页面，完整的兑换功能下周五上线。」
A: Nice! You're being firm, but still diplomatic. What if you get pushback on the price? | 不错！你很坚定，但又很有分寸。如果他在价格上不同意呢？
B: Then I'll offer to meet halfway. Saturday at my normal rate, not double. | 那我就提出各让一步：周六加班按正常价，不收双倍。
~ 底线在哪
A: And if he still says no? | 那如果他还是不同意呢？
B: Then I walk away. I've {bent over backwards} for this guy. | 那我就不做了。我为这个人已经尽了全力了。
A: Are you OK with losing the money? | 你能接受少了这笔钱吗？
B: Honestly, yes. He's 30% of my income, but 80% of my stress. | 说实话，能。他占我三成收入，却占了我八成的压力。
A: Ha! {That says it all}. One more tip: start the call by fixing the misunderstanding about milestones. | 哈！这句话说明一切了。再给个建议：通话一开始先把里程碑那个误会说清楚。
B: Good idea. "Just to be clear, the swap was never in milestone one. The contract puts it in milestone two." | 好主意。「明确一下，兑换功能从来不在第一阶段里，合同里写的是第二阶段。」
A: Exactly. Say it calmly, then {put it in writing}. {You've got this}. | 没错。语气平静地说，然后书面发一份。你可以的。
B: Thanks, Kevin. {Wish me luck}! | 谢谢你，Kevin。祝我好运吧！
* I understand your frustration. ... | 我理解你的不满。……（先认可情绪） | I understand your frustration. Let me check what went wrong. | 我理解你的不满，我查一下哪里出了问题。
* I'm afraid ... isn't possible, because ... | 恐怕……做不到，因为…… | I'm afraid Friday isn't possible, because the testnet is down. | 恐怕周五做不到，因为测试网挂了。
* What I can do is ... | 我能做的是…… | What I can do is fix the critical bug today and the rest on Monday. | 我能做的是今天先修严重的 bug，其他的周一再修。
* Let's meet halfway: ... | 我们各让一步：…… | Let's meet halfway: I'll add the feature, and we push the deadline by three days. | 我们各让一步：我加这个功能，截止日期往后推三天。
* Just to be clear, ... | 明确一下，…… | Just to be clear, the price doesn't include hosting. | 明确一下，这个价格不包括服务器费用。
! 对客户说「不」的四步模板，背熟：I understand your frustration. I'm afraid [tomorrow] isn't possible, because [the code needs a security review]. What I can do is [ship a simple version tomorrow and the full feature next Friday]. Does that work for you? 记住：坚定不等于强硬，每次说「不」都要附带一个「可以」。
#89 交付日：交接、验收和说再见 | 自由开发者 Mei 做完了会员积分 DApp「Bloom Rewards」。今天她和客户 Olivia 开交付会，确认交接清单和验收。
@ Olivia, Mei
B: Hi Olivia! {Big day}. The final version is live on mainnet. | 嗨 Olivia！今天是大日子。最终版本已经在主网上线了。
A: Woo! {Congrats to us}. So, what's included in the delivery? | 耶！恭喜我们。那这次交付都包括什么？
B: Three things: the source code, the deployed contracts, and the docs. Everything is in your GitHub org now. | 三样东西：源代码、部署好的合约和文档。现在都在你们的 GitHub 组织里了。
A: And the admin keys for the contracts? | 那合约的管理员密钥呢？
B: I'll transfer ownership to your multisig today. After that, I can't change anything. | 我今天会把所有权转给你们的多签钱包。转完之后，我就什么都改不了了。
A: Perfect. Our security team will {be happy to hear that}. | 太好了，我们安全团队听到会很高兴的。
B: Also, the admin panel is ready. Your team can add rewards without touching any code. | 另外，管理后台也好了。你们团队不用碰代码就能添加奖励。
~ 交接
A: So how do we do the handover? Our devs have never worked with Solidity. | 那我们怎么交接？我们的开发从来没写过 Solidity。
B: I planned a knowledge transfer in two parts. First, a training session for your ops team on the admin panel. | 我把技术交接分成了两部分。第一部分是给运营团队做一次管理后台的培训。
A: And the second part? | 第二部分呢？
B: A deep dive for your devs. I'll {walk them through} the code and record it. | 给你们开发的深入讲解。我会带他们过一遍代码，并且录下来。
A: Great. What happens if something breaks post-launch? | 很好。如果上线后出了问题怎么办？
B: You have a 30-day support period. Any bugs, I fix them for free. | 你们有 30 天的支持期。有任何 bug，我都免费修。
~ 验收和收尾
A: Sounds good. What do you need from me? | 听起来不错。你需要我做什么？
B: Just a formal acceptance by email. Once I have that, I'll send the final invoice. | 只要一封邮件做正式验收。收到之后，我就发尾款账单。
A: I'll send it today. Honestly, we're really satisfied. The team loves it. | 我今天就发。说真的，我们非常满意，团队都很喜欢。
B: {That means a lot}. Would you mind leaving a short review on my profile? | 这对我意义很大。你介意在我的主页上留一条简短的评价吗？
A: Of course. And we're already thinking about phase two. Would you be open to follow-on work? | 当然。我们已经在考虑第二期了。你愿意接后续的工作吗？
B: Definitely. Keep me in mind when the specs are ready. | 当然愿意。需求文档准备好了请想着我。
A: Will do. Thank you for everything, Mei. | 一定。谢谢你做的一切，Mei。
B: It was a pleasure working with you. If anything comes up, don't hesitate to reach out. | 和你合作非常愉快。有任何事，随时联系我。
A: {Likewise}. {Talk soon}! | 我也是。回头聊！
* What's included in ...? | ……都包括什么？ | What's included in the monthly retainer? | 包月服务都包括什么？
* I'll transfer ownership of ... to ... | 我会把……的所有权转给…… | I'll transfer ownership of the domain to your company account. | 我会把域名的所有权转到你们公司的账号上。
* Once I have ..., I'll ... | 收到……之后，我就…… | Once I have the logo files, I'll finish the landing page. | 收到 logo 文件之后，我就把落地页做完。
* Would you mind + -ing ...? | 你介意……吗？（礼貌请求） | Would you mind leaving a short testimonial for my website? | 你介意给我的网站写一条简短的推荐语吗？
* If anything comes up, don't hesitate to ... | 有任何事，随时…… | If anything comes up during the support period, don't hesitate to message me. | 支持期内有任何问题，随时给我发消息。
! 项目收尾邮件模板，背下来直接用：Hi Olivia, the final version is live, and I've completed the handover. The source code is in your GitHub, and I've transferred ownership of the contracts to your multisig. Your 30-day support period starts today. It was a pleasure working with you. If you need help with phase two, please keep me in mind, and don't hesitate to reach out anytime. Best, Mei.
#90 上播客聊独立开发 | Kevin 一边接自由职业的活，一边做了一个小 SaaS。独立开发播客的主持人 Nina 请他上节目聊聊经验。
@ Nina, Kevin
A: Welcome to the show, Kevin! For anyone who doesn't know you, what do you do? | 欢迎来到节目，Kevin！给还不认识你的听众介绍一下，你是做什么的？
B: {Thanks for having me}! I'm a freelance developer and an indie hacker. I build small tools for Web3 teams. | 谢谢邀请！我是自由开发者，也是独立开发者，给 Web3 团队做一些小工具。
A: And you're a solo founder, right? No cofounder, no investors? | 而且你是一个人创业，对吧？没有联合创始人，也没有投资人？
B: Right. I wanted to bootstrap. My freelance work pays the bills. | 对。我想自己出钱做，接外包的收入用来付账单。
A: Love it. So, what's the product? | 很棒。那产品是什么？
B: It's called GasNote. A small SaaS that sends you an alert when gas fees drop. | 叫 GasNote，一个小 SaaS，Gas 费降下来的时候给你发提醒。
~ 上线之前
A: How did you get your first users? | 你的第一批用户是怎么来的？
B: I built a landing page first, before any real code. Just one page and a waitlist. | 我先做了一个落地页，那时还没写正式的代码。就一个页面加一个候补名单。
A: Smart. How many people signed up? | 聪明。有多少人报名了？
B: About 400 in a month. Most came from my blog posts and my newsletter. | 一个月大概 400 人。大部分是从我的博客文章和邮件简报来的。
A: So you'd already started to build an audience. | 所以你那时已经开始积累受众了。
B: Yeah, slowly. I only had 200 followers last year. Now it's about 5,000. | 对，慢慢来的。去年我只有 200 个粉丝，现在大概 5000 个。
A: And your English? You said it used to {hold you back}. | 那你的英语呢？你说过它以前拖了你后腿。
B: It still does, a little! But writing in public forced me to improve. | 现在还是有一点！不过公开写东西逼着我进步了。
A: I think that's part of your personal brand now. | 我觉得这现在已经是你个人品牌的一部分了。
B: Ha, yeah. The honest Chinese dev {learning out loud}. | 哈，是的。一个边学边公开分享的老实中国程序员。
~ 上线和数字
A: So {walk us through} launch day. | 那跟我们讲讲上线那天的情况吧。
B: I emailed the waitlist and posted on X. We got 60 paying early adopters in the first week. | 我给候补名单发了邮件，又在 X 上发了帖子。第一周就有 60 个付费的早期用户。
A: Nice! Can you share some numbers? | 不错！能分享一些数字吗？
B: Sure. MRR is about 2,300 dollars now. Small, but it's real revenue. | 当然。现在月度经常性收入大约 2300 美元。不多，但是真实的收入。
A: What about churn? | 流失率呢？
B: Around 4% a month. People who leave usually say they don't trade enough. | 每月 4% 左右。离开的人一般说自己交易不够频繁。
A: Do you think you've found product-market fit? | 你觉得你找到产品市场契合了吗？
B: {Not yet}. But people complain when it goes down, which is a good sign! | 还没有。不过它一挂就有人抱怨，这是个好信号！
A: Ha! I love that. Any advice for devs who want to start? | 哈！我喜欢这个说法。对想开始的开发者有什么建议？
B: Start sharing before you feel ready. {Nobody cares about} your code. They care about your story. | 在你觉得准备好之前就开始分享。没人在乎你的代码，大家在乎的是你的故事。
* For anyone who doesn't know me, ... | 给还不认识我的朋友介绍一下，…… | For anyone who doesn't know me, I'm a full-stack dev based in Chengdu. | 给还不认识我的朋友介绍一下，我是一个在成都的全栈开发。
* I'm a ... by day and a ... at night. | 我白天是……，晚上是…… | I'm a backend engineer by day and an indie hacker at night. | 我白天是后端工程师，晚上是独立开发者。
* Most of them came from ... | 他们大部分是从……来的。 | Most of them came from one post on Reddit. | 他们大部分是从 Reddit 上的一个帖子来的。
* Small, but ... | 不多，但是…… | Small, but it's growing every month. | 不多，但每个月都在增长。
* Start ... before you feel ready. | 在你觉得准备好之前就开始…… | Start applying for remote jobs before you feel ready. | 在你觉得准备好之前就开始投远程工作吧。
! 播客或社交媒体自我介绍，背下来随时用：Hi, I'm Kevin. I'm a freelance developer by day and an indie hacker at night. I'm a solo founder, and I bootstrap everything. My product is a small SaaS called GasNote. I started with a landing page and a waitlist, wrote a blog post every week to build an audience, and now we have early adopters, real revenue and about 2,300 dollars in MRR. We haven't hit product-market fit yet, but we're getting closer.
`];
