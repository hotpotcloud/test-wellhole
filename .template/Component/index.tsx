import type { FC, ReactNode } from 'react'
import './style.less'

export interface ComponentNameProps {
  /** 子元素 */
  children?: ReactNode
  /** 自定义类名 */
  className?: string
  /** 自定义样式 */
  style?: React.CSSProperties
}

const ComponentName: FC<ComponentNameProps> = ({ children, className, style }) => {
  return (
    <div className={`component-name ${className || ''}`} style={style}>
      {children}
    </div>
  )
}

export default ComponentName
