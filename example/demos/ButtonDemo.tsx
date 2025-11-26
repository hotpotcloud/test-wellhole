import { Button } from '../../src/index.ts'
import type { DemoSection } from './index.tsx'

const ButtonDemo: DemoSection[] = [
  {
    title: '按钮类型',
    description: '按钮有三种类型：主按钮、次按钮、危险按钮。',
    component: (
      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
        <Button type="primary" onClick={() => alert('Primary clicked')}>
          Primary
        </Button>
        <Button type="default" onClick={() => alert('Default clicked')}>
          Default
        </Button>
        <Button type="danger" onClick={() => alert('Danger clicked')}>
          Danger
        </Button>
      </div>
    ),
    code: `<Button type="primary">Primary</Button>
<Button type="default">Default</Button>
<Button type="danger">Danger</Button>`,
  },
  {
    title: '按钮尺寸',
    description: '按钮有大、中、小三种尺寸。',
    component: (
      <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
        <Button type="primary" size="small">
          Small
        </Button>
        <Button type="primary" size="medium">
          Medium
        </Button>
        <Button type="primary" size="large">
          Large
        </Button>
      </div>
    ),
    code: `<Button type="primary" size="small">Small</Button>
<Button type="primary" size="medium">Medium</Button>
<Button type="primary" size="large">Large</Button>`,
  },
  {
    title: '禁用状态',
    description: '添加 disabled 属性即可让按钮处于不可用状态。',
    component: (
      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
        <Button type="primary" disabled>
          Primary
        </Button>
        <Button type="default" disabled>
          Default
        </Button>
        <Button type="danger" disabled>
          Danger
        </Button>
      </div>
    ),
    code: `<Button type="primary" disabled>Primary</Button>
<Button type="default" disabled>Default</Button>
<Button type="danger" disabled>Danger</Button>`,
  },
]

export default ButtonDemo
