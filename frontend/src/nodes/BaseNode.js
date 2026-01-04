import React from "react";
import { Handle, Position } from "reactflow";

export default function BaseNode({
  label,
  children,
  inputs = [],
  outputs = [],
}) {
  return (
    <div className="node">
      <div className="node-header">{label}</div>

      <div>{children}</div>

      {inputs.map((id) => (
        <Handle key={id} type="target" position={Position.Left} id={id} />
      ))}

      {outputs.map((id) => (
        <Handle key={id} type="source" position={Position.Right} id={id} />
      ))}
    </div>
  );
}
