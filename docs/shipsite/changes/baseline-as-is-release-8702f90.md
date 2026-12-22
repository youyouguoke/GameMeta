# GameMeta 按原样上线基线报告

- 分支 / 基线提交：`master@8702f902c060e82ad74954427e1ae86ac84458d0`（当前默认分支头即此提交）
- 本次上线方式：**仓库原样代码，零代码改动**
- 本报告是本次 Change 唯一新增/修改的文件，站点源码（web/ 下所有文件）保持不变。

## 核对范围（只读）

已核对以下关键入口与清单在基线提交上完整且一致：

- `web/astro.config.mjs` — Astro + React + Tailwind 配置，site = https://gamemeta.org
- `web/package.json` — 脚本：`build` / `preview` / `test` / `typecheck` / `check`
- `web/src/layouts/BaseLayout.astro` — 全站布局（GA4、Plausible、JSON-LD、canonical）
- `web/src/pages/**` — 首页、404、about/contact/privacy/terms、games/tools/guides 索引及三个游戏（Halloween: The Game、Command An Army、Narinig Mo Ba?）的全部页面与 `sitemap.xml.ts`
- `web/tests/**` — escape、command-an-army、narinig-mo-ba 三个 Vitest 测试文件

## 流程说明

本次不做任何代码修改：由运行时基于上述基线提交构建预览版本，执行完整质量检查（测试 + 类型检查 + 构建及仓库 CI），全部通过后自动发布上线。正式站内容将与仓库 `master@8702f90` 保持一致。
