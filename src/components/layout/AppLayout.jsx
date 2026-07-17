import { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import MobileNav from "./MobileNav";
import SettingsModal from "./SettingsModal";
import Footer from "./Footer";
import { SettingsModalContext } from "../../context/SettingsModalContext";

export default function AppLayout() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const location = useLocation();

  return (
    <SettingsModalContext.Provider value={{ openSettings: () => setSettingsOpen(true) }}>
      <div className="min-h-screen flex bg-[#f7f7f6] dark:bg-[#0b0d12]">
        <Sidebar key={`sidebar-${location.pathname}`} />
        <div className="flex-1 min-w-0 flex flex-col">
          <Topbar onOpenMenu={() => setMobileNavOpen(true)} onOpenSettings={() => setSettingsOpen(true)} />
          <main className="flex-1">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10 w-full">
              <Outlet />
            </div>
          </main>
          <Footer />
        </div>
      </div>
      <MobileNav open={mobileNavOpen} onClose={() => setMobileNavOpen(false)} />
      <SettingsModal open={settingsOpen} onClose={() => setSettingsOpen(false)} />
    </SettingsModalContext.Provider>
  );
}
