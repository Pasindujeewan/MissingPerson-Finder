import { useState } from "react";
import { X } from "lucide-react";

export function TopAlert() {
  const [open, isopen] = useState(true);

  return open ? (
    <div className="w-full flex absolute top-0 left-0 bg-green-600 text-white p-4">
      <h1 className="md:text-sm text-[12px]">
        This web site is not for use in real word use it is only for just
        visit.also this website included details are not real.
      </h1>
      <X className="ml-auto" onClick={() => isopen(!open)} />
    </div>
  ) : null;
}
