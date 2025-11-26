import { useState } from 'react'
import Sidebar from './components/Sidebar.tsx'
import ComponentDemo from './components/ComponentDemo.tsx'
import { demos } from './demos/index.tsx'
import './App.less'

function App() {
  const [activeDemo, setActiveDemo] = useState('button')

  return (
    <div className="doc-container">
      <header className="doc-header">
        <h1>Test Wellhole</h1>
        <p>React 组件库</p>
      </header>

      <div className="doc-content">
        <Sidebar activeDemo={activeDemo} onSelect={setActiveDemo} demos={demos} />
        <main className="doc-main">
          <ComponentDemo demo={demos.find(d => d.id === activeDemo)!} />
        </main>
      </div>
    </div>
  )
}

export default App
