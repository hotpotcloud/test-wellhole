import React from 'react'
import type { DemoConfig } from '../demos/index.tsx'
import './Sidebar.less'

interface SidebarProps {
  activeDemo: string
  onSelect: (id: string) => void
  demos: DemoConfig[]
}

const Sidebar: React.FC<SidebarProps> = ({ activeDemo, onSelect, demos }) => {
  return (
    <aside className="doc-sidebar">
      <nav className="doc-nav">
        <div className="nav-section">
          <h3 className="nav-title">组件</h3>
          <ul className="nav-list">
            {demos.map(demo => (
              <li
                key={demo.id}
                className={`nav-item ${activeDemo === demo.id ? 'active' : ''}`}
                onClick={() => onSelect(demo.id)}
              >
                {demo.title}
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </aside>
  )
}

export default Sidebar
