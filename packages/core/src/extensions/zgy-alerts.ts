import type { AlertVariantItem } from '@md/shared/types'

/**
 * ZGY Lab (枝果猿实验室) alert variants.
 * Icons: Lucide (ISC license, lucide.dev), adapted for WeChat paste safety:
 * explicit stroke colors, pixel width/height, no id/class/defs dependencies.
 */

const PINE = `#024034`
const ORANGE = `#FA6400`
const GRAY = `#6E6E73`

function lucideIcon(paths: string, color: string, size = 14): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="${color}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-2.5px;width:${size}px;height:${size}px;flex-shrink:0;">${paths}</svg>`
}

const LUCIDE_PATHS = {
  flask: `<path d="M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2"/><path d="M8.5 2h7"/><path d="M7 16h10"/>`,
  sparkles: `<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/>`,
  lightbulb: `<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>`,
  clock: `<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>`,
  cpu: `<rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2"/><path d="M15 20v2"/><path d="M2 15h2"/><path d="M2 9h2"/><path d="M20 15h2"/><path d="M20 9h2"/><path d="M9 2v2"/><path d="M9 20v2"/>`,
  terminal: `<polyline points="4 17 10 11 4 5"/><line x1="12" x2="20" y1="19" y2="19"/>`,
  scale: `<path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/>`,
  check: `<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>`,
  alert: `<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/>`,
  chart: `<line x1="12" x2="12" y1="20" y2="10"/><line x1="18" x2="18" y1="20" y2="4"/><line x1="6" x2="6" y1="20" y2="16"/>`,
  bookmark: `<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/>`,
  arrow: `<path d="M7 7h10v10"/><path d="M7 17 17 7"/>`,
} as const

export const ZGY_ALERT_VARIANTS: AlertVariantItem[] = [
  { type: `experiment`, title: `实验实测`, icon: lucideIcon(LUCIDE_PATHS.flask, PINE) },
  { type: `finding`, title: `核心发现`, icon: lucideIcon(LUCIDE_PATHS.sparkles, ORANGE) },
  { type: `opinion`, title: `枝果猿笔记`, icon: lucideIcon(LUCIDE_PATHS.lightbulb, ORANGE) },
  { type: `prompt`, title: `Prompt`, icon: lucideIcon(LUCIDE_PATHS.terminal, GRAY) },
  { type: `compare`, title: `交叉对比`, icon: lucideIcon(LUCIDE_PATHS.scale, PINE) },
  { type: `verify`, title: `验证通过`, icon: lucideIcon(LUCIDE_PATHS.check, PINE) },
  { type: `pitfall`, title: `避坑提示`, icon: lucideIcon(LUCIDE_PATHS.alert, ORANGE) },
  { type: `data`, title: `数据指标`, icon: lucideIcon(LUCIDE_PATHS.chart, PINE) },
  { type: `models`, title: `大模型算力`, icon: lucideIcon(LUCIDE_PATHS.cpu, PINE) },
  { type: `time`, title: `时间节点`, icon: lucideIcon(LUCIDE_PATHS.clock, PINE) },
  { type: `reference`, title: `延伸参考`, icon: lucideIcon(LUCIDE_PATHS.arrow, GRAY) },
  { type: `collect`, title: `收藏归档`, icon: lucideIcon(LUCIDE_PATHS.bookmark, PINE) },
]
