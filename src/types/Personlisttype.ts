import type { PersonType } from "./Persontype";

export type list = {
  inizilize: PersonType[] | null;
  search: PersonType[] | null;
  isUpdate?: number;
  setUpdate?: (isUpdate: number) => void;
};
export type PersonList = {
  List: list | null;
  setPersonList: (p: list | null) => void;
};
