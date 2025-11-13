import React from 'react'
import ReactFlow, { Background, Controls, MiniMap } from 'reactflow'
import 'reactflow/dist/style.css'
import * as monaco from 'monaco-editor'
import { invoke } from '@tauri-apps/api/core'

export default function App() {
  const ref = React.useRef<HTMLDivElement | null>(null)
  React.useEffect(() => {
    if (!ref.current) return
    const ed = monaco.editor.create(ref.current, {
      value: 'print("hello from monaco")',
      language: 'python',
      automaticLayout: true,
      fontSize: 13
    })
    return () => ed.dispose()
  }, [])

  return (
    <div style={{padding: 16}}>
      <h2>Graph + Editor demo</h2>
      <div style={{ height: 220, border: '1px solid #ddd', marginBottom: 12 }}>
        <ReactFlow nodes={[{id:'A',position:{x:80,y:60},data:{label:'A'}}]} edges={[]} fitView>
          <MiniMap/><Controls/><Background/>
        </ReactFlow>
      </div>
      <div ref={ref} style={{ height: 220, border: '1px solid #ddd' }} />
    </div>
  )
}
