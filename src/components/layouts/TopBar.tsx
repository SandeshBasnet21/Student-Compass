import { Bell, ChevronDown, LogOut } from "lucide-react";

const TopBar = () => {
  return (
    <div className="w-full h-16 bg-white border-b flex items-center justify-between px-4 md:px-6">
      {/* Left */}
      <div className="flex items-center gap-3">
        <h1 className="text-lg font-semibold hidden md:block">Student Panel</h1>
      </div>

      {/* Right */}
      <div className="flex items-center gap-4">
        <Bell className="w-5 h-5 text-gray-600 cursor-pointer" />

        <div className="flex items-center gap-2 cursor-pointer hover:border hover:border-gray-300 rounded-lg p-1 ">
          <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-sm font-medium">
            AS
          </div>
          <div className="hidden  md:block">
            <p className="text-sm font-medium">Alex Student</p>
            <p className="text-xs text-gray-500">Student</p>
            <ChevronDown className="h-3.5 w-3.5 text-muted-foreground hidden sm:block" />
          </div>
        </div>
        <LogOut className="w-4 h-4 text-gray-600 cursor-pointer" />
      </div>
    </div>
  );
};

export default TopBar;
