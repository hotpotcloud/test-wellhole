import type { FC, ReactNode } from 'react'
import { classNames } from '../shared/utils/classnames'
import type { BaseComponentProps, Size, Type } from '../shared/types/common'
import './style.less'

/**
 * Button 组件属性
 */
export interface ButtonProps extends BaseComponentProps {
  /** 按钮内容 */
  children: ReactNode
  /** 点击事件回调 */
  onClick?: () => void
  /** 按钮类型 */
  type?: Type
  /** 是否禁用 */
  disabled?: boolean
  /** 按钮尺寸 */
  size?: Size
}

/**
 * Button 按钮组件
 *
 * @example
 * ```tsx
 * <Button type="primary">Primary Button</Button>
 * ```
 */
const Button: FC<ButtonProps> = ({
  children,
  onClick,
  type = 'default',
  disabled = false,
  size = 'medium',
  className,
  style,
}) => {
  const btnClass = classNames(
    'btn',
    `btn--${type}`,
    `btn--${size}`,
    disabled && 'btn--disabled',
    className
  )

  return (
    <button
      className={btnClass}
      onClick={disabled ? undefined : onClick}
      disabled={disabled}
      style={style}
    >
      {children}
    </button>
  )
}

export default Button
