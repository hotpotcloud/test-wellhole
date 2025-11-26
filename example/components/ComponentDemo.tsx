import React from 'react'
import type { DemoConfig } from '../demos/index.tsx'
import './ComponentDemo.less'

interface ComponentDemoProps {
  demo: DemoConfig
}

const ComponentDemo: React.FC<ComponentDemoProps> = ({ demo }) => {
  return (
    <div className="component-demo">
      <div className="demo-header">
        <h1 className="demo-title">{demo.title}</h1>
        <p className="demo-description">{demo.description}</p>
      </div>

      {demo.sections.map((section, index) => (
        <section key={index} className="demo-section">
          <h2 className="section-title">{section.title}</h2>
          {section.description && <p className="section-description">{section.description}</p>}

          <div className="demo-preview">{section.component}</div>

          {section.code && (
            <details className="demo-code">
              <summary>查看代码</summary>
              <pre>
                <code>{section.code}</code>
              </pre>
            </details>
          )}
        </section>
      ))}
    </div>
  )
}

export default ComponentDemo
