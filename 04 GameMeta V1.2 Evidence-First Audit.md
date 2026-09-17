# GameMeta V1.2 — Evidence-First Audit & Experiments（Sprint 0–2 执行记录）

日期：2026-09-17 · 依据：V1.2 Evidence-First Content Expansion & Validation Plan（用户方案，36 节）

## Sprint 0 — Data Audit 结果

### 技术审计（自动化全站爬取，17/17 页）

| 检查项 | 结果 |
|---|---|
| HTTP 200 | 17/17 ✅ |
| 唯一 H1 | 17/17 ✅ |
| canonical 自指（gamemeta.org） | 17/17 ✅ |
| meta description | 17/17 ✅ |
| 内链 404 | 0（全量爬取站内外链）✅ |
| sitemap ↔ 实际页面一致 | ✅ |
| /codes/ 与 /guides/how-to-redeem-codes/ 双重路径冲突 | 无——刻意拆分（列表页 vs 教程页），title/description/canonical 全不同 ✅ |

### 数据状态：**Validation Pending**（方案 §8）

GA4 property ID 未接入、GSC 未验证（等 gamemeta.org DNS 接入）。Tool View/Start/Complete、Impressions/Clicks 全部无真实数据。
**不得据此得出"应做 N 个 Guide"或"Tool 比 Guide 更有价值"的结论。**
观察期起点以 GA4 接入日为准，Sprint 4 的 7–14 天窗口顺延。

## 证据体系落地

- `src/lib/evidence.ts`：V1.2 taxonomy（E1 Official / E2 Verified / E3 Corroborated / E4 Community / E5 Inference / Unknown）+ 工具事实风险分级 + Tool/Guide 准入检查模型 + 内容节点模型
- 全站旧等级映射：escapes EV-01/02/03/06（多源）→ E3；EV-04/05（单源/社区）→ E4；codes corroborated→E3、reported→E4、unknown→Unknown
- 诊断工具每个 Next Check 挂 evidenceLevel + evidenceNote；frontline/objective/formation 三支全部为 **E5 Inference** 并明示 "cannot currently be confirmed from reliable sources"（方案 §13）
- `src/data/registry.ts`：7 个内容节点（§23 模型），单一 canonical URL + metadata 分类

## Sprint 1 — Codes Decision Experiment（已上线）

- `redeemNextStep()` 确定性分流：Resource → Star Limit Calculator；Unit → army setup（无工具则不编造）；Unknown → 方案原文兜底 "No reliable priority can be determined from the available evidence."
- codes 页新增 "What Should I Check After Redeeming a Code?" 区块 + Sources 区 Last verified 日期（`CODES_LAST_VERIFIED`，cron 每周一更新）

## Sprint 2 — Decision Guide Pilot（已上线）

**选定：How to Stay Under the Star Limit**（原地升级既有 guide，URL/canonical 不变，无重复内容）。
选择依据：证据完整度（limit 机制 E3 + 游戏内显示 E1 + 算术零事实风险）优于 Why Did My Army Fail?（规则多为 E5）。

10 节结构：Quick Answer / When This Decision Matters / Decision Flow / Why This Decision Works / Game Mechanism / Evidence / Common Misinterpretations / What This Guide Cannot Tell You / Related Tool / Sources & Last Verified。

## Sprint 3 — 新 Tool：**未执行（准入门槛拦截）**

按 §17 准入检查审查候选（Formation Check / Unit Comparison 等）：无 E1/E2 事实基础，规则全部落入 E5/Unknown → **不符合 Requirement 2/3，不做**。Star Limit Calculator 已存在不重复。这是方案期望的结果，不是延期。

## 下一步（等真实数据）

1. 用户提供 GA4 property ID → 接入并观察 7–14 天（Sprint 4）
2. gamemeta.org DNS → GSC 验证
3. 观察期结束后按 §31 Gate A–E 决策扩张/优化/停止
4. 10–20 Guide / 6–10 Tool 阶段（§32）在 Gate 通过前不启动；第三款游戏（§33）在双游戏 Decision Layer 验证前不加入
