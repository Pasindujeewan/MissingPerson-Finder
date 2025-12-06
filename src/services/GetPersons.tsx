import { useEffect } from "react";
import { UsePersonList } from "../hook/UsePersonList";
import type { PersonType } from "../types/Persontype";

export function GetPerson({ search }: { search: string }) {
  const { List, setPersonList } = UsePersonList();

  useEffect(() => {
    async function fetchPersons() {
      try {
        const trimmedSearch = search.trim(); // remove leading/trailing spaces
        const url = trimmedSearch
          ? import.meta.env.VITE_API_URL + `?search=${trimmedSearch}`
          : import.meta.env.VITE_API_URL; // fetch all if search is empty

        const res = await fetch(url);
        const data = (await res.json()) as PersonType[];

        setPersonList(
          trimmedSearch
            ? { inizilize: null, search: data }
            : { search: null, inizilize: data } // reset to all
        );
      } catch (e) {
        console.log(e);
      }
    }

    fetchPersons();
  }, [search, setPersonList, List?.isUpdate]); // ✅ effect runs whenever search changes
  return null; // renders nothing
}
