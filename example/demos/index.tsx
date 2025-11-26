import type { ReactNode } from 'react'
import ButtonDemo from './ButtonDemo.tsx'

export interface DemoSection {
  title: string
  description?: string
  component: ReactNode
  code?: string
}

export interface DemoConfig {
  id: string
  title: string
  description: string
  sections: DemoSection[]
}

export const demos: DemoConfig[] = [
  {
    id: 'button',
    title: 'Button 按钮',
    description: '按钮用于开始一个即时操作。',
    sections: ButtonDemo,
  },
]
