# GameMeta.org

## UI/UX Specification v0.2

**Product:** GameMeta.org
**Positioning:** Decision Guides for Asymmetrical Horror Games
**MVP Game:** Halloween: The Game
**MVP Tool:** Escape Decision Tool
**Primary URL:** `/games/halloween-the-game/escape-decision/`

---

# 1. Design Direction

## 1.1 Core Design Principle

GameMeta 不是：

> Game Wiki UI

而是：

> **Game Decision Utility**

用户应该感觉自己正在使用一个：

**快速、可信、专业的游戏决策工具。**

而不是阅读一篇攻略文章。

---

# 2. Visual Personality

关键词：

* Tactical
* Modern
* Focused
* Dark
* Editorial
* Data-driven
* Trustworthy
* Minimal

避免：

* Fandom Wiki 风格
* 大量彩色游戏素材
* 卡通化
* 电竞风
* 过度 Neon
* 大量 Badge
* 复杂 Dashboard
* AI Chatbot 风格

---

# 3. Overall Visual System

## 3.1 Theme

默认：

**Dark-first**

原因：

非对称恐怖游戏天然适合暗色环境，同时可以突出：

* Decision
* Warning
* Evidence
* Progress

但不能做成“纯黑 + 红色恐怖游戏模板”。

---

# 4. Color Tokens

建议使用 CSS Variables。

```css
:root {
  --bg-page: #0b0d10;
  --bg-surface: #11151a;
  --bg-surface-hover: #171c22;

  --border: #252b33;
  --border-strong: #343c46;

  --text-primary: #f1f3f5;
  --text-secondary: #a5adb7;
  --text-muted: #6f7883;

  --accent: #d6e4ff;

  --success: #8fd3a8;
  --warning: #e5c77a;
  --danger: #df8c8c;
  --info: #91b8dc;
}
```

### 原则

不要大量使用高饱和色。

颜色主要承担：

> **状态表达**

而不是装饰。

---

# 5. Typography

推荐：

**Inter**

Fallback：

```text
system-ui,
-apple-system,
BlinkMacSystemFont,
"Segoe UI",
sans-serif
```

## Scale

### H1

```text
40–48px desktop
32–36px mobile
```

### H2

```text
28–32px
```

### H3

```text
20–24px
```

### Body

```text
16px
line-height: 1.6
```

### Small

```text
13–14px
```

---

# 6. Layout

Desktop：

```text
max-width: 1120px
margin: auto
```

Mobile：

```text
padding: 20px
```

Desktop grid：

```text
Main content: 760px
Secondary: 280px
Gap: 40px
```

但 Decision Tool 本身：

**不使用复杂双栏布局。**

Tool 保持单一视觉焦点。

---

# 7. Global Navigation

## Desktop

```text
┌─────────────────────────────────────────────────────┐
│ GameMeta        Games   Decision Tools   Guides     │
│                                      About          │
└─────────────────────────────────────────────────────┘
```

Logo：

**GameMeta**

不要加入复杂图标。

可以使用：

```text
GameMeta
```

纯文字 Wordmark。

---

## Mobile

```text
GameMeta                         ☰
```

菜单：

* Games
* Decision Tools
* Guides
* About

---

# 8. Homepage UX

URL：

`/`

---

## Hero

```text
GAME DECISION GUIDES

Make Better Decisions
In-Game

Interactive decision guides
for asymmetrical horror games.

[ Explore Decision Tools ]
```

Hero 不放大量游戏截图。

---

# 9. Homepage Visual Hierarchy

第一屏：

```text
Eyebrow
↓
H1
↓
Short description
↓
Primary CTA
```

第二屏：

```text
Featured Decision Tool
```

第三屏：

```text
Games
```

第四屏：

```text
How GameMeta Works
```

---

# 10. Featured Tool Card

重点展示：

```text
┌───────────────────────────────────────────┐
│ HALLOWEEN: THE GAME                       │
│                                           │
│ Which Escape Should You Use?              │
│                                           │
│ Answer 5 quick questions and get an       │
│ explainable recommendation.               │
│                                           │
│ [ Start Decision → ]                      │
└───────────────────────────────────────────┘
```

Card 不要使用大量装饰。

CTA 是主要视觉焦点。

---

# 11. Game Page

URL：

`/games/halloween-the-game/`

顶部：

```text
Halloween: The Game
Decision Guides
```

下面：

```text
Featured Decision

Which Escape Should You Use?

[ Start Decision ]
```

再下面：

```text
Other Guides

Escape Routes
Escape Failure Diagnosis
Challenges
Comparison
```

---

# 12. Escape Decision Page

这是 MVP 最重要页面。

URL：

`/games/halloween-the-game/escape-decision/`

---

# 13. Tool Page — Header

```text
Halloween: The Game

ESCAPE DECISION

Which Escape Should
You Use?
```

Subheadline：

> Answer a few questions about your current situation.

下面：

```text
[ Start Decision ]
```

---

# 14. Tool State

Tool 使用明确 State Machine。

```text
INTRO
  ↓
QUESTION_1
  ↓
QUESTION_2
  ↓
QUESTION_3
  ↓
QUESTION_4
  ↓
QUESTION_5
  ↓
RESULT
```

任何 Question 都支持：

```text
← Back
```

Result：

```text
↻ Start Over
```

---

# 15. Question Layout

```text
┌──────────────────────────────────────┐
│                                      │
│  1 / 5                               │
│  ━━━━━━━━━━━░░░░░░                   │
│                                      │
│  Which escapes have you discovered?  │
│                                      │
│  Select all that apply.              │
│                                      │
│  ┌──────────────────────────────┐    │
│  │ Storm Cellar                 │    │
│  └──────────────────────────────┘    │
│                                      │
│  ┌──────────────────────────────┐    │
│  │ Sedan                        │    │
│  └──────────────────────────────┘    │
│                                      │
│  ┌──────────────────────────────┐    │
│  │ Police Wagon                 │    │
│  └──────────────────────────────┘    │
│                                      │
│  Not sure                            │
│                                      │
│                         [ Continue ] │
└──────────────────────────────────────┘
```

---

# 16. Question Card

每个选项使用：

```text
Option Card
```

而不是普通 checkbox。

默认：

```text
background: surface
border: border
```

Hover：

```text
background: surface-hover
border: border-strong
```

Selected：

```text
border: accent
```

不需要大面积高亮。

---

# 17. Multi-select

允许：

* multiple selections
* deselection

必须明确：

> Select all that apply.

避免用户误以为只能选择一个。

---

# 18. Progress Indicator

使用：

```text
1 / 5
```

加 horizontal progress bar。

例如：

```text
1 / 5
━━━━━━━━░░░░░░
```

移动端也保持。

不要使用：

> Step 1 of 5

过长文字。

---

# 19. Back Navigation

每个 Question 左上：

```text
← Back
```

第一题：

不显示 Back。

用户返回后：

**保留之前的选择。**

---

# 20. Continue Button

默认：

```text
Continue →
```

允许空选择的题目：

按钮仍然可用。

原因：

**Unknown 是有效输入。**

不能强迫用户猜答案。

---

# 21. Unknown UX

例如：

```text
Not sure
```

必须是正常选项。

视觉上：

不要显示：

* Error
* Warning
* Disabled

而是正常选择。

---

# 22. Unknown Explanation

如果适合，在选项下面显示：

> Not sure is okay. The tool will treat unknown information as unknown rather than assuming “no”.

这是 GameMeta 的核心信任设计之一。

---

# 23. Result Page

Result 页面必须与 Question 页面产生明显视觉变化。

---

## Result Header

```text
YOUR DECISION

Storm Cellar

RECOMMENDED
```

其中：

**Storm Cellar**

为最大字号。

---

# 24. Recommendation Card

```text
┌─────────────────────────────────────────┐
│ YOUR RECOMMENDATION                     │
│                                         │
│ Storm Cellar                             │
│                                         │
│ RECOMMENDED                              │
│                                         │
│ Based on the information you provided. │
└─────────────────────────────────────────┘
```

不要显示：

```text
Score: 8.7
Confidence: 91%
```

---

# 25. Result Status

四种状态：

### Recommended

```text
RECOMMENDED
```

### Both Viable

```text
BOTH VIABLE
```

### Not Ready

```text
NOT READY
```

### Insufficient Information

```text
INSUFFICIENT INFORMATION
```

---

# 26. Status Color

颜色只用于状态。

Recommended：

轻量 Success。

Both Viable：

Info。

Not Ready：

Warning。

Insufficient Information：

Neutral / Info。

避免使用大面积红色。

---

# 27. Why Section

```text
WHY

You have discovered the Storm Cellar
and the information you provided
matches its currently verified
requirements.
```

重点：

**解释规则，而不是解释 AI。**

禁止：

> Based on my analysis...

---

# 28. Missing Section

如果存在缺失：

```text
WHAT YOU'RE MISSING

• Repair Kit
• Sedan Keys
```

如果没有：

```text
WHAT YOU'RE MISSING

No verified requirement is currently
missing from your answers.
```

---

# 29. Next Step

这是 Result 页面第二重要区域。

```text
DO THIS NEXT

Check the current escape state,
then proceed with the requirements
shown above.
```

视觉上：

使用一个独立 Action Card。

---

# 30. Alternative

```text
ANOTHER OPTION

Sedan

Viable if:
• Repair Kit is available
• Gas Can is available
• Sedan Keys are available

[ View Route Details ]
```

如果没有可靠 Alternative：

不显示空卡片。

---

# 31. Insufficient Information

这是非常重要的特殊状态。

```text
┌────────────────────────────────────────┐
│ INSUFFICIENT INFORMATION               │
│                                        │
│ We don't have enough information       │
│ to recommend an escape yet.            │
│                                        │
│ Start by checking which escape         │
│ locations you've discovered.           │
│                                        │
│ [ Try Again ]                          │
└────────────────────────────────────────┘
```

不要随机推荐路线。

---

# 32. Both Viable

```text
BOTH VIABLE

You currently have enough information
for more than one route.

Storm Cellar
+
Sedan

The available evidence does not support
a reliable winner between them.
```

这比人为制造一个“最佳路线”更符合 GameMeta 的可信度定位。

---

# 33. Evidence Section

Result 底部：

```text
EVIDENCE

How we know this

Official Patch 1.0.2
Gameplay Reference
Last verified: Sep 2026

[ View sources ]
```

Evidence 是：

**支持判断**

而不是：

**替代判断。**

---

# 34. Trust Disclosure

Result 页面底部：

```text
ABOUT THIS RECOMMENDATION

This recommendation is based on documented
escape requirements and the information you
provided.

The decision logic is deterministic and has
not yet been validated against a large dataset
of real matches.

Game mechanics may change with future patches.
```

字号：

13–14px。

颜色：

muted。

---

# 35. Route Details

Tool 不应该把所有路线机制塞进 Result。

提供：

```text
View Escape Details →
```

进入：

`/games/halloween-the-game/escapes/`

页面。

这样：

**Decision Tool = 决策**

**Route Guide = 知识**

两者职责分离。

---

# 36. Escape Guide UX

Escape Guide 采用简洁表格 / Cards。

例如：

```text
Escape
Storm Cellar

Requirements
[ requirement ]

Current status
Verified

Last verified
Patch 1.0.2
```

不要做传统 Wiki 大型信息表。

---

# 37. Patch Status UI

使用：

```text
PATCH STATUS

Verified against Patch 1.0.2

Last reviewed:
September 2026
```

如果数据需要更新：

```text
REVIEW NEEDED
```

不要继续显示：

```text
Verified
```

---

# 38. Source UI

Sources 不直接塞进每一段正文。

采用：

```text
Evidence
Official Patch Notes
Gameplay Reference
```

点击展开：

```text
Source
What it verifies
Patch
Date
```

---

# 39. Navigation Breadcrumb

Desktop：

```text
Home
/
Games
/
Halloween: The Game
/
Escape Decision
```

Mobile：

```text
‹ Halloween: The Game
```

避免移动端 Breadcrumb 太长。

---

# 40. CTA Hierarchy

Primary：

```text
Start Decision
```

Secondary：

```text
View Guide
```

Tertiary：

```text
View Sources
```

任何页面：

**最多一个 Primary CTA。**

---

# 41. Error State

如果数据加载失败：

```text
Something went wrong.

The decision tool couldn't load its
game data.

[ Try Again ]
```

不要显示技术错误。

---

# 42. Empty State

如果未来某游戏暂时没有工具：

```text
Decision tools for this game
are coming later.
```

不要做假内容。

---

# 43. Responsive Design

## Desktop ≥1024px

内容居中。

Tool：

```text
760px
```

---

## Tablet 768–1023px

保持单列。

---

## Mobile <768px

```text
padding: 16–20px
```

Option Card：

```text
width: 100%
min-height: 52px
```

Continue：

```text
width: 100%
```

---

# 44. Mobile Result

移动端结果顺序：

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
↓
Trust
```

不要让用户必须滚动很长距离才能看到 Recommendation。

---

# 45. Accessibility

必须：

* keyboard navigable
* visible focus
* semantic buttons
* label inputs
* sufficient contrast
* no color-only state
* screen-reader readable progress
* touch target ≥44px

---

# 46. Animation

动画非常克制。

允许：

* Question transition
* Progress transition
* Selected state

速度：

```text
150–250ms
```

禁止：

* 页面粒子
* Horror jumpscare
* 闪烁
* 大型背景动画
* 复杂 loading animation

---

# 47. Image Strategy

MVP 不依赖大量图片。

首页可以使用：

**1 张抽象 / editorial-style hero visual**

Game 页面可以使用：

**1 张游戏相关视觉素材**

Tool 页面：

**尽量无图片。**

原因：

用户进入 Tool 的目的：

> Make a decision

不是：

> Browse artwork.

---

# 48. SEO Content Placement

SEO 正文放在 Tool 后面。

结构：

```text
Tool
↓
How It Works
↓
Verified Escape Facts
↓
Why Escape Plans Change
↓
Patch Status
↓
Sources
```

这样：

**User Utility 在上**

**SEO Content 在下**

---

# 49. Component Architecture

```text
components/
├── layout/
│   ├── Header
│   ├── Footer
│   └── Breadcrumb
│
├── game/
│   ├── GameHeader
│   ├── GameCard
│   └── ToolCard
│
├── decision/
│   ├── DecisionIntro
│   ├── QuestionCard
│   ├── OptionCard
│   ├── ProgressBar
│   ├── ResultCard
│   ├── WhySection
│   ├── MissingSection
│   ├── NextStepCard
│   ├── AlternativeCard
│   ├── EvidenceSection
│   └── TrustDisclosure
│
└── content/
    ├── PatchStatus
    ├── SourceList
    └── RouteCard
```

---

# 50. State Model

前端只需要处理：

```text
INTRO
QUESTION
RESULT
ERROR
```

Question 内部：

```text
currentQuestion
answers
```

Result：

```text
recommendation
reason
missing
nextStep
alternative
evidence
status
```

---

# 51. Do Not Build

MVP 明确禁止：

* User Login
* Profiles
* Comments
* Forums
* Chat
* AI Assistant
* Live Match Tracking
* Screenshot Recognition
* OCR
* Game API
* Steam integration
* Real-time Michael location
* Win-rate database
* Community voting
* Build optimizer
* Complex dashboard

---

# 52. Design QA

开发完成后逐项检查。

## Visual

* [ ] Dark-first
* [ ] No excessive neon
* [ ] No Wiki-like layout
* [ ] Clear hierarchy
* [ ] One primary CTA

## UX

* [ ] Start → 5 Questions → Result
* [ ] Back works
* [ ] Restart works
* [ ] Unknown works
* [ ] Multiple selections work
* [ ] Empty input works

## Result

* [ ] Recommendation visible immediately
* [ ] Why visible
* [ ] Missing visible
* [ ] Next Step visible
* [ ] Alternative conditional
* [ ] Evidence accessible
* [ ] Trust disclosure present

## Mobile

* [ ] 44px+ touch target
* [ ] No horizontal scrolling
* [ ] Full-width options
* [ ] Full-width Continue
* [ ] Result readable without zoom

---

# 53. Stitch Design Prompt

Use the following prompt to generate the initial visual design:

```text
Design a polished modern website for "GameMeta",
a decision intelligence and guide platform for
asymmetrical horror games.

Brand positioning:
"Decision Guides for Asymmetrical Horror Games"

Do NOT design it like a traditional game wiki,
Fandom page, gaming news site, or esports dashboard.

Visual direction:
dark-first, editorial, tactical, modern,
minimal, premium, trustworthy, data-driven.

Use a near-black charcoal background, subtle
surface elevation, restrained borders, muted
text colors, and very limited accent colors.

Avoid neon cyberpunk aesthetics, excessive red,
gaming clichés, skull graphics, horror decorations,
glowing effects, and excessive badges.

Typography:
clean modern sans-serif similar to Inter.
Strong hierarchy and generous whitespace.

Create these screens:

1. GameMeta homepage
Hero:
"Make Better Decisions In-Game"
Subtitle:
"Interactive decision guides for asymmetrical
horror games."

Primary CTA:
"Explore Decision Tools"

Featured tool card:
"Which Escape Should You Use?"
for "Halloween: The Game"

2. Halloween: The Game game page
Show:
Game title
Decision Tools
Featured Escape Decision Tool
Other Guides
Patch Status

3. Escape Decision Tool intro
Headline:
"Which Escape Should You Use?"
Subtitle:
"Answer a few questions about your current
situation."

CTA:
"Start Decision"

4. Question screen
Show:
"1 / 5"
progress bar
question
large selectable option cards
Back
Continue

Question:
"Which escapes have you discovered?"

Options:
Storm Cellar
Sedan
Police Wagon
Outer Gate
Police Car
Not sure
None yet

5. Result screen
Large recommendation card:
"Storm Cellar"
Status:
"RECOMMENDED"

Sections:
WHY
WHAT YOU'RE MISSING
DO THIS NEXT
ANOTHER OPTION
EVIDENCE
ABOUT THIS RECOMMENDATION

Make the recommendation the dominant visual
element.

The product should feel like a serious,
well-designed decision utility rather than an
article website.

Responsive:
desktop and mobile-first layouts.
Touch targets at least 44px.
```

---

# 54. Final UX Principle

GameMeta 的 UI 必须始终回答：

> **What should I do next?**

而不是让用户先回答：

> **What does this website know?**

因此：

```text
Knowledge
    ↓
Decision
    ↓
Action
```

是整个产品的核心 UX 结构。

---

# 55. MVP Screen Priority

开发顺序：

```text
P0
Escape Decision Tool
Question Flow
Result

P1
Halloween Game Page
Escape Guide

P2
Homepage
Patch Status
Sources

P3
Future Decision Tools
```

不要先花大量时间打磨 Homepage。

**MVP 的核心体验只有一条：**

```text
Start
 ↓
Answer
 ↓
Decision
 ↓
Understand Why
 ↓
Take Next Action
```

如果这一条体验成立，GameMeta 才有继续扩张的产品基础。
