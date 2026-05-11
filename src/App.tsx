import { useEffect } from "react";
import "./App.css";
import { useForimInput } from "./hooks/useFormInput";

function App() {
  const vorname = useForimInput("");
  const nachname = useForimInput("");

  useEffect(() => {});

  return (
    <>
      Vorname{" "}
      <input value={vorname.value} onChange={vorname.handleInputChangeEvent} />
      Nachname{" "}
      <input
        value={nachname.value}
        onChange={nachname.handleInputChangeEvent}
      />
    </>
  );
}

export default App;
