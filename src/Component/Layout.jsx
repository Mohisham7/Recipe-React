import React from "react";
import { useState } from "react";
import SideNav from "./SideNav.jsx";
import { Outlet } from "react-router-dom";
import Footer from "./Footer.jsx";

export default function Layout() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-50 bg-amber-600 text-white px-3 py-2 rounded-lg shadow"
      >
        ☰
      </button>
      <aside className="w-64 fixed left-0 top-0 z-30 h-screen">
        <SideNav open={open} setOpen={setOpen} />
      </aside>

      <div
        className={`
            flex flex-col flex-1 transition-all duration-300
            ${open ? "ml-64" : "ml-0"}
            lg:ml-64
          `}
      >
        {/* Main Content */}
        <main className="flex-1 pt-16 lg:pt-0">
          <Outlet />
        </main>
      </div>
      <div className="z-50">
        <Footer />
      </div>
    </>
  );
  // <div className="min-h-screen flex  bg-[#F9F7F3]">
  //   <SideNav />

  //   <div className="flex flex-col flex-1 ">
  //     <main className="flex-1 px-6 py-4 bg-gray-50">
  //       <Outlet />
  //     </main>

  //     <Footer />
  //   </div>
  // </div>
}
