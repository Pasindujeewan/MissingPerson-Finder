import { useForm } from "react-hook-form";
import type { PersonType } from "../types/Persontype";
import { SetPerson } from "../services/SetPerson";
import { useState } from "react";
import type { NotiType } from "../types/Notify";
import { Notification } from "../Componets/Alerts/Succsess";
export function AddPersonForm() {
  const [notify, setnotify] = useState<NotiType | null>(null);
  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm<PersonType>();

  const districts = [
    "Ampara",
    "Anuradhapura",
    "Badulla",
    "Batticaloa",
    "Colombo",
    "Galle",
    "Gampaha",
    "Hambantota",
    "Jaffna",
    "Kalutara",
    "Kandy",
    "Kegalle",
    "Kilinochchi",
    "Kurunegala",
    "Mannar",
    "Matale",
    "Matara",
    "Monaragala",
    "Mullaitivu",
    "Nuwara Eliya",
    "Polonnaruwa",
    "Puttalam",
    "Ratnapura",
    "Trincomalee",
    "Vavuniya",
  ];
  async function onsubmit(data: PersonType) {
    try {
      setnotify({ show: false, message: "", type: "" });
      console.log(data);
      const status = await SetPerson(data);
      if (status) {
        setnotify({
          show: true,
          message: "Your data Enter Success",
          type: "sucsess",
        });
      }
      reset();
    } catch (e) {
      console.log("A error occur" + e);
    }
  }

  return (
    <div className="p-10">
      {notify !== null
        ? notify.show && (
            <Notification notification={notify} setnotify={setnotify} />
          )
        : ""}
      <div className="h-screen w-full shadow-md  md:p-10 ">
        <h1 className="md:text-2xl text-center">
          Enter the information of the missing person below
        </h1>
        <form className="py-10 w-full " onSubmit={handleSubmit(onsubmit)}>
          <div className="flex md:flex-row flex-col w-full justify-between gap-10 md:gap-10 md:p-10">
            <div className=" flex flex-col  md:w-1/2 gap-10">
              <div className="relative">
                <input
                  type="hidden"
                  {...register("id")}
                  value={
                    new Date().toISOString() +
                    Math.floor(Math.random() * 1000000).toString()
                  }
                />
                <input
                  type="hidden"
                  {...register("date")}
                  value={new Date().toISOString()}
                />
                <input
                  placeholder="Enter Name here"
                  className={` border-2 rounded p-2  text-gray-900 w-full relative  focus:outline-none
    ${
      errors.name
        ? "border-red-500"
        : watch("name")
        ? "border-green-500"
        : "border-gray-500"
    }`}
                  type="text"
                  {...register("name", { required: "Name is required" })}
                />

                {errors.name && (
                  <p className="text-red-500 absolute top-10">
                    {typeof errors.name?.message === "string"
                      ? errors.name.message
                      : "Name is required"}
                  </p>
                )}
              </div>
              <div className="relative">
                <input
                  placeholder="Enter Age here"
                  className={`border-2 w-full relative rounded p-2  text-gray-900  focus:outline-none
    ${
      errors.age
        ? "border-red-500"
        : watch("age")
        ? "border-green-500"
        : "border-gray-500"
    }`}
                  type="number"
                  {...register("age", {
                    required: "Age is required",
                    valueAsNumber: true,
                    min: { value: 1, message: "Age must be at least 1" },
                    max: { value: 120, message: "Age must be 120 or less" },
                  })}
                />
                {errors.age && (
                  <p className="text-red-500 absolute top-10">
                    {typeof errors.age?.message === "string"
                      ? errors.age.message
                      : "Age is required"}
                  </p>
                )}
              </div>
              <div className="relative">
                <input
                  placeholder="Enter Lastseen is here"
                  className={`border-2 rounded p-2 text-gray-900 w-full relative focus:outline-none
    ${
      errors.lastseen
        ? "border-red-500"
        : watch("lastseen")
        ? "border-green-500"
        : "border-gray-500"
    }`}
                  type="text"
                  {...register("lastseen", {
                    required: "lastseen is required",
                  })}
                />
                {errors.lastseen && (
                  <p className="text-red-500 absolute top-10">
                    {typeof errors.lastseen?.message === "string"
                      ? errors.lastseen.message
                      : "Name is required"}
                  </p>
                )}
              </div>
              <div className="relative">
                <input
                  placeholder="Rnter contact number here"
                  className={`border-2 rounded p-2 text-gray-900 w-full relative focus:outline-none
    ${
      errors.contact
        ? "border-red-500"
        : watch("contact")
        ? "border-green-500"
        : "border-gray-500"
    }`}
                  type="text"
                  {...register("contact", { required: "Name is required" })}
                />
                {errors.contact && (
                  <p className="text-red-500 absolute top-10">
                    {typeof errors.contact?.message === "string"
                      ? errors.contact.message
                      : "Name is required"}
                  </p>
                )}
              </div>
            </div>
            <div className="flex flex-col  gap-10  md:w-1/2">
              <div className="relative">
                <select
                  className={`border-2 rounded p-2 text-gray-900 w-full  focus:outline-none
    ${
      errors.district
        ? "border-red-500"
        : watch("district")
        ? "border-green-500"
        : "border-gray-500"
    }`}
                  {...register("district", { required: "Name is required" })}
                >
                  {" "}
                  <option value="unKown">Select District</option>
                  {districts.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
                {errors.district && (
                  <p className="text-red-500 absolute top-10">
                    {typeof errors.district?.message === "string"
                      ? errors.district.message
                      : "Name is required"}
                  </p>
                )}
              </div>
              <div className="relative flex-1">
                <textarea
                  className={`border-2 rounded p-2 text-gray-900 w-full h-full resize-none focus:outline-none
        ${
          errors.description
            ? "border-red-500"
            : watch("description")
            ? "border-green-500"
            : "border-gray-500"
        }`}
                  {...register("description", {
                    required: "Description is required",
                  })}
                  placeholder="Description"
                />
                {errors.description && (
                  <p className="text-red-500 mt-1">
                    {typeof errors.description.message === "string"
                      ? errors.description.message
                      : "Name is required"}
                  </p>
                )}
              </div>
            </div>
          </div>
          <div className="flex flex-col items-center justify-center mt-5  gap-5">
            <button
              type="submit"
              className="md:py-5 py-4 text-white w-full md:w-1/2 rounded-full bg-primary hover:bg-secondary transition"
            >
              Submit
            </button>
            <button
              className="md:py-5 py-4 text-white bg-accent hover:bg-amber-400 w-full md:w-1/2 rounded-full transition "
              onClick={() => reset()}
            >
              Reset
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
