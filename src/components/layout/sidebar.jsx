import { navigation } from "@/constants/navigation";
import SidebarItem from "./sidebar-item";
import { CiUser } from "react-icons/ci";
// import UserProfile from "./user-profile";
import { useNavigate } from "react-router-dom";
import Avatar from "react-avatar";
// import {
//   AlertDialog,
//   AlertDialogAction,
//   AlertDialogCancel,
//   AlertDialogContent,
//   AlertDialogDescription,
//   AlertDialogFooter,
//   AlertDialogHeader,
//   AlertDialogMedia,
//   AlertDialogTitle,
//   AlertDialogTrigger,
// } from "@/components/ui/alert-dialog";

export default function Sidebar() {
  const navigate = useNavigate();
  //   const handleLogout = () => {
  //     localStorage.removeItem("accessToken");
  //     localStorage.removeItem("refreshToken");
  //     localStorage.removeItem("admin");
  //     localStorage.removeItem("roles");

  //     navigate("/", {
  //       replace: true,
  //     });
  //   };

  //   const roles = JSON.parse(localStorage.getItem("roles") || "[]");

  //   const displayRole = roles.includes("SuperAdministrator")
  //     ? "Super Administrator"
  //     : roles[0] || "Administrator";
  return (
    <aside className="w-62 min-h-screen shrink-0 bg-[#1B2A4A] text-white flex flex-col px-4 gap-6 py-6">
      {/* Logo */}
      <div className="flex flex-col  gap-4 p-2">
       <h1 className="font-fredoka font-semibold text-3xl text-white">sell<span className="font-fredoka font-semibold text-3xl text-[#F28A67]">birdie</span></h1>
        <h1 className="w-14 h-6 border-mute px-2  rounded-full">
          <span className="font-semibold text-xs leading-4 text-[#FFF6EE] w-9 h-4">
            Admin
          </span>
        </h1>
      </div>

      {/* <aside className="flex h-full w-60 relative flex-col bg-white"> */}
      {/* Navigation */}
      <nav className="flex-1 flex-col flex gap-1 ">
        {navigation.map((item) => (
          <SidebarItem key={item.path} {...item} />
        ))}
      </nav>
      {/* <div className="mt-auto pb-6">
        <AlertDialog>
            <AlertDialogTrigger
              render={ <button className="cursor-pointer flex items-center py-2 px-10 text-[#BA1A1A] rounded-xl text-md inter font-normal leading-6 transition-all  hover:text-red-900 gap-6">
               
                  <FiLogOut className="w-4.5 h-4.5" />
                  <span className="inter font-normal text-sm leading-5">
                    Logout
                  </span>
                </button>
              }
            />
            <AlertDialogContent size="sm">
              <AlertDialogHeader>
                <AlertDialogMedia className="bg-destructive/10 text-destructive dark:bg-destructive/20 dark:text-destructive">
                  <FiLogOut className="w-4.5 h-4.5" />
                </AlertDialogMedia>
                <AlertDialogTitle>Logout?</AlertDialogTitle>
                <AlertDialogDescription>
                  Are you sure you want to log out?
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel variant="outline">Cancel</AlertDialogCancel>
                <AlertDialogAction variant="destructive" onClick={handleLogout}>
                  Logout
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
      </div> */}
      {/* Admin Profile */}
      <div className="bg-[#FFF6EE1A] p-3 w-54 rounded-xl h-16 mt-5">
        <div className="flex gap-2">
          <div className="flex items-center justify-center w-10 h-10 rounded-full sec">
            <Avatar
              name="Ngosi E."
              size="40"
              round
              color="#C2461F"
              fgColor="#FFF6EE"
            />
          </div>

          <div>
            <p className="text-sm font-bold">Ngosi E.</p>
            <p className="text-xs text-slate-300">Super Admin</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
