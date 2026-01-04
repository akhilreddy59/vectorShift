import BaseNode from "./BaseNode";

export default function LLMNode() {
  return (
    <BaseNode label="LLM" inputs={["prompt"]} outputs={["response"]}>
      LLM Processor
    </BaseNode>
  );
}
