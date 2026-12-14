import type { ComponentRegistry, CustomComponentDef } from '@md/shared/types'
import type { MarkedExtension } from 'marked'
import { escapeHtml, unescapeHtml } from '../utils/basicHelpers'
import { blockScanLimit, indexOfWithin } from '../utils/scan'

// Built-in components

export const BUILT_IN_COMPONENTS: CustomComponentDef[] = [
  {
    id: `builtin-mp-profile`,
    name: `MpProfile`,
    description: `公众号名片组件，展示微信公众号名片`,
    builtIn: true,
    props: [
      { name: `mpId`, description: `公众号 ID`, required: true },
      { name: `nickname`, description: `公众号名称`, required: true },
      { name: `headimg`, description: `公众号头像 URL` },
      { name: `signature`, description: `公众号简介` },
      { name: `serviceType`, description: `账号类型（1=公众号，2=服务号）`, default: `1` },
      { name: `verifyStatus`, description: `认证状态（0=无，1=个人，2=企业）`, default: `0` },
    ],
    template: `<section class="mp_profile_iframe_wrp custom_select_card_wrp" nodeleaf="">
  <mp-common-profile class="mpprofile js_uneditable custom_select_card mp_profile_iframe" data-pluginname="mpprofile" data-id="{{mpId}}" data-nickname="{{nickname}}" data-headimg="{{headimg}}" data-signature="{{signature}}" data-service_type="{{serviceType}}" data-verify_status="{{verifyStatus}}"></mp-common-profile>
  <br class="ProseMirror-trailingBreak">
</section>`,
    example: `<MpProfile mpId="MzIxNjA5ODQ0OQ==" nickname="Doocs" headimg="https://cdn-doocs.oss-cn-shenzhen.aliyuncs.com/gh/doocs/md/images/mp-logo.png" signature="GitHub 开源组织" serviceType="1" verifyStatus="1" />`,
  },
  {
    id: `builtin-qrcode`,
    name: `QRCodeBlock`,
    description: `二维码组件，将 URL 渲染为可扫描的二维码图片`,
    builtIn: true,
    props: [
      { name: `url`, description: `二维码内容（URL）`, required: true },
      { name: `text`, description: `二维码下方提示文字`, default: `扫码访问` },
      { name: `size`, description: `二维码尺寸（px）`, default: `150` },
    ],
    template: `<section style="text-align: center; margin: 20px auto; padding: 16px 0;">
  <img
    src="https://api.qrserver.com/v1/create-qr-code/?size={{size}}x{{size}}&data={{url}}"
    alt="QR Code"
    style="width: {{size}}px; height: {{size}}px; display: block; margin: 0 auto; border-radius: 4px;"
  />
  <p style="text-align: center; font-size: 14px; color: {{_textTertiary_}}; margin-top: 8px; margin-bottom: 0;">{{text}}</p>
</section>`,
    example: `<QRCodeBlock url="https://md.doocs.org" text="扫码访问" size="150" />`,
  },
  {
    id: `builtin-author`,
    name: `AuthorBlock`,
    description: `作者信息组件，展示作者头像、名称和简介`,
    builtIn: true,
    props: [
      { name: `name`, description: `作者名称`, required: true },
      { name: `avatar`, description: `头像图片 URL` },
      { name: `bio`, description: `作者简介` },
    ],
    template: `<section style="display: table; width: 100%; padding: 16px 0; margin: 16px 0; box-sizing: border-box;">
  <section style="display: table-cell; vertical-align: middle; width: 64px;">
    <img src="{{avatar}}" alt="{{name}}" style="width: 56px; height: 56px; border-radius: 50%; display: block;" />
  </section>
  <section style="display: table-cell; vertical-align: middle; padding-left: 12px;">
    <p style="margin: 0 0 4px; font-size: 15px; font-weight: bold; color: {{_textPrimary_}};">{{name}}</p>
    <p style="margin: 0; font-size: 13px; color: {{_textTertiary_}}; line-height: 1.5;">{{bio}}</p>
  </section>
</section>`,
    example: `<AuthorBlock name="yanglbme" avatar="https://avatars.githubusercontent.com/u/21008209?v=4" bio="Creator of Doocs" />`,
  },
  {
    id: `builtin-tip`,
    name: `TipBlock`,
    description: `提示框组件，高亮展示小贴士或注意事项`,
    builtIn: true,
    props: [
      { name: `type`, description: `类型：info、success、warning、danger`, default: `info` },
      { name: `title`, description: `标题（可选）` },
      { name: `content`, description: `提示内容`, required: true },
    ],
    template: `<section style="border-left: 4px solid {{borderColor}}; background: {{bgColor}}; padding: 12px 16px; margin: 16px 0; border-radius: 0 6px 6px 0;">
  {{#if title}}<p style="margin: 0 0 6px; font-size: 14px; font-weight: bold; color: {{textColor}};">{{title}}</p>{{/if}}
  <p style="margin: 0; font-size: 14px; color: {{textColor}}; line-height: 1.6;">{{content}}</p>
</section>`,
    example: `<TipBlock type="info" title="提示" content="这是一条提示信息" />`,
  },
  {
    id: `builtin-table`,
    name: `TableBlock`,
    description: `表格组件，用 JSON 数组渲染样式化表格，支持斑马纹`,
    builtIn: true,
    props: [
      { name: `headers`, description: `列标题 JSON 字符串数组`, required: true, type: `array` },
      { name: `rows`, description: `数据行 JSON 二维数组`, required: true, type: `array` },
      { name: `striped`, description: `斑马纹行（true/false）`, default: `true` },
      { name: `caption`, description: `表格标题（可选）` },
    ],
    template: ``,
    example: `<TableBlock headers='["名称","版本","状态"]' rows='[["Vue","3.x","稳定"],["Vite","8.x","稳定"],["pnpm","10.x","稳定"]]' caption="技术栈清单" />`,
  },
  {
    id: `builtin-info-grid`,
    name: `InfoGrid`,
    description: `信息网格组件，以多列展示键值对信息`,
    builtIn: true,
    props: [
      { name: `items`, description: `JSON 数组，每项含 label、value 字段`, required: true, type: `array` },
      { name: `cols`, description: `列数（1-3）`, default: `2` },
    ],
    template: ``,
    example: `<InfoGrid items='[{"label":"作者","value":"yanglbme"},{"label":"版本","value":"v1.0"},{"label":"许可证","value":"MIT"},{"label":"语言","value":"TypeScript"}]' cols="2" />`,
  },
  {
    id: `builtin-badge-group`,
    name: `BadgeGroup`,
    description: `标签组组件，展示一组彩色标签`,
    builtIn: true,
    props: [
      { name: `tags`, description: `JSON 字符串数组，标签列表`, required: true, type: `array` },
      { name: `color`, description: `标签主色调（hex）`, default: `#07c160` },
    ],
    template: `<section style="display: flex; flex-wrap: wrap; gap: 8px; margin: 12px 0;">
{{#each tags}}<span style="display: inline-block; padding: 3px 10px; border-radius: 12px; font-size: 13px; font-weight: 500; background: {{color}}1a; color: {{color}}; border: 1px solid {{color}}40;">{{item}}</span>{{/each}}
</section>`,
    example: `<BadgeGroup tags='["Vue 3","TypeScript","Vite","Tailwind CSS"]' color="#07c160" />`,
  },
  {
    id: `builtin-zgy-bento`,
    name: `ZgyBento`,
    description: `枝果猿实验室 Bento 主视觉卡：1 张深松绿焦点大卡 + 2 张紧凑指标卡`,
    builtIn: true,
    props: [
      { name: `eyebrow`, description: `主卡眉题（如：争议焦点）`, default: `争议焦点` },
      { name: `value`, description: `主卡大数字（如：48）`, required: true },
      { name: `unit`, description: `数字单位（如：小时）` },
      { name: `desc`, description: `主卡底部说明` },
      { name: `meta1Label`, description: `指标卡 1 标签（留空则隐藏）` },
      { name: `meta1Value`, description: `指标卡 1 数值` },
      { name: `meta2Label`, description: `指标卡 2 标签（留空则隐藏）` },
      { name: `meta2Value`, description: `指标卡 2 数值` },
    ],
    template: `<section style="display: table; width: 100%; margin: 0 0 28px 0;">
  <section style="display: table-cell; width: 58%; vertical-align: top; padding-right: 10px;">
    <section style="background: #024034; border-radius: 18px; padding: 18px; color: #FFFFFF;">
      <p style="margin: 0; font-size: 11.5px; color: rgba(255,255,255,0.78);"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="#AEF09E" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-2.5px;width:13px;height:13px;"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg> {{eyebrow}}</p>
      <p style="margin: 10px 0 6px 0;"><span style="font-size: 38px; font-weight: 700; letter-spacing: -0.03em; line-height: 1; color: #AEF09E;">{{value}}</span><span style="font-size: 14px; font-weight: 600; margin-left: 3px; color: rgba(255,255,255,0.9);">{{unit}}</span></p>
      <p style="margin: 0; font-size: 12px; line-height: 1.5; color: rgba(255,255,255,0.8);">{{desc}}</p>
    </section>
  </section>
  <section style="display: table-cell; width: 42%; vertical-align: top;">
    {{#if meta1Label}}<section style="background: var(--md-comp-bg-secondary, #F5F5F7); border-radius: 16px; padding: 13px 14px; margin-bottom: 10px;">
      <p style="margin: 0; font-size: 11px; color: var(--md-comp-text-tertiary, #6E6E73);"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="#024034" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-2.5px;width:13px;height:13px;"><rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2"/><path d="M15 20v2"/><path d="M2 15h2"/><path d="M2 9h2"/><path d="M20 15h2"/><path d="M20 9h2"/><path d="M9 2v2"/><path d="M9 20v2"/></svg> {{meta1Label}}</p>
      <p style="margin: 4px 0 0 0; font-size: 20px; font-weight: 700; color: var(--md-comp-text-primary, #1D1D1F);">{{meta1Value}}</p>
    </section>{{/if}}
    {{#if meta2Label}}<section style="background: var(--md-comp-bg-secondary, #F5F5F7); border-radius: 16px; padding: 13px 14px;">
      <p style="margin: 0; font-size: 11px; color: var(--md-comp-text-tertiary, #6E6E73);"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="#FA6400" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-2.5px;width:13px;height:13px;"><path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/></svg> {{meta2Label}}</p>
      <p style="margin: 4px 0 0 0; font-size: 13.5px; font-weight: 700; color: var(--md-comp-text-primary, #1D1D1F);">{{meta2Value}}</p>
    </section>{{/if}}
  </section>
</section>`,
    example: `<ZgyBento eyebrow="争议焦点" value="48" unit="小时" desc="玉米播后淹水多久会丧失发芽能力？" meta1Label="参测模型" meta1Value="3 个" meta2Label="审核结果" meta2Value="出现分歧" />`,
  },
  {
    id: `builtin-zgy-footer`,
    name: `ZgyFooter`,
    description: `枝果猿实验室品牌尾卡：Logo + 名称 + 标语 + 合集书签`,
    builtIn: true,
    props: [
      { name: `name`, description: `品牌名称`, default: `枝果猿实验室` },
      { name: `slogan`, description: `品牌标语`, default: `AI 实测 · 工程思考 · 实验记录` },
      { name: `tag`, description: `右侧书签文字`, default: `实验合集` },
    ],
    template: `<section style="display: table; width: 100%; background: var(--md-comp-bg-secondary, #F5F5F7); border-radius: 18px; padding: 16px 18px; margin: 28px 0 0 0; box-sizing: border-box;">
  <section style="display: table-cell; vertical-align: middle;">
    <section style="display: table;">
      <section style="display: table-cell; vertical-align: middle; width: 47px;">
        <section style="width: 36px; height: 36px; border-radius: 11px; background: #024034; text-align: center; line-height: 36px;"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="#AEF09E" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:middle;width:17px;height:17px;"><path d="M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2"/><path d="M8.5 2h7"/><path d="M7 16h10"/></svg></section>
      </section>
      <section style="display: table-cell; vertical-align: middle; padding-left: 11px;">
        <p style="margin: 0; font-size: 14px; font-weight: 700; color: var(--md-comp-text-primary, #1D1D1F);">{{name}}</p>
        <p style="margin: 2px 0 0 0; font-size: 11.5px; color: var(--md-comp-text-tertiary, #6E6E73);">{{slogan}}</p>
      </section>
    </section>
  </section>
  <section style="display: table-cell; vertical-align: middle; text-align: right; white-space: nowrap;">
    <span style="font-size: 11.5px; font-weight: 600; color: #024034;"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="#024034" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-2.5px;width:14px;height:14px;"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg> {{tag}}</span>
  </section>
</section>`,
    example: `<ZgyFooter name="枝果猿实验室" slogan="AI 实测 · 工程思考 · 实验记录" tag="实验合集" />`,
  },
  {
    id: `builtin-emoji`,
    name: `Emoji`,
    description: `行内表情贴纸，从系统或「我的表情」插入`,
    builtIn: true,
    inline: true,
    hidden: true,
    template: ``,
    props: [
      { name: `id`, description: `表情 ID`, required: true },
      { name: `alt`, description: `替代文本（可选）` },
      { name: `width`, description: `宽度百分比，如 20%（可选，默认小尺寸）` },
      { name: `align`, description: `独占一行时的对齐：left、center、right（可选）` },
    ],
    example: `<Emoji id="liulei" alt="流泪" />`,
  },
]

/** Names reserved for system inline components; not parsed as block tags. */
export const INLINE_SYSTEM_COMPONENT_NAMES = new Set([`Emoji`])

export function isInlineSystemComponent(name: string): boolean {
  return INLINE_SYSTEM_COMPONENT_NAMES.has(name)
}

// Prop parsing

/** Parse prop string into key→value map */
function parseProps(propsStr: string): Record<string, string> {
  const result: Record<string, string> = {}
  // key="value" and key='value'
  for (const m of propsStr.matchAll(/(\w[\w-]*)=(?:"([^"]*)"|'([^']*)')/g)) {
    result[m[1]] = unescapeHtml(m[2] !== undefined ? m[2] : (m[3] ?? ``))
  }
  return result
}

// CSS variables & palette (light fallbacks; dark overridden via injected vars)

/** Palette shorthand → light fallback, injected as template vars (_ prefix avoids prop clash) */
function injectPaletteVars(props: Record<string, string>): Record<string, string> {
  return {
    _bgPrimary_: `var(--md-comp-bg, #fff)`,
    _bgSecondary_: `var(--md-comp-bg-secondary, #f5f5f5)`,
    _bgStripe_: `var(--md-comp-bg-stripe, #fafafa)`,
    _textPrimary_: `var(--md-comp-text-primary, #333)`,
    _textSecondary_: `var(--md-comp-text-secondary, #666)`,
    _textTertiary_: `var(--md-comp-text-tertiary, #999)`,
    _borderDefault_: `var(--md-comp-border-default, #e0e0e0)`,
    _borderLight_: `var(--md-comp-border-light, #eee)`,
    ...props,
  }
}

/** Palette shorthand for special renderers */
const CV = {
  bg: `var(--md-comp-bg, #fff)`,
  bgSec: `var(--md-comp-bg-secondary, #f5f5f5)`,
  bgStripe: `var(--md-comp-bg-stripe, #fafafa)`,
  txtP: `var(--md-comp-text-primary, #333)`,
  txtS: `var(--md-comp-text-secondary, #666)`,
  txtT: `var(--md-comp-text-tertiary, #999)`,
  border: `var(--md-comp-border-default, #e0e0e0)`,
  borderL: `var(--md-comp-border-light, #eee)`,
}

// Special renderers (JSON arrays etc.)

function renderTableBlock(props: Record<string, string>): string {
  let headers: string[] = []
  let rows: string[][] = []
  try { headers = JSON.parse(props.headers || `[]`) }
  catch { headers = [] }
  try {
    const rawRows = JSON.parse(props.rows || `[]`)
    rows = Array.isArray(rawRows) ? rawRows : []
  }
  catch { rows = [] }

  const striped = props.striped !== `false`
  const caption = props.caption || ``

  const thStyle = `padding: 8px 12px; text-align: left; font-weight: 600; font-size: 13px; color: ${CV.txtS}; background: ${CV.bgSec}; border-bottom: 2px solid ${CV.border};`
  const tdStyle = `padding: 8px 12px; font-size: 13px; color: ${CV.txtP}; border-bottom: 1px solid ${CV.borderL};`

  let html = `<section style="overflow-x: auto; margin: 16px 0;">\n`
  html += `  <table style="width: 100%; border-collapse: collapse; font-size: 13px;">\n`
  if (caption) {
    html += `    <caption style="font-size: 13px; color: ${CV.txtS}; margin-bottom: 8px; text-align: left; caption-side: top;">${escapeHtml(caption)}</caption>\n`
  }
  if (headers.length > 0) {
    html += `    <thead>\n      <tr>\n`
    for (const h of headers) {
      html += `        <th style="${thStyle}">${escapeHtml(String(h))}</th>\n`
    }
    html += `      </tr>\n    </thead>\n`
  }
  html += `    <tbody>\n`
  for (let i = 0; i < rows.length; i++) {
    const row = Array.isArray(rows[i]) ? rows[i] : []
    const rowStyle = striped && i % 2 === 1 ? ` style="background: ${CV.bgStripe};"` : ``
    html += `      <tr${rowStyle}>\n`
    for (const cell of row) {
      html += `        <td style="${tdStyle}">${escapeHtml(String(cell))}</td>\n`
    }
    html += `      </tr>\n`
  }
  html += `    </tbody>\n  </table>\n</section>`
  return html
}

function renderInfoGrid(props: Record<string, string>): string {
  let items: Array<{ label?: string, value?: string }> = []
  try { items = JSON.parse(props.items || `[]`) }
  catch { items = [] }
  const cols = Math.min(Math.max(Number(props.cols) || 2, 1), 3)
  const colWidth = `${Math.floor(100 / cols)}%`

  let html = `<section style="margin: 16px 0; border: 1px solid ${CV.borderL}; border-radius: 8px; overflow: hidden; background: ${CV.bg};">\n`
  html += `  <section style="display: table; width: 100%; border-collapse: collapse;">\n`
  for (let r = 0; r < items.length; r += cols) {
    html += `    <section style="display: table-row;">\n`
    for (let c = 0; c < cols; c++) {
      const item = items[r + c]
      const borderBottom = r + cols < items.length ? `1px solid ${CV.borderL}` : `none`
      const borderRight = c < cols - 1 ? `1px solid ${CV.borderL}` : `none`
      html += `      <section style="display: table-cell; width: ${colWidth}; padding: 10px 14px; border-bottom: ${borderBottom}; border-right: ${borderRight}; vertical-align: top; box-sizing: border-box;">\n`
      if (item) {
        html += `        <p style="margin: 0 0 2px; font-size: 11px; color: ${CV.txtT}; text-transform: uppercase; letter-spacing: 0.5px;">${escapeHtml(item.label || ``)}</p>\n`
        html += `        <p style="margin: 0; font-size: 14px; font-weight: 500; color: ${CV.txtP};">${escapeHtml(item.value || ``)}</p>\n`
      }
      html += `      </section>\n`
    }
    html += `    </section>\n`
  }
  html += `  </section>\n</section>`
  return html
}

const SPECIAL_RENDERERS: Record<string, (props: Record<string, string>) => string> = {
  TableBlock: renderTableBlock,
  InfoGrid: renderInfoGrid,
}

// TipBlock type colors

const TIP_COLORS: Record<string, { borderColor: string, bgColor: string, textColor: string }> = {
  info: { borderColor: `#1890ff`, bgColor: `#e6f7ff`, textColor: `#0050b3` },
  success: { borderColor: `#52c41a`, bgColor: `#f6ffed`, textColor: `#135200` },
  warning: { borderColor: `#faad14`, bgColor: `#fffbe6`, textColor: `#874d00` },
  danger: { borderColor: `#ff4d4f`, bgColor: `#fff2f0`, textColor: `#a8071a` },
}

function injectTipColors(props: Record<string, string>): Record<string, string> {
  const type = props.type || `info`
  const colors = TIP_COLORS[type] || TIP_COLORS.info
  return { ...colors, ...props }
}

// Template engine

/**
 * Recursive template: {{#each}}, {{#if}}/{{#else}}, {{#unless}}, {{prop}} (escaped), {{children}} (raw HTML)
 */
function processTemplate(html: string, props: Record<string, string>): string {
  // {{#each}} — non-greedy; nested #if/#unless OK, not nested #each
  html = html.replace(/\{\{#each\s+([\w-]+)\}\}([\s\S]*?)\{\{\/each\}\}/g, (_, propKey, body) => {
    let items: unknown[]
    try { items = JSON.parse(props[propKey] || `[]`) }
    catch { items = [] }
    if (!Array.isArray(items))
      return ``

    return items.map((item, index) => {
      let itemBody = body
      itemBody = itemBody.replace(/\{\{@index\}\}/g, String(index))
      if (typeof item === `object` && item !== null) {
        const obj = item as Record<string, unknown>
        itemBody = itemBody.replace(/\{\{item\.([\w-]+)\}\}/g, (_: string, key: string) => {
          return obj[key] !== undefined ? escapeHtml(String(obj[key])) : ``
        })
      }
      else {
        itemBody = itemBody.replace(/\{\{item\}\}/g, escapeHtml(String(item ?? ``)))
      }
      return processTemplate(itemBody, props)
    }).join(``)
  })

  html = html.replace(/\{\{#if\s+([\w-]+)\}\}([\s\S]*?)\{\{\/if\}\}/g, (_, key, content) => {
    const elseIdx = content.indexOf(`{{#else}}`)
    if (elseIdx >= 0) {
      return props[key] ? content.slice(0, elseIdx) : content.slice(elseIdx + 9)
    }
    return props[key] ? content : ``
  })

  html = html.replace(/\{\{#unless\s+([\w-]+)\}\}([\s\S]*?)\{\{\/unless\}\}/g, (_, key, content) => {
    return !props[key] ? content : ``
  })

  html = html.replace(/\{\{([\w-]+)\}\}/g, (_, key) => {
    if (key === `children`)
      return props[key] ?? ``
    return props[key] !== undefined ? escapeHtml(props[key]) : ``
  })

  return html
}

/** Render component def + props to HTML (SPECIAL_RENDERERS or template; CSS vars for dark mode). */
function renderTemplate(def: CustomComponentDef, rawProps: Record<string, string>): string {
  const props: Record<string, string> = {}
  for (const propDef of def.props) {
    if (propDef.default !== undefined) {
      props[propDef.name] = propDef.default
    }
  }
  Object.assign(props, rawProps)

  const specialRenderer = SPECIAL_RENDERERS[def.name]
  if (specialRenderer) {
    return specialRenderer(props)
  }

  const propsWithPalette = injectPaletteVars(
    def.name === `TipBlock` ? injectTipColors(props) : props,
  )

  return processTemplate(def.template, propsWithPalette)
}

/** Preview component HTML for editor UI */
export function previewComponent(
  def: CustomComponentDef,
  propsOverride?: Record<string, string>,
): string {
  return renderTemplate(def, propsOverride ?? {})
}

// Mutable registry (updated at render time via setComponentRegistry)

let _registry: ComponentRegistry = {}

export function setComponentRegistry(registry: ComponentRegistry): void {
  _registry = registry
}

export function getBuiltInRegistry(): ComponentRegistry {
  const reg: ComponentRegistry = {}
  for (const c of BUILT_IN_COMPONENTS) {
    reg[c.name] = c
  }
  return reg
}

/**
 * marked extension: JSX-style custom components (PascalCase names).
 * Self-closing: <Component prop="value" />
 * With children: <Component prop="value">children</Component>
 */
const DEFAULT_UNKNOWN_COMPONENT = `Unknown component: {name}`

export function markedComponent(
  getRegistry?: () => ComponentRegistry,
  getRenderMessages?: () => { unknownComponent?: string } | undefined,
): MarkedExtension {
  function resolveRegistry(): ComponentRegistry {
    return getRegistry ? getRegistry() : _registry
  }

  function formatUnknownComponent(name: string): string {
    const template = getRenderMessages?.()?.unknownComponent || DEFAULT_UNKNOWN_COMPONENT
    return template.split(`{name}`).join(name)
  }

  function readComponentName(src: string, from: number): string {
    let i = from
    while (i < src.length && /\w/.test(src[i]))
      i++
    return src.slice(from, i)
  }

  function isInlineComponentName(name: string): boolean {
    return isInlineSystemComponent(name) || resolveRegistry()[name]?.inline === true
  }

  function findLineEnd(src: string, from: number): number {
    const newlineIdx = src.indexOf(`\n`, from)
    return newlineIdx >= 0 ? newlineIdx : src.length
  }

  function hasOnlyWhitespaceToLineEnd(src: string, from: number): boolean {
    return src.slice(from, findLineEnd(src, from)).trim() === ``
  }

  /**
   * Cheap rejection before the line walk below: a component tag always starts
   * `<` immediately followed by an uppercase letter. marked calls `start()` at
   * every block boundary with the whole remaining source, and most documents
   * contain no component at all, so this native scan keeps the common case off
   * the per-line path entirely.
   */
  function hasComponentCandidate(src: string, limit: number): boolean {
    let from = 0
    for (;;) {
      const index = indexOfWithin(src, `<`, from, limit)
      if (index === -1)
        return false
      const next = src.charCodeAt(index + 1)
      if (next >= 65 && next <= 90)
        return true
      from = index + 1
    }
  }

  /** Length of a leading ``` / ~~~ fence on the line at `lineStart`, else 0. */
  function fenceRunLength(src: string, lineStart: number, lineEnd: number): { char: string, length: number } | null {
    let i = lineStart
    let indent = 0
    while (i < lineEnd && src[i] === ` ` && indent < 3) {
      i++
      indent++
    }
    const char = src[i]
    if (char !== `\`` && char !== `~`)
      return null
    let length = 0
    while (i + length < lineEnd && src[i + length] === char)
      length++
    return length >= 3 ? { char, length } : null
  }

  function findComponentStart(src: string): number | undefined {
    const limit = blockScanLimit(src)
    if (!hasComponentCandidate(src, limit))
      return undefined

    let fenceChar = ``
    let fenceLength = 0
    let lineStart = 0

    while (lineStart <= limit) {
      const lineEnd = findLineEnd(src, lineStart)
      const fence = fenceRunLength(src, lineStart, lineEnd)

      if (fenceChar) {
        if (fence && fence.char === fenceChar && fence.length >= fenceLength) {
          fenceChar = ``
          fenceLength = 0
        }
      }
      else if (fence) {
        fenceChar = fence.char
        fenceLength = fence.length
      }
      else {
        const next = src.charCodeAt(lineStart + 1)
        if (src[lineStart] === `<` && next >= 65 && next <= 90) {
          const name = readComponentName(src, lineStart + 1)
          if (!isInlineComponentName(name))
            return lineStart
        }
      }

      lineStart = lineEnd + 1
    }

    return undefined
  }

  /** Non-regex tag parser (avoids catastrophic backtracking). Returns raw, name, propsStr. */
  function parseTag(src: string) {
    function findClosingTag(src: string, name: string, from: number): number {
      const closeTag = `</${name}>`
      let lineStart = from
      let fenceChar = ``
      let fenceLength = 0

      while (lineStart <= src.length) {
        const lineEnd = findLineEnd(src, lineStart)
        const line = src.slice(lineStart, lineEnd)
        const fenceMatch = line.match(/^ {0,3}([`~]{3,})/)

        if (fenceChar) {
          if (fenceMatch && fenceMatch[1][0] === fenceChar && fenceMatch[1].length >= fenceLength) {
            fenceChar = ``
            fenceLength = 0
          }
        }
        else if (fenceMatch) {
          fenceChar = fenceMatch[1][0]
          fenceLength = fenceMatch[1].length
        }
        else {
          const leadingWhitespace = line.match(/^\s*/)?.[0].length ?? 0
          if (line.slice(leadingWhitespace).startsWith(closeTag)
            && line.slice(leadingWhitespace + closeTag.length).trim() === ``) {
            return lineStart + leadingWhitespace
          }
        }

        if (lineEnd === src.length)
          break

        lineStart = lineEnd + 1
      }

      return -1
    }

    if (src[0] !== `<` || src[1] < `A` || src[1] > `Z`)
      return null

    const name = readComponentName(src, 1)
    if (!name || isInlineComponentName(name))
      return null
    const i = 1 + name.length

    // Scan open tag; respect > inside quoted attribute values
    let inQuote = ``
    let j = i
    while (j < src.length) {
      const ch = src[j]
      if (inQuote) {
        if (ch === inQuote)
          inQuote = ``
      }
      else if (ch === `"` || ch === `'`) {
        inQuote = ch
      }
      else if (ch === `/` && src[j + 1] === `>`) {
        if (!hasOnlyWhitespaceToLineEnd(src, j + 2))
          return null
        return { raw: src.slice(0, j + 2), name, propsStr: src.slice(i, j).trim(), children: `` }
      }
      else if (ch === `>`) {
        const lineEnd = findLineEnd(src, j + 1)
        const closeTag = `</${name}>`

        // Same-line open/close OK; nothing else on the line after close tag
        const inlineCloseIdx = src.indexOf(closeTag, j + 1)
        if (inlineCloseIdx >= 0 && inlineCloseIdx < lineEnd) {
          if (src.slice(inlineCloseIdx + closeTag.length, lineEnd).trim() !== ``)
            return null

          const children = src.slice(j + 1, inlineCloseIdx)
          return { raw: src.slice(0, inlineCloseIdx + closeTag.length), name, propsStr: src.slice(i, j).trim(), children }
        }

        if (!hasOnlyWhitespaceToLineEnd(src, j + 1))
          return null

        // Multiline: close tag on its own line; skip matches inside fenced code
        const closeIdx = findClosingTag(src, name, lineEnd === src.length ? lineEnd : lineEnd + 1)
        if (closeIdx < 0)
          return null
        const children = src.slice(j + 1, closeIdx)
        return { raw: src.slice(0, closeIdx + closeTag.length), name, propsStr: src.slice(i, j).trim(), children }
      }
      j++
    }
    return null
  }

  return {
    extensions: [
      {
        name: `mdComponent`,
        level: `block`,

        start(src: string) {
          return findComponentStart(src)
        },

        tokenizer(src: string) {
          const tag = parseTag(src)
          if (!tag)
            return undefined
          return {
            type: `mdComponent`,
            raw: tag.raw,
            name: tag.name,
            propsStr: tag.propsStr,
            children: tag.children,
          }
        },

        renderer(token) {
          const { name, propsStr, children } = token as unknown as { name: string, propsStr: string, children: string }
          const def = resolveRegistry()[name]
          if (!def) {
            return `<p style="color:#f00;font-size:12px;">[${formatUnknownComponent(name)}]</p>\n`
          }
          const props = parseProps(propsStr)
          // Pass inner HTML as children prop (unescaped)
          if (children && props.children === undefined) {
            props.children = children
          }
          return `${renderTemplate(def, props)}\n`
        },
      },
    ],
  }
}
