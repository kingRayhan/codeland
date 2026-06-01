import { createCliRenderer, TextAttributes } from "@opentui/core";
import { createRoot } from "@opentui/react";
import Header from "./components/header";

import InputBar from "./components/input-bar";

function App() {
  return (
    <box
      width="100%"
      height="100%"
      flexDirection="column"
      alignItems="center"
      justifyContent="center"
      gap={2}
      backgroundColor={"#040406"}
    >
      <Header />
      {/* <StatusBar /> */}
      <box
        maxWidth={78}
        width={"100%"}
        flexDirection="column"
        gap={2}
        backgroundColor={"red"}
      >
        <InputBar onChange={() => {}} isDisabled={false} />
      </box>
    </box>
  );
}

const renderer = await createCliRenderer();
createRoot(renderer).render(<App />);
