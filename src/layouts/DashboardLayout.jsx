import { Outlet, useLocation } from "react-router";
import { useEffect, useState } from "react";
import NoInternetModal from "../components/global/NoInternet";
import { NoInternetImage } from "../assets/export";
import Sidebaar from "../components/layout/Sidebaar";
import Navbar from "../components/layout/Navbar";
import LogOutModal from "../components/authentication/LogOutModal";

const DashboardLayout = () => {
  const [openNoInternet, setOpenNoInternet] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    if (!navigator.onLine) {
      // Handle no internet connection
      setOpenNoInternet(true);
    }
  }, []);

  // The mobile menu closes after every navigation.
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <div className="flex h-screen w-full overflow-hidden bg-ink-50">
      <img src={NoInternetImage} alt="" className="hidden" />

      {/* Desktop sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-ink-200 bg-white lg:block">
        <Sidebaar />
      </aside>

      {/* Mobile drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="absolute inset-0 animate-fade-in bg-ink-900/40"
            onClick={() => setMenuOpen(false)}
          />
          <aside className="relative h-full w-64 animate-rise-in bg-white shadow-pop">
            <Sidebaar onNavigate={() => setMenuOpen(false)} />
          </aside>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <Navbar onMenuClick={() => setMenuOpen(true)} />
        <main className="flex-1 overflow-y-auto px-4 py-5 sm:px-6">
          <div className="mx-auto w-full max-w-[1440px] animate-rise-in">
            <NoInternetModal isOpen={openNoInternet} />
            <Outlet />
          </div>
        </main>
      </div>
      <LogOutModal />
    </div>
  );
};

export default DashboardLayout;
