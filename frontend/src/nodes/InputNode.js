import BaseNode from "./BaseNode";

export default function InputNode() {
  return (
    <BaseNode label="Input" outputs={["value"]}>
      Input
    </BaseNode>
  );
}
