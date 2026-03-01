import { type ReactNode } from "react";
import TopBar from "./TopBar";
import AppSidebar from "./AppSidebar";
import BottomNav from "./BottonNav";

interface Props {
  children: ReactNode;
}

const AppLayout = ({ children }: Props) => {
  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar (Desktop Only) */}
      <AppSidebar />

      {/* Main Section */}
      <div className="flex-1 flex flex-col">
        <TopBar />

        <main className="flex-1 overflow-y-auto p-4 md:p-6 pb-20 md:pb-6">
          {children}
        </main>

        {/* Bottom Nav (Mobile Only) */}
        <BottomNav />
      </div>
    </div>
  );
};

export default AppLayout;
