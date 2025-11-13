import React from "react";
import ReactFlow, { Background, Controls, MiniMap, Node, Edge } from "reactflow";
import "reactflow/dist/style.css";

const initialNodes: Node[] = [
  { id: "load_users", position: { x: 100, y: 80 }, data: { label: "load_users" }, type: "default" },
  { id: "clean_users", position: { x: 350, y: 80 }, data: { label: "clean_users" }, type: "default" },
];
const initialEdges: Edge[] = [
  { id: "e1", source: "load_users", target: "clean_users", label: "users_tbl" },
];

export default function Graph(props: { onNodeClick: (id: string) => void }) {
  return (
    <div style={{ height: 300, border: "1px solid #ddd", borderRadius: 8 }}>
      <ReactFlow
        nodes={initialNodes}
        edges={initialEdges}
        onNodeClick={(_, n) => props.onNodeClick(n.id)}
        fitView
      >
        <MiniMap />
        <Controls />
        <Background />
      </ReactFlow>
    </div>
  );
}

