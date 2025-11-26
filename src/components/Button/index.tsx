import type { FC, ReactNode } from 'react'
import './style.less'

export interface ButtonProps {
  children: ReactNode
  onClick?: () => void
  type?: 'primary' | 'default' | 'danger'
  disabled?: boolean
  size?: 'small' | 'medium' | 'large'
}

const Button: FC<ButtonProps> = ({
  children,
  onClick,
  type = 'default',
  disabled = false,
  size = 'medium',
}) => {
  return (
    <button className={`btn btn-${type} btn-${size}`} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  )
}

export default Button
