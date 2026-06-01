import StatusBar from "./status-bar";

interface InputBarProps {
  onChange: (value: string) => void;
  isDisabled: boolean;
}

const InputBar = ({ onChange, isDisabled }: InputBarProps) => {
  return (
    <box
      width={"100%"}
      padding={2}
      flexDirection="column"
      gap={2}
      backgroundColor={"#0E0E16"}
    >
      <box flexDirection="row" height={"auto"} width={"auto"} gap={2}>
        <textarea focused={!isDisabled} placeholder={`Ask me anything...`} />
      </box>
      <StatusBar />
    </box>
  );
};

export default InputBar;
function useState(arg0: string): [any, any] {
  throw new Error("Function not implemented.");
}
