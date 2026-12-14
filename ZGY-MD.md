# ZGY-MD · 枝果猿实验室排版编辑器

基于 [doocs/md](https://github.com/doocs/md)（WTFPL 许可）二次开发的公众号排版编辑器，
按「枝果猿实验室 Apple Bento v3」规范定制。

- 在线使用：GitHub Pages 部署后访问 `https://<用户名>.github.io/zgy-md/`
- 本地开发：`pnpm install && pnpm web dev` → `http://localhost:5173/md/`
- 构建：`MD_BASE=/zgy-md/ pnpm web build`（产物在 `apps/web/dist`）

## 相对上游的改动

| 改动                                                          | 位置                                            |
| ------------------------------------------------------------- | ----------------------------------------------- |
| 枝果猿主题（Apple Bento v3，默认主题）                        | `packages/shared/src/configs/theme-css/zgy.css` |
| 12 个 Lucide 警告块类型                                       | `packages/core/src/extensions/zgy-alerts.ts`    |
| ZgyBento / ZgyFooter 组件                                     | `packages/core/src/extensions/component.ts`     |
| 品牌默认值（深松绿 #024034、链接橙 #C84B00、无 macOS 假圆点） | `packages/shared/src/configs/style.ts`          |
| 品牌标题 / 加载屏                                             | `apps/web/index.html`                           |
| GitHub Pages base 路径（`MD_BASE`）                           | `apps/web/vite.config.ts`                       |
| 移除上游 Google Analytics                                     | `apps/web/vite.config.ts`                       |
| Pages 部署工作流                                              | `.github/workflows/deploy-pages.yml`            |

## 语法速查

### 警告块（自动带 Lucide 图标）

```markdown
> [!experiment] 实验 001
> 实验说明正文。

> [!finding] 核心发现标题
> 深松绿大卡，适合全文最重要的反转结论。

> [!opinion] 枝果猿笔记
> 暖色纸卡，适合方法论与观点。

> [!pitfall] 避坑提示
> 边界条件、易错盲区。
```

全部 12 种：`experiment` 实验实测 / `finding` 核心发现 / `opinion` 枝果猿笔记 /
`prompt` Prompt / `compare` 交叉对比 / `verify` 验证通过 / `pitfall` 避坑提示 /
`data` 数据指标 / `models` 大模型算力 / `time` 时间节点 / `reference` 延伸参考 /
`collect` 收藏归档。

也支持自定义标题：`> [!experiment] 我的标题`。

### Bento 主视觉卡

```markdown
<ZgyBento eyebrow="争议焦点" value="48" unit="小时"
  desc="玉米播后淹水多久会丧失发芽能力？"
  meta1Label="参测模型" meta1Value="3 个"
  meta2Label="审核结果" meta2Value="出现分歧" />
```

`meta1Label` / `meta2Label` 留空则隐藏对应指标卡。

### 品牌尾卡

```markdown
<ZgyFooter name="枝果猿实验室" slogan="AI 实测 · 工程思考 · 实验记录" tag="实验合集" />
```

三个属性都有默认值，直接写 `<ZgyFooter />` 即可。

### 完整示例

见 `docs/zgy-demo.md`（实验 001 文章，覆盖全部卡片类型）。

## 真机验证清单（发布前必做）

1. 打开编辑器 → 粘贴 `docs/zgy-demo.md` → 确认预览效果。
2. 一键复制 → 粘贴进公众号后台编辑器：
   - [ ] Lucide 图标正常显示（无锯齿、不变形、基线对齐）
   - [ ] Bento 大卡左右布局不错位（table-cell 布局）
   - [ ] 深松绿 finding 卡颜色未被清洗
   - [ ] 表格、代码块、引用卡样式保留
3. 群发预览到手机：
   - [ ] 浅色模式下卡片颜色正确
   - [ ] 深色模式下文字可读（微信强制反色，重点看 finding 大卡）
4. 如 SVG 被清洗：改用「图标库」Tab 的静态 SVG 手动插入，或反馈调整。

## 许可

上游 doocs/md 为 WTFPL；Lucide 图标为 ISC。本 fork 保留上游许可与署名。
