import React, { useState, useCallback } from "react";
import ReactFlow, {
  Background,
  Controls,
  applyNodeChanges,
  applyEdgeChanges,
  addEdge,
} from "reactflow";

import InputNode from "./nodes/InputNode";
import OutputNode from "./nodes/OutputNode";
import TextNode from "./nodes/TextNode";
import LLMNode from "./nodes/LLMNode";
import { submitPipeline } from "./submit";

const nodeTypes = {
  input: InputNode,
  output: OutputNode,
  text: TextNode,
  llm: LLMNode,
};

let nodeId = 1;

export default function App() {
  const [nodes, setNodes] = useState([]);
  const [edges, setEdges] = useState([]);

  const addNode = (type) => {
    const newNode = {
      id: `${type}-${nodeId++}`,
      type,
      position: { x: 200, y: nodeId * 80 },
      data: {},
    };
    setNodes((nds) => [...nds, newNode]);
  };
  const onConnect = useCallback((connection) => {
    setEdges((eds) => addEdge(connection, eds));
  }, []);

  return (
    <div style={{ width: "100vw", height: "100vh" }}>
      {/* TOOLBAR */}
      <div
        style={{
          position: "absolute",
          zIndex: 10,
          top: 10,
          left: 10,
          background: "#fff",
          padding: 10,
          borderRadius: 6,
          boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
        }}
      >
        <button onClick={() => addNode("input")}>Add Input</button>
        <button onClick={() => addNode("text")}>Add Text</button>
        <button onClick={() => addNode("llm")}>Add LLM</button>
        <button onClick={() => addNode("output")}>Add Output</button>
        <br />
        <br />
        <button onClick={() => submitPipeline(nodes, edges)}>
          Submit Pipeline
        </button>
      </div>

      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        onNodesChange={(changes) =>
          setNodes((nds) => applyNodeChanges(changes, nds))
        }
        onEdgesChange={(changes) =>
          setEdges((eds) => applyEdgeChanges(changes, eds))
        }
        onConnect={onConnect} // ✅ THIS IS THE KEY
        fitView
      >
        <Background />
        <Controls />
      </ReactFlow>
    </div>
  );
}
