import type { PersonType } from "../types/Persontype";

export function SetPerson(persondata: PersonType) {
  return (async function Setdata() {
    try {
      const res = await fetch(import.meta.env.VITE_API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(persondata),
      });

      if (!res.ok) {
        return false;
      }
      const data = await res.json();
      console.log("Success:", data);
      return true;
    } catch (e) {
      console.error("Error sending data:", e);
      return false;
    }
  })();
}
