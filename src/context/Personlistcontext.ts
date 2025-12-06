import { createContext } from "react";
import type { PersonList } from "../types/Personlisttype";

export const PersonListContext = createContext<PersonList | null>(null);
