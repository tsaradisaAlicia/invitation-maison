import { useState } from "react";
import Envelope from "./components/Envelope";
import Invitation from "./components/Invitation";
import MusicPlayer from "./components/Music";

function App() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <MusicPlayer shouldPlay={isOpen} />

      {!isOpen ? (
        <Envelope onOpen={() => setIsOpen(true)} />
      ) : (
        <Invitation />
      )}
    </>
  );
}

export default App;