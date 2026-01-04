import type { CSSProperties } from 'react'

/**
 * 组件尺寸
 */
export type Size = 'small' | 'medium' | 'large'

/**
 * 组件类型
 */
export type Type = 'primary' | 'default' | 'danger'

/**
 * 基础组件属性
 */
export interface BaseComponentProps {
  /** 自定义类名 */
  className?: string
  /** 自定义样式 */
  style?: CSSProperties
}
