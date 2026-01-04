import BaseNode from "./BaseNode";

export default function OutputNode() {
  return (
    <BaseNode label="Output" inputs={["value"]}>
      Output
    </BaseNode>
  );
}
