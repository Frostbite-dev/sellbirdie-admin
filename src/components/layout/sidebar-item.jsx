import { NavLink } from "react-router-dom";
import { cn } from "@/lib/utils";

export default function SidebarItem({
  title,
  path,
  count,
  icon: Icon,
}) {
  return (
    <NavLink
      to={path}
      className={({ isActive }) =>
        cn(
          "flex items-center rounded-xl gap-4 px-4 py-4 regular  w-54 h-11 font-bold leading-6 transition-all",
          isActive
            ? "bg-[#FFF6EE1A] text-[#FFF6EE] w-54 h-11 rounded-xl px-4 gap-4"
            : "text-[#fff6ee97] hover:bg-[#263D5D] hover:text-white"
        )
      }
    >
      <Icon className="h-6 w-6 shrink-0" />
      <span>{title}</span>
      {count && (
        <span className="ml-auto rounded-full bg-[#FBE3DA] w-6 h-6 px-2  text-xs font-semibold pry leading-4 flex items-center justify-center ">
          {count}
        </span>
      )}
    </NavLink>
  );
} 