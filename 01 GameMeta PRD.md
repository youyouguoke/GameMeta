# GameMeta.org

## Asymmetrical Horror Decision Guides

**PRD Version:** v0.2
**Domain:** GameMeta.org
**首个验证游戏:** Halloween: The Game
**首个 MVP:** Escape Decision Tool
**Status:** Ready for Development

---

# 1. Product Definition

## 1.1 产品定位

GameMeta.org 不是：

* 游戏 Wiki
* 游戏新闻站
* 攻略文章农场
* Build Database
* 泛游戏资讯站
* AI Chatbot

GameMeta.org 是：

> **Decision Guides for Asymmetrical Horror Games**

帮助玩家在具体游戏场景中回答：

> **“现在这种情况，我下一步应该怎么做？”**

核心产品不是告诉玩家“游戏里有什么”，而是将：

**Game State → Decision → Reason → Next Action**

转化成可执行的决策工具。

---

# 2. Brand & Domain Strategy

## 2.1 Domain

**GameMeta.org**

域名本身不绑定某一款游戏，因此允许产品从：

> Halloween: The Game

逐步扩展到：

> Asymmetrical Horror Games

---

## 2.2 Brand Positioning

### Brand

**GameMeta**

### Category

**Asymmetrical Horror Decision Guides**

### Tagline

推荐：

> **Know the situation. Make the right move.**

备选：

> **Turn game situations into better decisions.**

---

## 2.3 首个内容集群

### Game

Halloween: The Game

### Cluster

Escape / Survival Decisions

### MVP

**Which Escape Should You Use?**

URL：

`/games/halloween-the-game/escape-decision/`

不建议继续使用：

`/escape-decision/`

原因：

未来需要支持：

```text
GameMeta.org
│
├── Games
│   ├── Halloween: The Game
│   │   ├── Escape Decision
│   │   ├── Escape Failure Diagnosis
│   │   └── Halloween vs DBD
│   │
│   ├── Dead by Daylight
│   │   └── ...
│   │
│   └── Other Asymmetrical Horror Games
│
├── Decision Tools
│
└── Guides
```

---

# 3. Product Vision

传统攻略：

> “这里有 5 个逃生点。”

GameMeta：

> “你已经找到哪些逃生点？手里有什么？当前状态怎样？根据这些信息，现在应该优先考虑哪个？”

因此产品核心差异：

| Traditional Guide  | GameMeta                   |
| ------------------ | -------------------------- |
| What exists?       | What should I do now?      |
| Route list         | Decision                   |
| Static article     | Interactive tool           |
| Memorize mechanics | Input current situation    |
| Generic advice     | Explainable recommendation |
| SEO article        | Decision utility           |

---

# 4. MVP Goal

MVP 不追求：

* 覆盖整个 Halloween 游戏
* 建立完整 Wiki
* 大量文章
* AI Chat
* 实时游戏识别
* 游戏数据 API

MVP 只验证一个核心假设：

> **玩家是否愿意输入当前游戏状态，并使用工具获得一个明确的下一步决策？**

---

# 5. MVP Product

## Escape Decision Tool

页面：

`/games/halloween-the-game/escape-decision/`

Title：

**Halloween: The Game Escape Decision Tool — Which Escape Should You Use?**

H1：

**Which Escape Should You Use?**

Hero：

> Not sure which escape to use?
> Tell us what you've found and what you have. We'll help you decide what to do next.

CTA：

**Start Decision**

---

# 6. Target User

主要用户：

### User A — New Player

不知道不同 Escape 怎么使用。

### User B — Returning Player

知道基本机制，但不确定当前应该选择哪条路线。

### User C — DBD Player

习惯了传统非对称恐怖游戏逻辑，需要理解 Halloween 的不同逃生机制。

### User D — During-Match Decision Seeker

已经进入游戏，希望快速判断：

> “我现在应该继续这个 Escape，还是换路线？”

---

# 7. Core User Flow

```text
Landing
   ↓
Start Decision
   ↓
Q1. What have you discovered?
   ↓
Q2. What useful items do you have?
   ↓
Q3. What is your current progress?
   ↓
Q4. What is Michael's current situation?
   ↓
Q5. What is your team situation?
   ↓
Decision Engine
   ↓
Result
   ↓
Recommendation
   ↓
Why
   ↓
What you're missing
   ↓
Do this next
   ↓
Alternative
```

---

# 8. Questions

## Q1 — Escape Locations

用户可以选择：

* Storm Cellar
* Sedan
* Police Wagon
* Outer Gate
* Police Car
* Not sure
* None yet

必须允许多选。

---

## Q2 — Useful Items

只显示已经经过证据确认的物品。

例如：

* Escape Key
* Bolt Cutters
* Repair Kit
* Gas Can
* Sedan Keys
* Fuse

### 数据原则

如果某项机制没有可靠来源：

```text
status = unknown
```

而不是：

```text
status = false
```

工具不能把“未知”当成“不存在”。

---

# 9. Q3 — Current Progress

选项：

### Ready

主要条件已经具备。

### Almost Ready

只缺少一个关键条件。

### Missing Multiple Requirements

还有多个条件没有满足。

### Not Started

还没有开始准备。

---

# 10. Q4 — Michael Situation

这是**用户主观输入**，不是系统检测。

选项：

* Haven't seen him
* Far away
* Nearby
* Actively chasing me
* Not sure

页面必须明确：

> This is based on your current observation, not live game data.

禁止表现成：

> Michael is 40 meters away.

---

# 11. Q5 — Team Situation

* I'm alone
* Teammates nearby
* Most teammates nearby
* Trying to help Residents
* Not sure

同样：

**Unknown ≠ No**

---

# 12. Escape Data Model

Escape 数据必须和 UI、Decision Engine 分离。

建议：

```text
src/data/games/halloween/escapes/
```

文件：

```text
routes.json
requirements.json
patch-status.json
evidence.json
```

---

# 13. Escape Schema

```json
{
  "id": "storm-cellar",
  "name": "Storm Cellar",

  "requirements": {
    "all": [],
    "any": []
  },

  "conditionalSteps": [],

  "states": [],

  "recommendedWhen": [],

  "avoidWhen": [],

  "alternatives": [],

  "evidence": [],

  "sourceVersion": "1.0.2",
  "lastVerified": "YYYY-MM-DD",
  "status": "verified"
}
```

---

# 14. Evidence Model

每个游戏机制必须拥有证据等级。

## E1 — Official

官方游戏 / Steam / Patch Notes。

最高可信级别。

## E2 — Multiple Gameplay References

多个可靠攻略 / Gameplay Reference 相互验证。

## E3 — Single Gameplay Reference

只有一个可靠公开来源。

## E4 — Community Observation

社区经验。

不能作为关键 Decision Rule 的唯一依据。

---

# 15. Evidence Boundary

目前确认的 Escape 事实需要与 Decision Rule 分开。

## Storm Cellar

公开资料用于验证其 Escape 机制与所需条件。

工具只使用已确认条件。

不能直接硬编码：

> 一定先做 A，再做 B，再做 C。

除非来源明确支持这一流程。

---

## Sedan

涉及：

* Repair Kit
* Gas Can
* Sedan Keys

同时：

**Vehicle Ready 是状态，而不是永久状态。**

---

## Outer Gate

涉及：

* Fuse
* Escape Key / Bolt Cutters
* 当前入口状态

不要假设所有局内状态永远相同。

---

## Police Wagon

工具使用：

```text
Phone Available
        ↓
Police Call Progress
        ↓
Police Response
        ↓
Wagon Available
```

不硬编码未经充分验证的：

* 精确次数
* 精确时间
* 固定刷新位置

---

## Police Car

作为条件型 Escape。

不把它默认定义为：

> 最佳逃生路线

---

# 16. Decision Engine

## 16.1 禁止隐藏分数

不要使用：

```text
Storm Cellar = +3
Sedan = +2
Police Wagon = +1
```

也不要输出：

> 83% success chance

除非未来拥有足够的真实 Match Data。

---

# 17. Decision Logic

采用：

## Eligibility Filter + Priority Rules

而不是：

## Numerical Scoring

流程：

```text
User Input
   ↓
Determine Known / Unknown
   ↓
Check Requirements
   ↓
Determine Eligible Routes
   ↓
Apply Priority Rules
   ↓
Generate Recommendation
   ↓
Explain Decision
```

---

# 18. Result Types

只允许四类：

### Recommended

当前输入下符合条件，并满足优先级规则。

### Both Viable

两个方案都满足条件，无法用可靠证据区分。

### Not Ready

存在明确缺失条件。

### Insufficient Information

信息不足，不能可靠判断。

---

# 19. Critical Trust Rule

如果用户选择：

> Not sure

不能自动转换为：

> No

例如：

```text
Fuse = unknown
```

不能执行：

```text
Fuse = false
```

必须保留：

```text
unknown
```

---

# 20. Worst Case

如果：

```text
Escape = unknown
Items = unknown
Progress = unknown
Michael = unknown
Team = unknown
```

结果：

> **We don't have enough information yet.**

并提供：

> Start by checking which Escape locations you have discovered.

不能强行推荐一个 Escape。

---

# 21. Result Page

结果页面结构：

```text
┌──────────────────────────────┐
│ YOUR RECOMMENDATION          │
│                              │
│ Storm Cellar                 │
│                              │
│ Recommended                  │
└──────────────────────────────┘

Why

What you're missing

Do this next

If Michael shows up

Alternative

Evidence
```

---

# 22. Recommendation

例如：

### Recommended

**Storm Cellar**

### Why

> You have already discovered this escape and the information you've entered indicates that its known requirements are currently satisfied.

### Do this next

> Check the current escape state before committing.

### Alternative

> Sedan — viable if its required items are already available.

注意：

禁止输出未经证据支持的：

* “最快”
* “最安全”
* “成功率最高”
* “一定能逃”

---

# 23. Explanation Engine

每个 Recommendation 必须可以回答三个问题：

### Why?

为什么推荐？

### Missing?

还缺什么？

### Next?

下一步做什么？

如果无法解释：

> 不输出 Recommendation。

---

# 24. Decision Rules

规则使用可审计 ID。

例如：

```json
{
  "ruleId": "ESCAPE-REQ-001",
  "description": "Route requires all verified required items.",
  "empiricalValidation": false
}
```

规则必须说明：

* ruleId
* description
* evidence
* empiricalValidation

---

# 25. Trust Disclosure

工具结果附近显示：

> **How this works**
>
> Recommendations are based on documented escape requirements and the information you provide. The decision logic is deterministic and has not yet been validated against a large dataset of real matches. Game mechanics may change with future patches.

这不是降低产品可信度。

相反，它明确告诉用户：

**哪些是事实，哪些是工具判断。**

---

# 26. 25+ Test Cases

正式上线前至少建立：

## Route Tests

每个 Escape 至少测试：

* 唯一可用
* 唯一不可用
* 条件满足
* 条件缺失
* 多路线同时满足

## Unknown Tests

测试：

* Unknown Escape
* Unknown Item
* Unknown Progress
* Unknown Michael
* Unknown Team
* 全部 Unknown

## Conflict Tests

例如：

```text
Route discovered
+
Requirement unknown
```

不能直接判定为可用。

---

# 27. Minimum Test Matrix

至少：

```text
5 Routes × multiple states
+
Unknown cases
+
Multiple viable routes
+
Contradictory inputs
+
No-input case
```

目标：

**≥25 automated decision cases**

---

# 28. Automated Test Example

```text
Case 01
Input:
Storm Cellar discovered
Required condition satisfied

Expected:
Recommended = Storm Cellar
```

```text
Case 02
Input:
Sedan discovered
Repair Kit missing
Gas Can available
Keys available

Expected:
Not Ready
```

```text
Case 03
Input:
All escape information unknown

Expected:
Insufficient Information
```

```text
Case 04
Input:
Storm Cellar + Sedan both viable

Expected:
Both Viable
```

---

# 29. UI / UX Direction

GameMeta 不采用传统 Wiki UI。

视觉目标：

> **Game Utility / Tactical Decision Tool**

而不是：

> Wikipedia / Blog / Fandom

---

# 30. Homepage

Hero：

**Make Better Decisions In-Game**

Subheadline：

> Interactive decision guides for asymmetrical horror games.

首个 Game Card：

**Halloween: The Game**

描述：

> Escape decisions, failure diagnosis, and practical game intelligence.

CTA：

**Explore Decisions**

---

# 31. Halloween Game Page

URL：

`/games/halloween-the-game/`

结构：

```text
Game Header
↓
Decision Tools
↓
Featured Tool
↓
Escape Guides
↓
Patch Status
↓
Latest Verified Changes
```

Featured：

**Escape Decision Tool**

大卡片：

> Which Escape Should You Use?

CTA：

**Start Decision**

---

# 32. Tool UI

第一屏只做一件事：

> **Which Escape Should You Use?**

下面：

> Answer 5 quick questions.

Progress：

```text
1 / 5
```

选项采用大尺寸 Button / Card。

---

# 33. Interaction Principle

用户不应该：

* 阅读长文章
* 先理解复杂机制
* 填写大量信息

目标：

**30–60 秒完成一次决策。**

---

# 34. Result UX

Recommendation 必须成为视觉焦点。

顺序：

```text
Recommendation
↓
Why
↓
Missing
↓
Next Step
↓
Alternative
↓
Evidence
```

不要把 Evidence 放在最上面阻碍决策。

但必须容易访问。

---

# 35. Mobile First

最低要求：

* 44px+ touch target
* 单手操作
* 大字号
* 清晰 progress
* Back
* Restart

避免：

* 大量表格
* 小字号 Wiki 内容
* 复杂 sidebar
* 多层 dropdown

---

# 36. SEO Structure

## Main Tool

URL：

`/games/halloween-the-game/escape-decision/`

Title：

**Halloween: The Game Escape Decision Tool — Which Escape Should You Use?**

H1：

**Which Escape Should You Use?**

Meta：

> Not sure which escape to use in Halloween: The Game? Enter your current situation and get an explainable recommendation, missing requirements, and your next move.

---

# 37. Supporting SEO Content

Tool 下方增加可抓取正文：

## How the Escape Decision Tool Works

解释：

* 用户输入什么
* 工具如何判断
* 什么是 Known / Unknown
* 为什么不会假装知道实时游戏状态

---

## Verified Escape Facts

展示已经验证的 Escape information。

---

## Why Escape Plans Change

解释：

* requirements
* current state
* player information
* patch changes

---

## Patch Status

显示：

```text
Last verified
Patch version
Changed mechanics
```

---

# 38. Internal Linking

```text
GameMeta
   ↓
Halloween: The Game
   ↓
Escape Decision
   ├── Escape Routes
   ├── Escape Failure Diagnosis
   ├── Challenges
   └── Comparison with DBD
```

未来：

```text
Halloween
   ↓
Asymmetrical Horror
   ↓
DBD
   ↓
Other Games
```

---

# 39. Structured Data

只使用页面实际存在且可见的信息。

基础：

* Organization
* WebSite
* BreadcrumbList

Tool：

如果页面实际提供符合条件的 HowTo / FAQ 内容，再添加对应 Schema。

禁止为了 SEO 添加虚假 FAQ。

---

# 40. Analytics

事件：

```text
escape_tool_view
escape_tool_start
escape_question_answered
escape_result_view
escape_recommendation_clicked
escape_alternative_clicked
escape_restart
escape_source_clicked
escape_insufficient_information
escape_both_viable
escape_input_conflict
```

不收集：

* Steam ID
* IP
* 用户账号
* PII

---

# 41. Core Metrics

## Primary

### Tool Completion Rate

```text
result_view / tool_start
```

### Recommendation Interaction

用户是否继续点击：

* Recommendation
* Alternative
* Source

---

## Secondary

* Start Rate
* Question Drop-off
* Restart Rate
* Insufficient Information Rate
* Search → Tool Entry
* Tool → Other Guide

---

# 42. Important Interpretation Rule

MVP 初期流量不足时：

**不对统计数据做过度解释。**

例如：

100 个用户中 62 个完成：

不能直接宣布：

> “62% 玩家认可这个工具。”

只能记录：

> 62% of observed sessions reached a result.

---

# 43. Patch-Aware Architecture

Patch 更新流程：

```text
Official Patch
      ↓
Identify Changed Mechanics
      ↓
Update Fact Layer
      ↓
Run Tests
      ↓
Review Affected Rules
      ↓
Update Content
      ↓
Publish
```

---

# 44. Data / Logic Separation

严格分成：

```text
FACT LAYER
    ↓
VERIFIED MECHANICS
    ↓
DECISION RULES
    ↓
DECISION ENGINE
    ↓
UI
```

这样未来更新 Patch 时：

**修改数据，而不是修改 UI。**

---

# 45. Technical Architecture

推荐：

```text
Astro
+
Tailwind
+
Static JSON
+
Deterministic TypeScript Decision Engine
```

目录：

```text
src/
├── data/
│   └── games/
│       └── halloween/
│           └── escapes/
│
├── lib/
│   └── decision/
│       └── escape/
│           ├── types.ts
│           ├── eligibility.ts
│           ├── recommend.ts
│           ├── explain.ts
│           └── rules.ts
│
├── components/
│   └── decision/
│       ├── QuestionCard.astro
│       ├── OptionCard.astro
│       ├── ProgressBar.astro
│       ├── ResultCard.astro
│       ├── AlternativeCard.astro
│       └── EvidenceNote.astro
│
└── pages/
    ├── index.astro
    └── games/
        └── halloween-the-game/
            └── escape-decision/
                └── index.astro
```

---

# 46. No AI In Decision Engine

MVP：

**不使用 LLM。**

原因：

决策结果必须：

* Deterministic
* Explainable
* Testable
* Patchable
* Reproducible

未来 AI 可以用于：

* 内容生成辅助
* Source extraction
* Patch change detection
* Knowledge maintenance
* Natural-language interface

但不能让 LLM 决定 MVP 的核心 Recommendation。

---

# 47. Development Sequence

## Day 1 — Gameplay Reference Data

完成：

* Escape routes
* Requirements
* States
* Sources
* Patch status

建立：

**Gameplay Reference Table**

这是开发前置条件。

---

## Day 2 — Decision Engine

完成：

* Eligibility
* Priority rules
* Unknown handling
* Result types
* Explainability

---

## Day 3 — UI

完成：

* Question flow
* Progress
* Result
* Alternative
* Evidence

---

## Day 4 — Testing

完成：

**≥25 cases**

尤其测试：

* Not sure
* Unknown
* Multiple viable
* Contradictory inputs

---

## Day 5 — Production

完成：

* SEO
* Analytics
* Structured Data
* Mobile QA
* Production deployment

---

# 48. Definition of Done

MVP 只有同时满足以下条件才算完成。

## Product

* [ ] 5 questions
* [ ] Back
* [ ] Restart
* [ ] Result
* [ ] Alternative
* [ ] Why
* [ ] Missing
* [ ] Next Step
* [ ] Insufficient Information

## Data

* [ ] All core mechanics have source
* [ ] Patch-sensitive facts have version
* [ ] Unknown is preserved
* [ ] No unsupported mechanics hardcoded

## Logic

* [ ] No arbitrary numeric weights
* [ ] Deterministic
* [ ] Explainable
* [ ] ≥25 automated cases

## UX

* [ ] Mobile-first
* [ ] 44px+ touch targets
* [ ] 30–60 sec completion
* [ ] Clear result hierarchy

## SEO

* [ ] Crawlable HTML
* [ ] H1
* [ ] Title
* [ ] Meta
* [ ] Canonical
* [ ] Breadcrumb
* [ ] Valid structured data

## Analytics

* [ ] Funnel events
* [ ] Result events
* [ ] Source clicks
* [ ] Restart
* [ ] Insufficient Information

---

# 49. Phase 2

MVP 验证完成后，再考虑：

## Core 02

**Why Did My Escape Fail?**

输入：

```text
Escape
Requirement
Current state
Action taken
Outcome
```

输出：

```text
Likely Failure Cause
↓
Missing Requirement
↓
What To Check
↓
Next Attempt
```

---

# 50. Phase 3

## Core 03

**Halloween: The Game vs Dead by Daylight**

不是简单：

> Which game is better?

而是：

> **Which game fits the way you want to play?**

比较维度：

* Match structure
* Escape model
* Killer interaction
* Survivor/Civilian role
* Progression
* Team dependency
* Learning curve

只展示事实与来源，不输出“Winner”。

---

# 51. Long-Term Expansion

GameMeta 最终信息架构：

```text
GameMeta.org
│
├── Games
│   ├── Halloween: The Game
│   ├── Dead by Daylight
│   ├── The Texas Chain Saw Massacre
│   ├── Killer Klowns
│   └── Future Games
│
├── Decision Tools
│   ├── Escape
│   ├── Chase
│   ├── Objective
│   ├── Build
│   └── Match Decisions
│
├── Guides
│
└── Connections
```

---

# 52. Product Moat

GameMeta 的长期壁垒不是文章数量。

而是：

```text
Verified Game Facts
        +
Decision Rules
        +
Interactive Tools
        +
Patch History
        +
User Decision Data
```

最终形成：

> **Game Decision Intelligence Layer**

---

# 53. Core Product Principle

整个 GameMeta 产品遵循一句话：

> **Don't build another game wiki. Build the decision layer on top of game knowledge.**

对于 MVP，则进一步收缩为：

> **Build the smallest trustworthy tool that can turn a player's current situation into an explainable next move.**

---

# 54. Immediate Development Task

现在不再继续做域名或方向分析。

直接进入：

### Step 1

建立 Halloween Escape Gameplay Reference Data。

### Step 2

完成 Escape Decision Engine。

### Step 3

按照 GameMeta UI/UX 实现。

### Step 4

跑 ≥25 个 Decision Test Cases。

### Step 5

上线：

`https://gamemeta.org/games/halloween-the-game/escape-decision/`

### Step 6

开始记录真实用户的：

```text
Search
→ Tool Start
→ Question Completion
→ Result
→ Recommendation Click
→ Restart
```

以此决定 GameMeta 是否值得进入第二个 Decision Tool，而不是提前扩张成大型游戏网站。
