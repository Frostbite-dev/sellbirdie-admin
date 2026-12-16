import { useState } from "react";

const dateFilters = ["Today", "7 days", "30 days"];

function DashboardHeader() {
  const [activeFilter, setActiveFilter] = useState("Today");

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      {/* Page title */}
      <div>
        <h1 className="text-2xl font-bold text-[#172B4D]">
          Overview
        </h1>

        <p className="mt-1 text-xs text-[#8B8580]">
          Today, {today}
        </p>
      </div>

      {/* Date filters */}
      <div className="flex items-center gap-1 rounded-full bg-white p-1 shadow-sm">
        {dateFilters.map((filter) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
              activeFilter === filter
                ? "bg-[#172B4D] text-white"
                : "text-[#77716C] hover:bg-[#FFF0E6]"
            }`}
          >
            {filter}
          </button>
        ))}
      </div>
    </div>
  );
}

export default DashboardHeader;