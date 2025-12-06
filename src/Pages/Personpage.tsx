import { useState, useEffect, useMemo } from "react";
import PersonCard from "../Componets/PersonCard";
import { UsePersonList } from "../hook/UsePersonList";
import type { PersonType } from "../types/Persontype";
import { ChevronDown, ChevronUp } from "lucide-react";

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

export function PersonPage() {
  const { List } = UsePersonList();
  const [isOpen, setIsOpen] = useState(false);
  const [dropdown, setDropdown] = useState(false);
  const [filters, setFilters] = useState<string[]>([]);
  const [dropMiss, setDropMiss] = useState(false);
  const [sort, setSort] = useState<"" | "Newest" | "Latest">("Newest");
  const [sortedList, setSortedList] = useState<PersonType[]>([]);

  // Memoize personList to prevent reference changes on every render
  const personList: PersonType[] = useMemo(
    () => List?.search || List?.inizilize || [],
    [List?.search, List?.inizilize]
  );

  // Filter + sort whenever Filters, sort, or personList changes
  useEffect(() => {
    let filtered = personList;

    if (filters.length > 0) {
      filtered = personList.filter(
        (p) =>
          filters.includes(p.district) ||
          filters.includes(p.isfound ? "Found" : "Missing")
      );
    }

    const sorted = [...filtered].sort((a, b) => {
      const da = new Date(a.date).getTime();
      const db = new Date(b.date).getTime();
      return sort === "Newest" ? db - da : da - db;
    });

    setSortedList(sorted);
  }, [filters, sort, personList]);

  return (
    <div className="flex flex-col items-center gap-10 mt-8 px-4 md:px-20 w-full shadow-md bg-white">
      {/* Filter & Sort */}
      <div className="relative w-full justify-between flex items-center md:px-20">
        {/* Filters Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex gap-2 relative px-4 py-2 bg-gray-100 rounded-lg shadow-md hover:bg-gray-200 transition"
        >
          Filters
          {isOpen ? <ChevronUp /> : <ChevronDown />}
        </button>

        {/* Filters Dropdown */}
        {isOpen && (
          <div className="absolute top-10 left-0 mt-2 bg-white shadow-lg rounded-xl px-9 py-5 w-70 ">
            <ul className="flex flex-col gap-3">
              {/* District Dropdown */}
              <li className="flex gap-2" onClick={() => setDropdown(!dropdown)}>
                <p>District</p>
                {dropdown ? <ChevronUp /> : <ChevronDown />}
              </li>
              {dropdown && (
                <li className="flex flex-col gap-2 px-5">
                  {districts.map((item) => {
                    const isChecked = filters.includes(item);
                    return (
                      <label key={item} className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setFilters([...filters, item]);
                            } else {
                              setFilters(filters.filter((f) => f !== item));
                            }
                          }}
                        />
                        {item}
                      </label>
                    );
                  })}
                </li>
              )}

              {/* Missing Status */}
              <li
                onClick={() => setDropMiss(!dropMiss)}
                className="flex items-center gap-2 cursor-pointer"
              >
                <p>Missing Status</p>
                {dropMiss ? <ChevronUp /> : <ChevronDown />}
              </li>
              {dropMiss && (
                <li className="flex flex-col gap-2 px-5">
                  {["Missing", "Found"].map((status) => (
                    <label key={status} className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={filters.includes(status)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setFilters([...filters, status]);
                          } else {
                            setFilters(filters.filter((f) => f !== status));
                          }
                        }}
                      />
                      {status}
                    </label>
                  ))}
                </li>
              )}
            </ul>
          </div>
        )}

        {/* Sort Dropdown */}
        <div className="px-4 py-2 bg-gray-100 rounded-lg shadow-md hover:bg-gray-200 transition">
          <select
            value={sort}
            onChange={(e) =>
              setSort(e.target.value as "" | "Newest" | "Latest")
            }
            className=""
          >
            <option value="">Sort By</option>
            <option value="Newest">Newest</option>
            <option value="Latest">Oldest</option>
          </select>
        </div>
      </div>

      {/* Person Cards */}
      <div className="flex flex-wrap justify-center gap-6 w-full">
        {sortedList.map((item) => (
          <PersonCard key={item.id} person={item} />
        ))}
      </div>
    </div>
  );
}
