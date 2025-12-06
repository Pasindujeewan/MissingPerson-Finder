import { FaSearch, FaPlus } from "react-icons/fa";
import { NavLink } from "react-router-dom";
import { GetPerson } from "../services/GetPersons";
import { useState } from "react";
import { TopAlert } from "../Componets/Alerts/TopAlert";

export function Home() {
  const [search, settsearch] = useState("");
  console.log(search);
  return (
    <div>
      <TopAlert />
      <GetPerson search={search} />
      <div className="realtive flex flex-col h-[70vh] w-full items-center justify-center md:p-0 p-3 gap-10 bg-homebg bg-cover bg-center">
        <div className="flex flex-col justify-center gap-9">
          <div className="flex flex-col gap-2">
            <h1 className="text-center md:text-2xl text-[15px]">
              Reunite Sri Lanka – Missing Persons Portal
            </h1>
            <h1 className="text-center md:text-[13px] text-[12px] text-gray-600">
              Helping families reunite during the devastating floods in Sri
              Lanka.
              <span className="md:inline hidden">
                <br />
              </span>
              Search for missing people, report sightings, and share vital
              information to bring loved ones home safely
            </h1>
          </div>
          <div className="flex justify-center items-center md:text-[1rem] text-[12px]">
            <input
              onChange={(e) => settsearch(e.target.value)}
              type="text"
              className="md:p-5 p-3 md:w-100 w-50 rounded-l-full border-3 border-gray-300 focus:outline-primary"
              placeholder="Search"
            />
            <button className="md:p-5.5 p-3.5  bg-secondary rounded-r-full text-white hover:bg-primary cursor-pointer transition-colors">
              <div className="flex justify-center items-center gap-2">
                <FaSearch /> Search
              </div>
            </button>
          </div>
          <div className="flex justify-center ">
            <NavLink to="/AddPersonForm">
              <button className="bg-accent text-white p-4 text-[15px] rounded-md hover:bg-primary cursor-pointer transition-colors">
                <div className="flex justify-center items-center gap-2">
                  <FaPlus />
                  Add About a missing person
                </div>
              </button>
            </NavLink>
          </div>
        </div>
      </div>
      <div>
        <h1 className="text-2xl md:text-4xl font-semibold text-text text-center ">
          People Who Are Missing
        </h1>
      </div>
    </div>
  );
}
