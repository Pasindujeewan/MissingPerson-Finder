import { useEffect } from "react";

type UpdatePersonProps = {
  id: string;
};

export function UpdatePerson({ id }: UpdatePersonProps) {
  useEffect(() => {
    async function updatePerson() {
      if (!id) return; // safety check
      const updatedFields = { isfound: true };

      try {
        const response = await fetch(`http://localhost:5000/person/${id}`, {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(updatedFields),
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const updatedPerson = await response.json();
        console.log("Updated person:", updatedPerson);
      } catch (e) {
        console.log("Error updating person:", e);
      }
    }

    updatePerson();
  }, [id]); // runs whenever id changes

  return null; // this component renders nothing
}
