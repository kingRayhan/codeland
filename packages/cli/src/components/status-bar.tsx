import { TextAttributes } from "@opentui/core";

const StatusBar = () => {
  return (
    <box flexDirection="row" height={"auto"} width={"auto"} gap={2}>
      <text fg={"cyan"}>Build</text>
      <text fg={"cyan"} attributes={TextAttributes.DIM}>
        {"\u25B6"}
      </text>
      <text>opus-4.6</text>
    </box>
  );
};

export default StatusBar;
