import React, { useState } from "react";
import BaseNode from "./BaseNode";

export default function TextNode() {
  const [text, setText] = useState("");

  const variables = text
    .split(" ")
    .filter((w) => w.startsWith("{{") && w.endsWith("}}"))
    .map((w) => w.slice(2, -2));

  return (
    <BaseNode label="Text" inputs={variables} outputs={["text"]}>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type {{variable}}"
        style={{ width: "100%", resize: "none" }}
      />
    </BaseNode>
  );
}
