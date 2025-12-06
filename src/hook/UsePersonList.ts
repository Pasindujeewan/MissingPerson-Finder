import { useContext } from "react";
import { PersonListContext } from "../context/Personlistcontext";

export function UsePersonList() {
  const persons = useContext(PersonListContext);
  if (!persons) {
    throw new Error("A error occur in context");
  }
  return persons;
}
