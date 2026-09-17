**小范围上线 Command An Army，验证 GameMeta 的 Decision Guide 模式能否从 Horror 扩展到 Strategy 游戏。**

# GameMeta V1.1

## Command An Army Validation Release

**项目定位：**
GameMeta 第二个游戏接入实验

**核心目标：**

> 在不重构现有 GameMeta 架构的前提下，接入 Command An Army，通过“搜索入口 + 轻量决策工具”验证第二类游戏决策场景。

**本版本不是：**

* Multi-Game Engine 重构
* 游戏 Wiki
* 完整 Command An Army 数据库
* AI 游戏助手
* 大规模 SEO 内容农场

---

# 1. 产品战略

## 1.1 GameMeta 当前方向

GameMeta 不应该成为：

> “另一个游戏 Wiki”

而应该成为：

> **Decision Guides for Games**

帮助玩家解决：

```text
我现在应该做什么？
为什么刚才失败？
这个资源应该怎么分配？
这个选择有什么影响？
下一步应该检查什么？
```

当前 Halloween 验证的是：

> **Survival / Escape Decision**

Command An Army 验证：

> **Resource / Formation / Tactical Decision**

未来 Dawnwalker 可以验证：

> **Time / Quest / Choice Decision**

因此这次不是简单“增加一个游戏”，而是验证：

> **GameMeta 的决策产品是否具有跨游戏迁移能力。**

---

# 2. V1.1 成功标准

本版本只验证三个问题。

### Q1：搜索流量能不能进入 GameMeta？

主要观察：

```text
Google Impression
Google Click
CTR
Landing Page Engagement
```

### Q2：玩家会不会使用工具？

观察：

```text
Tool View
Tool Start
Tool Complete
```

### Q3：玩家是否愿意继续使用 GameMeta？

观察：

```text
Tool → Guide
Tool → Another Tool
Recommendation → Next Action
Return Visit
```

---

# 3. 产品范围

## P0：必须完成

### 游戏页面

* Command An Army Landing

### 搜索入口

* Codes

### Decision Tool

* Star Limit Calculator

### Decision Tool

* Why Did My Army Fail? Lite

### 数据可信度

* Evidence Level
* Last Verified

### Analytics

* 页面访问
* Tool 使用
* Code Copy
* Tool Complete

---

# 4. 明确不做

本版本禁止扩大范围：

```text
❌ GameSpec
❌ ToolSpec
❌ RuleSpec
❌ Generic Multi-Game Engine
❌ Source Registry
❌ Army Builder
❌ Unit Comparison
❌ 完整 Unit Database
❌ 完整 Tier List
❌ Patch Tracker
❌ AI Chat
❌ User Account
❌ Community
❌ Dawnwalker
❌ 大规模 SEO 内容矩阵
```

特别强调：

> **不要为了未来第三个游戏进行架构重写。**

---

# 5. 信息架构

建议新增：

```text
/games/command-an-army/
```

完整结构：

```text
GameMeta
│
├── Games
│   ├── Halloween
│   └── Command An Army
│
├── Tools
│
└── Guides
```

Command An Army：

```text
/games/command-an-army/

/games/command-an-army/codes/

/games/command-an-army/tools/star-limit/

/games/command-an-army/tools/why-did-my-army-fail/

/games/command-an-army/guides/star-limit/

/games/command-an-army/guides/how-to-redeem-codes/
```

V1.1 只需要这 **6 个页面**。

---

# 6. 首页定位调整

当前 GameMeta 的整体设计无需推翻。

只做轻量调整。

原有定位如果是：

> Decision Guides for Asymmetrical Horror Games

建议升级为：

> **Decision Guides for Games**

副标题：

> **Tools that help you decide what to do next.**

这样 Halloween 和 Command An Army 可以同时存在。

---

# 7. GameMeta 首页

建议结构：

```text
GAME META

Decision Guides for Games

Tools that help you decide
what to do next.

[ Explore Games ]

────────────────────

Featured Games

Halloween
Asymmetrical Horror

[Explore]

Command An Army
Strategy / Tactical

[Explore]

────────────────────

Decision Tools

Decide
Compare
Plan
Diagnose
```

不要首页变成：

```text
Games
Games
Games
Games
```

也不要出现：

> “1000+ Games”

保持产品感。

---

# 8. Command An Army Landing Page

URL：

```text
/games/command-an-army/
```

## Hero

```text
Command An Army

Decision Guides & Tools

Build smarter armies.
Understand what went wrong.
Make your next move with evidence.

[ Star Limit Calculator ]

[ Why Did My Army Fail? ]
```

---

## 第二部分：Codes

```text
Command An Army Codes

Find currently reported codes
and check their evidence status.

[ View Codes ]
```

---

## 第三部分：Decision Tools

```text
Decision Tools

Star Limit Calculator
Check whether your army fits the current limit.

Why Did My Army Fail?
A quick checklist to identify what to check next.
```

---

## 第四部分：Guides

```text
Quick Guides

Star Limit
Formations
Commands
Codes
```

V1.1 不需要大量文章。

---

# 9. Codes 页面

URL：

```text
/games/command-an-army/codes/
```

这是**SEO Acquisition Page**，不是 GameMeta 核心产品。

但不能简单复制其他网站的 Codes List。

---

# 10. Codes 页面数据结构

每个 Code 至少：

```text
Code
Reward
Status
Evidence
Last Verified
```

例如：

```text
SORRY

Reward
1,000 Gems

Status
Reported Active

Evidence
Multiple community reports

Last Verified
Sep 17, 2026
```

---

# 11. Evidence Level

建议只用 4 个等级。

### Verified

GameMeta 自己实际验证。

### Corroborated

多个独立来源一致。

### Reported

社区/第三方报告，但尚未独立验证。

### Unknown

证据不足。

---

## 不允许：

```text
Working
100% Active
Guaranteed
```

除非有对应证据。

---

# 12. Codes 页的差异化

当前公开代码信息存在不同站点之间的不一致，因此：

> **Code verification 本身就是 GameMeta 的差异化。**

页面可以显示：

```text
Active
Reported Active
Expired
Unknown
```

而不是简单：

```text
ACTIVE
ACTIVE
ACTIVE
```

---

# 13. Code Decision Card

Codes 页面增加一个极轻量功能：

## What Should I Redeem First?

不是 Tier List。

而是根据**确认的奖励信息**提供简单判断。

例如：

```text
If you can redeem only one:

Highest confirmed reward
→ CODE XXXXX
```

如果没有足够数据：

```text
No reliable priority can be determined.

Redeem all currently reported active codes
when possible.
```

**禁止猜测。**

---

# 14. Code 页面底部 CTA

这是从 SEO → Decision Tool 的关键桥梁。

```text
Got your rewards?

Now check your army.

[ Check Your Star Limit → ]
```

形成：

```text
Google
 ↓
Codes
 ↓
GameMeta
 ↓
Star Limit Calculator
```

---

# 15. Star Limit Calculator

这是 V1.1 唯一正式 Calculator。

URL：

```text
/games/command-an-army/tools/star-limit/
```

---

# 16. Calculator 核心原则

它只做：

> **确定性计算**

不判断：

* 哪个单位最强
* 哪个阵容最好
* 谁会赢
* DPS
* Meta

只判断：

> **当前选择是否超过 Star Limit。**

---

# 17. Calculator 输入

```text
Star Limit

[ 10 ]

Unit 1
Stars [ 3 ]

Unit 2
Stars [ 2 ]

Unit 3
Stars [ 3 ]

Unit 4
Stars [ 2 ]
```

动态增加：

```text
+ Add Unit
```

---

# 18. Calculator 输出

```text
10 / 10

VALID

Your selected units fit
within the entered Star Limit.
```

如果超出：

```text
11 / 10

OVER LIMIT

Your army exceeds the limit
by 1 Star.

Remove at least 1 Star.
```

---

# 19. 不依赖存疑单位数据库

V1.1 不建立 Unit Database。

用户自己输入：

```text
Unit name
Star value
```

因此：

> **Calculator 本身不依赖网上单位数值是否正确。**

这解决了上一版最大的风险。

---

# 20. Star Limit 数据可信度

如果当前游戏的 Star Limit 数值已经被可靠验证：

```text
Current Star Limit: X

Verified
Last checked: YYYY-MM-DD
```

如果没有：

```text
Reported Star Limit: X

Evidence:
Community reports

This value may change.
```

不要伪装成官方数据。

---

# 21. Calculator 页面解释区

结果下面：

```text
How it works

The calculator adds the Star value
of each selected unit and compares
the total with your entered limit.

Total Stars ≤ Star Limit
→ Valid

Total Stars > Star Limit
→ Over Limit
```

这让工具具有可解释性。

---

# 22. Why Did My Army Fail?

URL：

```text
/games/command-an-army/tools/why-did-my-army-fail/
```

名称建议不要叫：

> AI Diagnosis

也不要：

> Battle Analyzer

而是：

> **Why Did My Army Fail?**

副标题：

> **A quick checklist to identify what to check next.**

---

# 23. 工具定位

必须明确：

> This tool cannot analyze your actual battle data.

因此它不是：

```text
战斗日志分析
```

而是：

```text
Structured self-diagnosis
```

---

# 24. V1.1 只做 5 个问题

## Q1

### Did your army exceed the Star Limit?

```text
Yes
No
Not sure
```

Yes：

> Check your army cost first.

Not sure：

> Enter your units into the Star Limit Calculator.

---

# 25. Q2

### Did your frontline collapse early?

```text
Yes
No
Not sure
```

Yes：

> **Next check: Frontline coverage**

解释：

> Your first check should be whether your formation has enough frontline coverage for the situation.

不是：

> “Your formation is wrong.”

---

# 26. Q3

### Did you lose the objective?

```text
Yes
No
Not sure
```

Yes：

> **Next check: Objective control**

---

# 27. Q4

### Did your army struggle to reach or engage the enemy?

```text
Yes
No
Not sure
```

Yes：

> **Next check: Formation and command usage**

---

# 28. Q5

### Are you still unsure what caused the loss?

结果：

> **Insufficient information**

解释：

> GameMeta cannot determine the cause from the available information.

然后：

```text
[ Review Star Limit ]

[ Read Formation Guide ]
```

---

# 29. Diagnosis 输出格式

不要输出：

> Your problem is X.

而是：

```text
NEXT CHECK

Formation coverage

Why?

You reported that your frontline
collapsed early.

Check:
• frontline coverage
• formation position
• command timing

[ Read Formation Guide ]
```

这样避免“万能鸡汤”。

---

# 30. Diagnosis 规则设计

采用简单 Rule Tree：

```text
IF over_limit
→ Star Limit

ELSE IF frontline_collapsed
→ Frontline / Formation

ELSE IF objective_lost
→ Objective Control

ELSE IF engagement_problem
→ Formation / Command

ELSE
→ Insufficient Information
```

规则数量控制在：

> **5–8 条以内。**

不要开发复杂规则系统。

---

# 31. 为什么不做 Army Builder

因为 Army Builder 需要：

```text
Unit
Stars
Role
Stats
Formation
Compatibility
Meta
```

其中大量数据目前缺乏可靠验证。

因此：

> **Army Builder 延期。**

未来如果数据基础成熟，再做。

---

# 32. 为什么不做 Unit Comparison

同样原因。

如果：

```text
Attack = ?
Defense = ?
Mobility = ?
Cost = ?
```

数据来源不可靠，Comparison 得出的结果就不可靠。

所以：

> **Unit Comparison 延期。**

---

# 33. 数据模型

V1.1 不做通用 Schema。

只需要最简单的数据文件。

建议：

```text
src/data/games/command-an-army/
```

例如：

```text
game.ts
codes.ts
rules.ts
sources.ts
```

或者根据当前项目结构放置。

**以现有 GameMeta 代码结构为准，不强行重构。**

---

# 34. 最小 Code Data

```json
{
  "code": "XXXX",
  "reward": "500 Gems",
  "status": "reported_active",
  "evidenceLevel": "reported",
  "lastVerified": "2026-09-17",
  "sources": []
}
```

---

# 35. 最小 Rule Data

```json
{
  "id": "star-limit",
  "description": "Total selected stars must not exceed the entered limit.",
  "evidenceLevel": "verified"
}
```

注意：

这只是**数据**，不是通用 RuleSpec。

---

# 36. Analytics

V1.1 不要添加大量事件。

只增加：

```text
game_view

codes_view
code_copy

tool_view
tool_start
tool_complete

diagnosis_start
diagnosis_complete

next_action_click
```

---

# 37. 推荐事件属性

例如：

```json
{
  "game": "command-an-army",
  "tool": "star-limit",
  "result": "valid"
}
```

Diagnosis：

```json
{
  "game": "command-an-army",
  "result": "formation_check"
}
```

不要记录不必要的用户个人信息。

---

# 38. SEO 页面策略

第一期只做：

| 页面                   | SEO作用          | 产品作用        |
| -------------------- | -------------- | ----------- |
| Command An Army      | 核心入口           | 游戏介绍        |
| Codes                | 高意图入口          | Acquisition |
| Star Limit           | Tool SEO       | 核心产品        |
| Why Did My Army Fail | Decision SEO   | 产品验证        |
| Star Limit Guide     | Supporting SEO | 教育          |
| How to Redeem Codes  | Supporting SEO | 新手入口        |

---

# 39. SEO 内容原则

不要大量生成：

```text
Command An Army Unit #1
Command An Army Unit #2
Command An Army Unit #3
...
```

也不要批量制造几十篇“AI SEO”。

每个页面必须有明确搜索意图。

---

# 40. Internal Linking

核心链路：

```text
Codes
 ↓
Star Limit Calculator
```

```text
Star Limit Guide
 ↓
Star Limit Calculator
```

```text
Command An Army
 ↓
Why Did My Army Fail?
```

```text
Why Did My Army Fail?
 ↓
Formation Guide
 ↓
Star Limit Calculator
```

形成：

> **Search → Understand → Decide → Act**

---

# 41. Mobile UX

Command An Army 的 Tool 主要考虑移动端。

Calculator：

```text
Star Limit
      ↓
Unit inputs
      ↓
Result
```

不要使用宽表格。

Diagnosis：

```text
Question
      ↓
3 buttons
      ↓
Next Check
```

一屏一个问题。

---

# 42. Tool UX 原则

所有工具统一：

### Step 1

Input

### Step 2

Evaluate

### Step 3

Result

### Step 4

Why

### Step 5

Next Action

例如：

```text
INPUT
 ↓
CHECK
 ↓
RESULT
 ↓
WHY
 ↓
NEXT
```

这会和 GameMeta 当前产品理念保持一致。

---

# 43. Evidence UI

数据旁边显示：

```text
Verified
```

或者：

```text
Reported
```

点击/hover：

```text
Evidence

Source:
Community report

Last checked:
Sep 17, 2026
```

不要把 Evidence 做成非常抢眼的 Badge。

它是信任层，不应该抢主内容。

---

# 44. SEO Structured Data

沿用现有 GameMeta SEO 架构。

Command An Army：

```text
Organization
WebSite
BreadcrumbList
```

Tool 页面可以根据实际内容加入：

```text
WebApplication
```

或者适合的结构化数据。

**不要为了 SEO 强行添加不存在的 Schema。**

---

# 45. Canonical / Sitemap

必须确保：

```text
/games/command-an-army/
```

及所有正式 Tool 页面：

* canonical 正确
* sitemap 自动收录
* robots 正确
* internal link 可发现

---

# 46. 页面状态

Command An Army：

```text
Live
```

Dawnwalker：

```text
Coming Later
```

不要现在加入 Dawnwalker 实际页面。

最多保留：

```text
More games coming later.
```

---

# 47. 开发策略

Kimi Code 不应该：

> “重构 GameMeta。”

而应该：

> **在现有架构上增量开发。**

第一步：

```text
Inspect existing GameMeta architecture
```

第二步：

```text
Identify current game/page/content/tool patterns
```

第三步：

```text
Reuse existing components
```

第四步：

```text
Add Command An Army
```

第五步：

```text
Add two tools
```

---

# 48. 开发顺序

严格按照：

### Sprint 1

Command An Army Landing

↓

Codes

↓

SEO

---

### Sprint 2

Star Limit Calculator

↓

Analytics

↓

Mobile QA

---

### Sprint 3

Why Did My Army Fail?

↓

Analytics

↓

Mobile QA

---

### Sprint 4

Production QA

↓

Deploy

↓

Search Console monitoring

---

# 49. Sprint 1 DoD

必须：

* [ ] Command An Army 页面上线
* [ ] Codes 页面上线
* [ ] Code status/evidence 正确
* [ ] Code copy 正常
* [ ] Mobile responsive
* [ ] Desktop responsive
* [ ] SEO metadata
* [ ] Canonical
* [ ] Sitemap
* [ ] Internal links
* [ ] No fabricated code data

---

# 50. Sprint 2 DoD

Star Limit Calculator：

* [ ] 输入 Star Limit
* [ ] 添加单位
* [ ] 修改 Star
* [ ] 删除单位
* [ ] 自动计算
* [ ] Valid
* [ ] Over Limit
* [ ] Remaining
* [ ] Explanation
* [ ] Reset
* [ ] Mobile usable
* [ ] Analytics

---

# 51. Sprint 3 DoD

Diagnosis：

* [ ] 5 个问题
* [ ] Yes / No / Not Sure
* [ ] Deterministic rule
* [ ] Next Check
* [ ] Explanation
* [ ] Next Action
* [ ] Insufficient Information
* [ ] Analytics
* [ ] Mobile usable

---

# 52. Sprint 4 DoD

必须达到：

```text
astro check = 0 errors

build = pass

All Command An Army routes = 200

No console errors

Mobile:
320px
375px
390px
430px

Desktop:
1280px
1440px
```

同时验证：

```text
Code Copy
Calculator
Diagnosis
Analytics
SEO
Sitemap
Canonical
```

---

# 53. 14 天实验周期

上线后先不要继续开发。

观察：

## Acquisition

```text
Command An Army impressions
Command An Army clicks
CTR
```

---

## Codes

```text
codes_view
code_copy
```

计算：

```text
Code Copy Rate
=
code_copy / codes_view
```

---

## Calculator

```text
tool_view
tool_start
tool_complete
```

计算：

```text
Start Rate
=
tool_start / tool_view

Completion Rate
=
tool_complete / tool_start
```

---

## Diagnosis

同样：

```text
Start Rate
Completion Rate
```

---

# 54. Go / No-Go

14 天以后按照三个方向判断。

## A：Search + Tool 都有信号

例如：

```text
Search ↑
Tool Start ↑
Tool Completion ↑
```

说明：

> Command An Army 值得继续。

下一步才考虑：

* Army Builder
* Unit Comparison
* Advanced Diagnosis

---

## B：Search 有，但 Tool 弱

例如：

```text
Search ↑
Codes ↑
Tool usage ↓
```

说明：

> 搜索需求存在，但目前 Tool 没有解决用户需求。

下一步优先：

* 改 Tool
* 改 CTA
* 改搜索入口
* 增加更贴近搜索意图的内容

而不是立刻做更多工具。

---

## C：Search 和 Tool 都弱

则：

> 暂停 Command An Army 扩展。

保留已有页面，继续观察，不投入大型架构。

---

# 55. Schema 抽象的触发条件

这是本版本一个非常重要的 Gate。

**不是开发完成就抽象。**

必须至少满足：

```text
Halloween
+
Command An Army
+
第三个真实游戏
```

并且三个游戏出现：

```text
重复的数据结构
重复的 Tool pattern
重复的 Decision pattern
```

之后才考虑：

```text
GameSpec
ToolSpec
RuleSpec
```

这样抽象出来的东西才是经过实际案例验证的。

---

# 56. 第二阶段路线

如果 V1.1 成功：

## V1.2

Command An Army：

```text
Army Builder
Unit Comparison
Advanced Diagnosis
```

---

## V1.3

第三个游戏：

> The Blood of Dawnwalker

验证：

```text
Time Decision
Quest Decision
Choice Decision
```

---

## V2

如果三个游戏都证明：

```text
Search
 ↓
Decision Tool
 ↓
Completion
 ↓
Return
```

这时再正式做：

> **GameMeta Decision Engine**

---

# 57. 最终产品演进路线

```text
现在

GameMeta
├── Halloween
└── Command An Army
        │
        ├── Codes
        ├── Star Limit
        └── Failure Check


验证成功


GameMeta
├── Halloween
├── Command An Army
└── Dawnwalker
        │
        ├── Survival
        ├── Tactical
        └── Choice


三个案例验证成功


GameMeta Decision Engine
        │
        ├── Decision
        ├── Diagnosis
        ├── Calculator
        ├── Builder
        ├── Comparison
        └── Planner
```

---

# 58. 给 Kimi Code 的开发总指令

这一段可以直接作为开发任务的核心约束：

> **GameMeta V1.1 is a validation release, not an architecture rewrite.**
>
> Add Command An Army as the second game while preserving the existing GameMeta architecture, design system, analytics approach, SEO implementation, and deterministic decision philosophy.
>
> Do not introduce a generic Multi-Game Engine, GameSpec, ToolSpec, RuleSpec, Source Registry, CMS redesign, AI chat, Army Builder, Unit Comparison, or large SEO content matrix in this release.
>
> The release has four primary product surfaces:
>
> 1. Command An Army landing page
> 2. Command An Army Codes page
> 3. Star Limit Calculator
> 4. Why Did My Army Fail? Lite
>
> The calculator must use deterministic arithmetic only and must not depend on unverified unit statistics.
>
> The diagnosis tool must be a small deterministic decision tree with approximately 5 questions and must explicitly return “Insufficient information” when the available input does not support a reliable conclusion.
>
> Do not fabricate game facts, unit statistics, code status, rewards, or rules.
>
> Every externally sourced factual data point must expose an evidence level and last-verified date where applicable.
>
> Reuse existing GameMeta components whenever possible. Extend rather than rewrite.
>
> Optimize all new tools for mobile-first interaction.
>
> The primary purpose of this release is measurement: determine whether Command An Army search traffic enters GameMeta and whether users actually complete and interact with the decision tools.

---

# 59. 最终版本的核心取舍

这次方案真正的核心不是“少做几个页面”，而是把产品实验变得非常清晰：

```text
                  GameMeta
                     │
            ┌────────┴────────┐
            │                 │
        Halloween       Command An Army
            │                 │
       Survival           Strategy
            │                 │
       Decision            Decision
                            │
                 ┌──────────┼──────────┐
                 │          │          │
               Codes    Calculator   Diagnosis
                 │          │          │
                 └──────────┴──────────┘
                            │
                         Measure
                            │
                     Keep / Iterate
```

**这版我认为可以直接进入开发。**

尤其是这次不要再让 Kimi Code 自行发挥“顺手把架构优化一下”。**架构不重写、数据不瞎补、工具不扩张、先上线再用真实数据决定下一步**，应该成为 V1.1 的四条硬约束。
