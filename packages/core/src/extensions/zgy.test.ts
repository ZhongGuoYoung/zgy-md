import { describe, expect, it } from 'vitest'
import { initRenderer } from '../renderer/renderer-impl'
import { renderMarkdown } from '../utils/markdownHelpers'
import { ZGY_ALERT_VARIANTS } from './zgy-alerts'

describe('zgy alert variants', () => {
  it('registers 12 lucide variants with wechat-safe inline svg', () => {
    expect(ZGY_ALERT_VARIANTS).toHaveLength(12)
    for (const variant of ZGY_ALERT_VARIANTS) {
      expect(variant.icon).toContain(`<svg`)
      expect(variant.icon).toContain(`stroke="#`)
      expect(variant.icon).toContain(`width="14"`)
      expect(variant.icon).not.toContain(`id=`)
      expect(variant.icon).not.toContain(`defs`)
    }
  })

  it('renders [!experiment] with icon and variant class', () => {
    const renderer = initRenderer({})
    const { html } = renderMarkdown(`> [!experiment] 实验 001\n> 三个模型交叉审核`, renderer)

    expect(html).toContain(`markdown-alert-experiment`)
    expect(html).toContain(`alert-title-experiment`)
    expect(html).toContain(`<svg`)
    expect(html).toContain(`实验 001`)
    expect(html).toContain(`三个模型交叉审核`)
  })

  it('renders [!finding] and [!opinion] hero cards', () => {
    const renderer = initRenderer({})
    const { html } = renderMarkdown(`> [!finding]\n> 数字对上了，测的东西换了。`, renderer)

    expect(html).toContain(`markdown-alert-finding`)
    expect(html).toContain(`数字对上了`)
  })
})

describe('zgy components', () => {
  it('renders ZgyBento with pine hero tile and metric tiles', () => {
    const renderer = initRenderer({})
    const { html } = renderMarkdown(
      `<ZgyBento eyebrow="争议焦点" value="48" unit="小时" desc="淹水多久丧失发芽能力？" meta1Label="参测模型" meta1Value="3 个" meta2Label="审核结果" meta2Value="出现分歧" />`,
      renderer,
    )

    expect(html).toContain(`#024034`)
    expect(html).toContain(`#AEF09E`)
    expect(html).toContain(`48`)
    expect(html).toContain(`争议焦点`)
    expect(html).toContain(`参测模型`)
    expect(html).toContain(`出现分歧`)
    expect(html).toContain(`display: table-cell`)
    expect(html).not.toContain(`Unknown component`)
  })

  it('hides metric tiles when labels are empty', () => {
    const renderer = initRenderer({})
    const { html } = renderMarkdown(`<ZgyBento value="48" />`, renderer)

    expect(html).toContain(`48`)
    expect(html).not.toContain(`参测模型`)
  })

  it('renders ZgyFooter brand card', () => {
    const renderer = initRenderer({})
    const { html } = renderMarkdown(`<ZgyFooter />`, renderer)

    expect(html).toContain(`枝果猿实验室`)
    expect(html).toContain(`实验合集`)
    expect(html).toContain(`#024034`)
    expect(html).toContain(`<svg`)
  })
})
