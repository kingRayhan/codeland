import type { KeyBinding } from "@opentui/core";
import StatusBar from "./status-bar";

const INPUT_BAR_KEY_BINDINGS: KeyBinding[] = [
  { name: "return", action: "submit" },
  { name: "enter", action: "submit" },
  { name: "return", shift: true, action: "newline" },
  { name: "enter", shift: true, action: "newline" },
];

interface InputBarProps {
  onChange: (value: string) => void;
  isDisabled: boolean;
}

const InputBar = ({ onChange, isDisabled }: InputBarProps) => {
  return (
    <box
      width={"100%"}
      paddingTop={1}
      paddingBottom={1}
      paddingLeft={2}
      flexDirection="column"
      backgroundColor={"#0E0E16"}
      position="relative"
      gap={1}
    >
      <box
        position="absolute"
        top={0}
        left={0}
        width={"0.05%"}
        height={"100%"}
        backgroundColor={"gray"}
      />
      <textarea
        focused={!isDisabled}
        placeholder={`Ask me anything...`}
        keyBindings={INPUT_BAR_KEY_BINDINGS}
      />
      <StatusBar />
    </box>
  );
};

export default InputBar;
function useState(arg0: string): [any, any] {
  throw new Error("Function not implemented.");
}
