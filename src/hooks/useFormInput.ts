import { useState } from "react";

export function useForimInput(initialValue: string) {
  const [value, setVorname] = useState(initialValue);
  const handleInputChangeEvent = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    console.log(event.target.value);
    setVorname(event.target.value);
  };

  return {
    value: value,
    handleInputChangeEvent,
  };
}
