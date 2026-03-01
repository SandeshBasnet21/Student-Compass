import {
  LayoutDashboard,
  User,
  FileText,
  GraduationCap,
  Calendar,
  Plane,
  CheckSquare,
  CreditCard,
  Bell,
  Settings,
} from "lucide-react";
import { NavLink } from "react-router-dom";

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard, path: "/" },
  { name: "My Profile", icon: User, path: "/profile" },
  { name: "Documents", icon: FileText, path: "/documents" },
  { name: "Universities", icon: GraduationCap, path: "/universities" },
  { name: "Appointments", icon: Calendar, path: "/appointments" },
  { name: "Visa Tracking", icon: Plane, path: "/visa" },
  { name: "Tasks", icon: CheckSquare, path: "/tasks" },
  { name: "Payments", icon: CreditCard, path: "/payments" },
  { name: "Notifications", icon: Bell, path: "/notifications" },
  { name: "Settings", icon: Settings, path: "/settings" },
];

const AppSidebar = () => {
  return (
    <aside className="hidden md:flex flex-col w-64 bg-white border-r h-screen ">
      <div className="flex h-16 items-center gap-3 p-4 border-b border-sidebar-border px-4">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-600 ">
          <GraduationCap className="h-5 w-5 text-white" />
        </div>

        <span className="text-base font-semibold text-foreground tracking-tight">
          EduConsult
        </span>
      </div>
      <nav
        className="flex flex-col gap-2 p-4 
      "
      >
        {menuItems.map((item, index) => (
          <NavLink
            key={index}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition 
              ${
                isActive
                  ? "bg-blue-100 text-blue-600"
                  : "text-gray-600 hover:bg-gray-100"
              }`
            }
          >
            <item.icon size={18} />
            {item.name}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default AppSidebar;
